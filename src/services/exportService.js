import Papa from 'papaparse'
import jsPDF from 'jspdf'
import html2pdf from 'html2pdf.js'

class ExportService {
  constructor() {
    this.defaultFileName = 'mental-health-data'
  }

  // Export data to CSV
  exportToCSV(data, filename = null) {
    try {
      if (!data || !Array.isArray(data) || data.length === 0) {
        throw new Error('No data to export')
      }

      // Convert data to CSV format
      const csv = Papa.unparse(data, {
        header: true,
        delimiter: ',',
        newline: '\n'
      })

      // Create blob and download
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob)
        link.setAttribute('href', url)
        link.setAttribute('download', filename || `${this.defaultFileName}.csv`)
        link.style.visibility = 'hidden'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
      }

      return {
        success: true,
        message: 'CSV file exported successfully',
        filename: filename || `${this.defaultFileName}.csv`
      }
    } catch (error) {
      console.error('CSV export error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Export data to PDF
  exportToPDF(data, filename = null, title = 'Mental Health Data Report') {
    try {
      if (!data || !Array.isArray(data) || data.length === 0) {
        throw new Error('No data to export')
      }

      // Create HTML content for PDF
      const htmlContent = this.generatePDFHTML(data, title)
      
      // Create a temporary div to hold the content
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = htmlContent
      tempDiv.style.position = 'absolute'
      tempDiv.style.left = '-9999px'
      document.body.appendChild(tempDiv)

      // PDF options
      const options = {
        margin: [10, 10, 10, 10],
        filename: filename || `${this.defaultFileName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          letterRendering: true
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait' 
        }
      }

      // Generate PDF
      html2pdf()
        .set(options)
        .from(tempDiv)
        .save()
        .then(() => {
          document.body.removeChild(tempDiv)
        })
        .catch((error) => {
          document.body.removeChild(tempDiv)
          throw error
        })

      return {
        success: true,
        message: 'PDF file exported successfully',
        filename: filename || `${this.defaultFileName}.pdf`
      }
    } catch (error) {
      console.error('PDF export error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }

  // Generate HTML content for PDF
  generatePDFHTML(data, title) {
    const currentDate = new Date().toLocaleDateString()
    const currentTime = new Date().toLocaleTimeString()
    
    // Get column headers from first data object
    const headers = Object.keys(data[0] || {})
    
    return `
      <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px;">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #667eea; padding-bottom: 20px;">
          <h1 style="color: #667eea; margin: 0; font-size: 24px;">🧠 Youth Mental Health</h1>
          <h2 style="color: #333; margin: 10px 0 0 0; font-size: 18px;">${title}</h2>
          <p style="color: #666; margin: 5px 0 0 0; font-size: 12px;">
            Generated on ${currentDate} at ${currentTime}
          </p>
        </div>

        <!-- Summary -->
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #667eea; margin: 0 0 10px 0; font-size: 16px;">📊 Report Summary</h3>
          <p style="margin: 0; color: #333;">
            <strong>Total Records:</strong> ${data.length}<br>
            <strong>Export Date:</strong> ${currentDate}<br>
            <strong>Data Type:</strong> Mental Health Tracking Data
          </p>
        </div>

        <!-- Data Table -->
        <div style="margin-bottom: 20px;">
          <h3 style="color: #667eea; margin: 0 0 15px 0; font-size: 16px;">📋 Data Details</h3>
          <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
            <thead>
              <tr style="background: #667eea; color: white;">
                ${headers.map(header => 
                  `<th style="padding: 8px; border: 1px solid #ddd; text-align: left;">${this.formatHeader(header)}</th>`
                ).join('')}
              </tr>
            </thead>
            <tbody>
              ${data.slice(0, 50).map(row => `
                <tr>
                  ${headers.map(header => 
                    `<td style="padding: 6px; border: 1px solid #ddd;">${this.formatCellValue(row[header])}</td>`
                  ).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
          ${data.length > 50 ? `<p style="text-align: center; color: #666; font-size: 11px; margin-top: 10px;">Showing first 50 records of ${data.length} total records</p>` : ''}
        </div>

        <!-- Footer -->
        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 11px;">
          <p style="margin: 0;">
            This report was generated by Youth Mental Health App<br>
            For support, contact: support@mentalhealth.app
          </p>
        </div>
      </div>
    `
  }

  // Format header names for better readability
  formatHeader(header) {
    const headerMap = {
      'id': 'ID',
      'date': 'Date',
      'mood': 'Mood (1-10)',
      'sleep': 'Sleep (hours)',
      'energy': 'Energy (1-10)',
      'stress': 'Stress (1-10)',
      'note': 'Note',
      'activity': 'Activity',
      'category': 'Category',
      'duration': 'Duration (min)',
      'with_friends': 'With Friends',
      'mood_impact': 'Mood Impact (1-10)',
      'notes': 'Notes',
      'name': 'Name',
      'type': 'Type',
      'contact': 'Contact',
      'availability': 'Availability',
      'rating': 'Rating (1-5)',
      'description': 'Description',
      'title': 'Title',
      'location': 'Location',
      'cost': 'Cost ($)',
      'capacity': 'Capacity'
    }
    return headerMap[header] || header.charAt(0).toUpperCase() + header.slice(1)
  }

  // Format cell values for better display
  formatCellValue(value) {
    if (value === null || value === undefined) {
      return '-'
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No'
    }
    if (typeof value === 'object') {
      return JSON.stringify(value)
    }
    return String(value)
  }

  // Export specific data types
  exportMoodCheckins(data) {
    return this.exportToCSV(data, 'mood-checkins.csv')
  }

  exportDailyActivities(data) {
    return this.exportToCSV(data, 'daily-activities.csv')
  }

  exportHelpfulResources(data) {
    return this.exportToCSV(data, 'helpful-resources.csv')
  }

  exportEvents(data) {
    return this.exportToCSV(data, 'events.csv')
  }

  // Export all data as a comprehensive report
  exportComprehensiveReport(allData, filename = 'comprehensive-report.pdf') {
    try {
      const reportData = {
        moodCheckins: allData.moodCheckins || [],
        dailyActivities: allData.dailyActivities || [],
        helpfulResources: allData.helpfulResources || [],
        events: allData.events || []
      }

      return this.exportToPDF(
        Object.values(reportData).flat(),
        filename,
        'Comprehensive Mental Health Report'
      )
    } catch (error) {
      console.error('Comprehensive report export error:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }
}

export default new ExportService()
