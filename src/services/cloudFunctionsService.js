import { getFunctions, httpsCallable } from 'firebase/functions'
import { getApp } from 'firebase/app'

class CloudFunctionsService {
  constructor() {
    const app = getApp()
    this.functions = getFunctions(app)
  }

  // Call countCheckins Cloud Function
  async getWeeklyCheckinStats() {
    try {
      const countCheckins = httpsCallable(this.functions, 'countCheckins')
      const result = await countCheckins()
      
      return {
        success: true,
        data: result.data
      }
    } catch (error) {
      console.error('Error getting weekly checkin stats:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Call sendBulkNotification Cloud Function
  async sendBulkNotification(emails, title, message, type = 'notification') {
    try {
      const sendBulkNotification = httpsCallable(this.functions, 'sendBulkNotification')
      const result = await sendBulkNotification({
        emails: emails,
        title: title,
        message: message,
        type: type
      })
      
      return {
        success: true,
        data: result.data
      }
    } catch (error) {
      console.error('Error sending bulk notification:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Call existing email functions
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
}

export default new CloudFunctionsService()
