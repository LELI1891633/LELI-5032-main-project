const functions = require('firebase-functions');
const admin = require('firebase-admin');
const sgMail = require('@sendgrid/mail');

// Initialize Firebase Admin
admin.initializeApp();

// Set SendGrid API key from environment variable
// Priority: 1. Environment variable, 2. Firebase config (deprecated)
const sendgridApiKey = process.env.SENDGRID_API_KEY || functions.config().sendgrid?.api_key;
const verifiedFromEmail = process.env.SENDGRID_FROM || functions.config().sendgrid?.from;
if (!sendgridApiKey) {
  console.error('SendGrid API key not found. Please set SENDGRID_API_KEY environment variable.');
}
if (!verifiedFromEmail) {
  console.error('SendGrid from email not found. Please set SENDGRID_FROM env or functions.config().sendgrid.from to a verified Sender Identity email.');
}
sgMail.setApiKey(sendgridApiKey);

// Simple Cloud Function to count mood check-ins
exports.countCheckins = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const db = admin.firestore();
    const userId = context.auth.uid;

    // Get user's mood check-ins
    const checkinsRef = db.collection('moodCheckins').where('userId', '==', userId);
    const snapshot = await checkinsRef.get();
    
    return {
      success: true,
      count: snapshot.size,
      userId: userId
    };
  } catch (error) {
    console.error('Error counting check-ins:', error);
    throw new functions.https.HttpsError('internal', 'Failed to count check-ins');
  }
});

// Cloud Function to send support email (for all authenticated users)
exports.sendEmail = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { to, cc, subject, html, text, attachments, priority, readReceipt, replyTo } = data;

    // Validate required fields
    if (!to || !subject || (!html && !text)) {
      throw new functions.https.HttpsError('invalid-argument', 'Missing required email fields');
    }

    // Prepare email message with mental health branding
    const msg = {
      to: Array.isArray(to) ? to : [to],
      from: verifiedFromEmail,
      subject: `[Mental Health Support] ${subject}`,
      html: html || text,
      text: text || html,
    };

    // Add reply-to header (use caller email if provided or Firebase user email)
    try {
      const authUser = context.auth?.token || {};
      const callerEmail = replyTo || authUser.email;
      if (callerEmail) {
        msg.replyTo = callerEmail;
      }
    } catch (_) {
      // ignore
    }

    // Add CC if provided
    if (cc && cc.length > 0) {
      msg.cc = Array.isArray(cc) ? cc : [cc];
    }

    // Add attachments if provided
    if (attachments && attachments.length > 0) {
      msg.attachments = attachments.map(attachment => ({
        filename: attachment.filename,
        content: attachment.content,
        type: attachment.type || 'application/octet-stream',
        disposition: 'attachment'
      }));
    }

    // Add priority if provided
    if (priority && priority !== 'normal') {
      msg.priority = priority;
    }

    // Add read receipt if requested
    if (readReceipt) {
      msg.headers = {
        'X-Mailer': 'Mental Health Support Platform',
        'Return-Receipt-To': 'support@a3-5032-leli.firebaseapp.com'
      };
    }

    // Send email
    const result = await sgMail.send(msg);
    
    console.log('Support email sent successfully:', result[0].statusCode);
    
    return {
      success: true,
      messageId: result[0].headers['x-message-id'],
      statusCode: result[0].statusCode
    };

  } catch (error) {
    console.error('Error sending support email:', error);
    
    if (error.response) {
      // SendGrid API error
      throw new functions.https.HttpsError('internal', `SendGrid error: ${error.response.body.errors[0].message}`);
    } else {
      // Other errors
      throw new functions.https.HttpsError('internal', `Failed to send support email: ${error.message}`);
    }
  }
});

// Cloud Function to get user statistics
exports.getUserStats = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    // Check if user is admin
    const db = admin.firestore();
    const userDoc = await db.collection('users').doc(context.auth.uid).get();
    const userData = userDoc.data();
    
    if (!userData || userData.role !== 'admin') {
      throw new functions.https.HttpsError('permission-denied', 'Only admins can access user statistics');
    }

    // Get user statistics
    const usersSnapshot = await db.collection('users').get();
    const checkinsSnapshot = await db.collection('moodCheckins').get();
    
    const userStats = {
      totalUsers: usersSnapshot.size,
      totalCheckins: checkinsSnapshot.size,
      usersByRole: {},
      checkinsByDate: {}
    };

    // Count users by role
    usersSnapshot.forEach(doc => {
      const userData = doc.data();
      const role = userData.role || 'student';
      userStats.usersByRole[role] = (userStats.usersByRole[role] || 0) + 1;
    });

    // Count check-ins by date
    checkinsSnapshot.forEach(doc => {
      const checkinData = doc.data();
      const date = checkinData.timestamp?.toDate?.()?.toISOString()?.split('T')[0] || 'unknown';
      userStats.checkinsByDate[date] = (userStats.checkinsByDate[date] || 0) + 1;
    });

    return {
      success: true,
      stats: userStats
    };

  } catch (error) {
    console.error('Error getting user stats:', error);
    throw new functions.https.HttpsError('internal', 'Failed to get user statistics');
  }
});

// Cloud Function to process mental health data
exports.processMentalHealthData = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { userId, data: healthData } = data;

    // Validate required fields
    if (!userId || !healthData) {
      throw new functions.https.HttpsError('invalid-argument', 'User ID and health data are required');
    }

    // Check if user is accessing their own data or is admin/counselor
    const db = admin.firestore();
    const userDoc = await db.collection('users').doc(context.auth.uid).get();
    const userData = userDoc.data();
    
    if (context.auth.uid !== userId && (!userData || (userData.role !== 'admin' && userData.role !== 'counselor'))) {
      throw new functions.https.HttpsError('permission-denied', 'You can only access your own data');
    }

    // Process and store mental health data
    const processedData = {
      ...healthData,
      processedAt: admin.firestore.FieldValue.serverTimestamp(),
      processedBy: context.auth.uid
    };

    await db.collection('mentalHealthData').doc(userId).set(processedData, { merge: true });

    return {
      success: true,
      message: 'Mental health data processed successfully'
    };

  } catch (error) {
    console.error('Error processing mental health data:', error);
    throw new functions.https.HttpsError('internal', 'Failed to process mental health data');
  }
});