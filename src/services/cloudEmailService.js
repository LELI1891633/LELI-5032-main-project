import { getFunctions, httpsCallable } from 'firebase/functions'
import { getApp } from 'firebase/app'

class CloudEmailService {
  constructor() {
    const app = getApp()
    this.functions = getFunctions(app)
  }

  // Send welcome email via Cloud Functions
  async sendWelcomeEmail(email, name, role) {
    try {
      const sendWelcomeEmail = httpsCallable(this.functions, 'sendWelcomeEmail')
      const result = await sendWelcomeEmail({
        email: email,
        name: name,
        role: role
      })
      
      return {
        success: true,
        data: result.data
      }
    } catch (error) {
      console.error('Error sending welcome email:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Send password reset email via Cloud Functions
  async sendPasswordResetEmail(email, resetLink) {
    try {
      const sendPasswordResetEmail = httpsCallable(this.functions, 'sendPasswordResetEmail')
      const result = await sendPasswordResetEmail({
        email: email,
        resetLink: resetLink
      })
      
      return {
        success: true,
        data: result.data
      }
    } catch (error) {
      console.error('Error sending password reset email:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Send notification email via Cloud Functions
  async sendNotificationEmail(email, title, message, type = 'general') {
    try {
      const sendNotificationEmail = httpsCallable(this.functions, 'sendNotificationEmail')
      const result = await sendNotificationEmail({
        email: email,
        title: title,
        message: message,
        type: type
      })
      
      return {
        success: true,
        data: result.data
      }
    } catch (error) {
      console.error('Error sending notification email:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Send bulk emails (for counselors only)
  async sendBulkEmails(emails, title, message) {
    try {
      const sendBulkEmails = httpsCallable(this.functions, 'sendBulkEmails')
      const result = await sendBulkEmails({
        emails: emails,
        title: title,
        message: message
      })
      
      return {
        success: true,
        data: result.data
      }
    } catch (error) {
      console.error('Error sending bulk emails:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Send custom email with attachments (for email composition)
  async sendCustomEmail(emailData) {
    try {
      const sendEmail = httpsCallable(this.functions, 'sendEmail')
      
      // Convert File objects to base64 for transmission
      const processedAttachments = []
      if (emailData.attachments && emailData.attachments.length > 0) {
        for (const file of emailData.attachments) {
          const base64 = await this.fileToBase64(file)
          processedAttachments.push({
            filename: file.name,
            content: base64,
            type: file.type,
            size: file.size
          })
        }
      }

      const result = await sendEmail({
        to: emailData.to,
        cc: emailData.cc || [],
        subject: emailData.subject,
        html: emailData.html || emailData.text,
        text: emailData.text || emailData.html,
        attachments: processedAttachments,
        priority: emailData.priority || 'normal',
        readReceipt: emailData.readReceipt || false
      })
      
      return {
        success: true,
        data: result.data,
        message: 'Email sent successfully'
      }
    } catch (error) {
      console.error('Error sending custom email:', error)
      return {
        success: false,
        error: error.message,
        message: `Failed to send email: ${error.message}`
      }
    }
  }

  // Helper method to convert File to base64
  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        // Remove the data URL prefix (data:image/jpeg;base64,)
        const base64 = reader.result.split(',')[1]
        resolve(base64)
      }
      reader.onerror = error => reject(error)
    })
  }
}

export default new CloudEmailService()
