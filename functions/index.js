const functions = require('firebase-functions');
const admin = require('firebase-admin');
const sgMail = require('@sendgrid/mail');

// Initialize Firebase Admin
admin.initializeApp();

// Set SendGrid API key from environment variable
// Priority: 1. Environment variable, 2. Firebase config (deprecated)
const sendgridApiKey = process.env.SENDGRID_API_KEY || functions.config().sendgrid?.api_key;
if (!sendgridApiKey) {
  console.error('SendGrid API key not found. Please set SENDGRID_API_KEY environment variable.');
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

// Cloud Function to send email
exports.sendEmail = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { to, cc, subject, html, text, attachments, priority, readReceipt } = data;

    // Validate required fields
    if (!to || !subject || (!html && !text)) {
      throw new functions.https.HttpsError('invalid-argument', 'Missing required email fields');
    }

    // Prepare email message
    const msg = {
      to: Array.isArray(to) ? to : [to],
      from: 'noreply@a3-5032-leli.firebaseapp.com',
      subject: subject,
      html: html || text,
      text: text || html,
    };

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
        'X-Mailer': 'Firebase Cloud Functions',
        'Return-Receipt-To': 'noreply@a3-5032-leli.firebaseapp.com'
      };
    }

    // Send email
    const result = await sgMail.send(msg);
    
    console.log('Email sent successfully:', result[0].statusCode);
    
    return {
      success: true,
      messageId: result[0].headers['x-message-id'],
      statusCode: result[0].statusCode
    };

  } catch (error) {
    console.error('Error sending email:', error);
    
    if (error.response) {
      // SendGrid API error
      throw new functions.https.HttpsError('internal', `SendGrid error: ${error.response.body.errors[0].message}`);
    } else {
      // Other errors
      throw new functions.https.HttpsError('internal', `Failed to send email: ${error.message}`);
    }
  }
});

// Cloud Function to send bulk emails
exports.sendBulkEmail = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const { recipients, subject, html, text, attachments, priority } = data;

    // Validate required fields
    if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
      throw new functions.https.HttpsError('invalid-argument', 'Recipients array is required');
    }

    if (!subject || (!html && !text)) {
      throw new functions.https.HttpsError('invalid-argument', 'Subject and content are required');
    }

    const results = [];
    const errors = [];

    // Send emails in batches to avoid rate limits
    const batchSize = 10;
    for (let i = 0; i < recipients.length; i += batchSize) {
      const batch = recipients.slice(i, i + batchSize);
      
      const promises = batch.map(async (recipient) => {
        try {
          const msg = {
            to: recipient.email,
            from: 'noreply@a3-5032-leli.firebaseapp.com',
            subject: subject,
            html: html || text,
            text: text || html,
          };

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

          const result = await sgMail.send(msg);
          
          return {
            email: recipient.email,
            success: true,
            messageId: result[0].headers['x-message-id'],
            statusCode: result[0].statusCode
          };
        } catch (error) {
          console.error(`Error sending email to ${recipient.email}:`, error);
          return {
            email: recipient.email,
            success: false,
            error: error.message
          };
        }
      });

      const batchResults = await Promise.all(promises);
      results.push(...batchResults);
      
      // Add delay between batches to respect rate limits
      if (i + batchSize < recipients.length) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    const successCount = results.filter(r => r.success).length;
    const errorCount = results.filter(r => !r.success).length;

    return {
      success: true,
      totalSent: successCount,
      totalErrors: errorCount,
      results: results
    };

  } catch (error) {
    console.error('Error sending bulk emails:', error);
    throw new functions.https.HttpsError('internal', `Failed to send bulk emails: ${error.message}`);
  }
});

// Cloud Function to get user statistics
exports.getUserStats = functions.https.onCall(async (data, context) => {
  try {
    // Verify user is authenticated
    if (!context.auth) {
      throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated');
    }

    const db = admin.firestore();
    const userId = context.auth.uid;

    // Get various user statistics
    const [moodCheckins, appointments, sessions] = await Promise.all([
      db.collection('moodCheckins').where('userId', '==', userId).get(),
      db.collection('appointments').where('userId', '==', userId).get(),
      db.collection('sessions').where('userId', '==', userId).get()
    ]);

    return {
      success: true,
      stats: {
        moodCheckins: moodCheckins.size,
        appointments: appointments.size,
        sessions: sessions.size,
        userId: userId
      }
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

    const { moodData, activityData, sleepData } = data;
    const userId = context.auth.uid;

    // Process and analyze the data
    const analysis = {
      moodTrend: calculateMoodTrend(moodData),
      activityScore: calculateActivityScore(activityData),
      sleepQuality: calculateSleepQuality(sleepData),
      recommendations: generateRecommendations(moodData, activityData, sleepData)
    };

    // Store analysis results
    const db = admin.firestore();
    await db.collection('mentalHealthAnalysis').add({
      userId: userId,
      analysis: analysis,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      dataPoints: {
        mood: moodData?.length || 0,
        activity: activityData?.length || 0,
        sleep: sleepData?.length || 0
      }
    });

    return {
      success: true,
      analysis: analysis
    };
  } catch (error) {
    console.error('Error processing mental health data:', error);
    throw new functions.https.HttpsError('internal', 'Failed to process mental health data');
  }
});

// Helper functions for data analysis
function calculateMoodTrend(moodData) {
  if (!moodData || moodData.length < 2) return 'insufficient_data';
  
  const recent = moodData.slice(-7); // Last 7 entries
  const older = moodData.slice(-14, -7); // Previous 7 entries
  
  const recentAvg = recent.reduce((sum, item) => sum + item.mood, 0) / recent.length;
  const olderAvg = older.reduce((sum, item) => sum + item.mood, 0) / older.length;
  
  if (recentAvg > olderAvg + 0.5) return 'improving';
  if (recentAvg < olderAvg - 0.5) return 'declining';
  return 'stable';
}

function calculateActivityScore(activityData) {
  if (!activityData || activityData.length === 0) return 0;
  
  const totalMinutes = activityData.reduce((sum, item) => sum + (item.duration || 0), 0);
  const days = new Set(activityData.map(item => item.date)).size;
  
  return Math.min(100, Math.round((totalMinutes / days) / 30 * 100)); // Score out of 100
}

function calculateSleepQuality(sleepData) {
  if (!sleepData || sleepData.length === 0) return 'unknown';
  
  const avgSleep = sleepData.reduce((sum, item) => sum + (item.hours || 0), 0) / sleepData.length;
  
  if (avgSleep >= 7 && avgSleep <= 9) return 'good';
  if (avgSleep >= 6 && avgSleep < 7) return 'fair';
  if (avgSleep > 9) return 'excessive';
  return 'poor';
}

function generateRecommendations(moodData, activityData, sleepData) {
  const recommendations = [];
  
  const moodTrend = calculateMoodTrend(moodData);
  const activityScore = calculateActivityScore(activityData);
  const sleepQuality = calculateSleepQuality(sleepData);
  
  if (moodTrend === 'declining') {
    recommendations.push('Consider speaking with a mental health professional');
  }
  
  if (activityScore < 50) {
    recommendations.push('Try to increase your daily physical activity');
  }
  
  if (sleepQuality === 'poor' || sleepQuality === 'excessive') {
    recommendations.push('Focus on improving your sleep hygiene');
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Keep up the great work! Continue your current healthy habits');
  }
  
  return recommendations;
}
