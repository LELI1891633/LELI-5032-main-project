class DataExportService {
  constructor() {
    this.supportedFormats = ['csv', 'json', 'xlsx']
  }

  // Convert data to CSV format
  convertToCSV(data, columns) {
    if (!data || data.length === 0) return ''
    
    // Get column headers
    const headers = columns.map(col => col.label || col.key).join(',')
    
    // Convert data rows
    const rows = data.map(row => {
      return columns.map(col => {
        let value = row[col.key] || ''
        
        // Handle different data types
        if (typeof value === 'object' && value !== null) {
          value = JSON.stringify(value)
        }
        
        // Escape commas and quotes in CSV
        if (typeof value === 'string') {
          value = value.replace(/"/g, '""')
          if (value.includes(',') || value.includes('"') || value.includes('\n')) {
            value = `"${value}"`
          }
        }
        
        return value
      }).join(',')
    })
    
    return [headers, ...rows].join('\n')
  }

  // Convert data to JSON format
  convertToJSON(data, columns) {
    if (!data || data.length === 0) return '[]'
    
    // Filter columns if needed
    const filteredData = data.map(row => {
      const filteredRow = {}
      columns.forEach(col => {
        filteredRow[col.key] = row[col.key]
      })
      return filteredRow
    })
    
    return JSON.stringify(filteredData, null, 2)
  }

  // Download file
  downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    // Clean up
    URL.revokeObjectURL(url)
  }

  // Export data as CSV
  exportAsCSV(data, columns, filename = 'data.csv') {
    try {
      const csvContent = this.convertToCSV(data, columns)
      this.downloadFile(csvContent, filename, 'text/csv;charset=utf-8;')
      return { success: true, message: 'CSV file exported successfully' }
    } catch (error) {
      console.error('Error exporting CSV:', error)
      return { success: false, message: 'Failed to export CSV file' }
    }
  }

  // Export data as JSON
  exportAsJSON(data, columns, filename = 'data.json') {
    try {
      const jsonContent = this.convertToJSON(data, columns)
      this.downloadFile(jsonContent, filename, 'application/json')
      return { success: true, message: 'JSON file exported successfully' }
    } catch (error) {
      console.error('Error exporting JSON:', error)
      return { success: false, message: 'Failed to export JSON file' }
    }
  }

  // Export data as Excel (XLSX) - requires xlsx library
  async exportAsXLSX(data, columns, filename = 'data.xlsx') {
    try {
      // Dynamic import of xlsx library
      const XLSX = await import('xlsx')
      
      // Prepare data for Excel
      const worksheetData = []
      
      // Add headers
      const headers = columns.map(col => col.label || col.key)
      worksheetData.push(headers)
      
      // Add data rows
      data.forEach(row => {
        const rowData = columns.map(col => {
          let value = row[col.key] || ''
          
          // Handle different data types
          if (typeof value === 'object' && value !== null) {
            value = JSON.stringify(value)
          }
          
          return value
        })
        worksheetData.push(rowData)
      })
      
      // Create workbook and worksheet
      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData)
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data')
      
      // Generate and download file
      XLSX.writeFile(workbook, filename)
      
      return { success: true, message: 'Excel file exported successfully' }
    } catch (error) {
      console.error('Error exporting Excel:', error)
      return { success: false, message: 'Failed to export Excel file' }
    }
  }

  // Main export function
  async exportData(data, columns, format, filename) {
    if (!data || data.length === 0) {
      return { success: false, message: 'No data to export' }
    }

    if (!this.supportedFormats.includes(format)) {
      return { success: false, message: 'Unsupported export format' }
    }

    // Generate filename if not provided
    if (!filename) {
      const timestamp = new Date().toISOString().split('T')[0]
      filename = `export_${timestamp}.${format}`
    }

    switch (format) {
      case 'csv':
        return this.exportAsCSV(data, columns, filename)
      case 'json':
        return this.exportAsJSON(data, columns, filename)
      case 'xlsx':
        return await this.exportAsXLSX(data, columns, filename)
      default:
        return { success: false, message: 'Unsupported format' }
    }
  }

  // Get export statistics
  getExportStats(data, columns) {
    return {
      totalRows: data ? data.length : 0,
      totalColumns: columns ? columns.length : 0,
      supportedFormats: this.supportedFormats,
      estimatedSize: this.estimateFileSize(data, columns)
    }
  }

  // Estimate file size
  estimateFileSize(data, columns) {
    if (!data || data.length === 0) return '0 KB'
    
    const sampleSize = Math.min(10, data.length)
    const sampleData = data.slice(0, sampleSize)
    
    // Estimate based on CSV (most common format)
    const csvContent = this.convertToCSV(sampleData, columns)
    const avgRowSize = csvContent.length / sampleSize
    const totalSize = avgRowSize * data.length
    
    // Convert to human readable format
    if (totalSize < 1024) return `${Math.round(totalSize)} B`
    if (totalSize < 1024 * 1024) return `${Math.round(totalSize / 1024)} KB`
    return `${Math.round(totalSize / (1024 * 1024))} MB`
  }

  // Validate data before export
  validateData(data, columns) {
    const errors = []
    
    if (!data || !Array.isArray(data)) {
      errors.push('Data must be an array')
    }
    
    if (!columns || !Array.isArray(columns)) {
      errors.push('Columns must be an array')
    }
    
    if (data && data.length > 10000) {
      errors.push('Large datasets may take time to export')
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    }
  }
}

export default new DataExportService()
