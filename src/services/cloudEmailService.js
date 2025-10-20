class CloudEmailService {

  // Send support email with attachments (for mental health support)
  async sendSupportEmail(emailData) {
    try {
      console.log('Attempting to send support email with data:', emailData)
      
      // Convert File objects to base64 for transmission
      // Attachments removed per request

      const emailPayload = {
        to: emailData.to,
        cc: emailData.cc || [],
        subject: emailData.subject,
        html: emailData.html || emailData.text,
        text: emailData.text || emailData.html,
        attachments: [],
        priority: emailData.priority || 'normal',
        readReceipt: emailData.readReceipt || false
      }

      console.log('Sending support email via Resend API with payload:', emailPayload)
      const response = await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: emailPayload.to,
          cc: emailPayload.cc,
          subject: emailPayload.subject,
          html: emailPayload.html,
          text: emailPayload.text,
          attachments: emailPayload.attachments,
          priority: emailPayload.priority
        })
      })

      let result
      const contentType = response.headers.get('content-type') || ''
      if (contentType.includes('application/json')) {
        result = await response.json()
      } else {
        const text = await response.text()
        try { result = JSON.parse(text) } catch { result = { success: false, error: text } }
      }

      if (!response.ok || !result?.success) {
        const message = result?.error || `Request failed: ${response.status} ${response.statusText}`
        throw new Error(message)
      }
      console.log('Support email sent successfully:', result)
      
      return {
        success: true,
        data: result.data,
        message: 'Support email sent successfully'
      }
    } catch (error) {
      console.error('Error sending support email:', error)
      console.error('Error details:', error)
      
      // Provide more specific error messages
      let errorMessage = 'Failed to send support email'
      if (String(error.message || '').includes('CSP')) {
        errorMessage = 'Security policy blocked the request. Please refresh the page.'
      }
      
      return {
        success: false,
        error: error.message,
        code: undefined,
        message: errorMessage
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
