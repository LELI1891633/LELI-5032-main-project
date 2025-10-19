<template>
  <div class="export-page">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <h2 class="mb-1">📊 Data Export Center</h2>
          <p class="text-muted">Export your mental health data in CSV or PDF format</p>
        </div>
      </div>

      <!-- Export Options -->
      <div class="row">
        <!-- Individual Table Exports -->
        <div class="col-md-8">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="fas fa-table me-2"></i>
                Export Individual Tables
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <!-- Mood Check-ins Export -->
                <div class="col-md-6 mb-3">
                  <div class="export-card">
                    <div class="export-icon">
                      <i class="fas fa-heart text-danger"></i>
                    </div>
                    <h6>Mood Check-ins</h6>
                    <p class="text-muted small">Export your daily mood tracking data</p>
                    <div class="btn-group w-100">
                      <button class="btn btn-outline-success btn-sm" @click="exportMoodCheckins('csv')">
                        <i class="fas fa-file-csv"></i> CSV
                      </button>
                      <button class="btn btn-outline-danger btn-sm" @click="exportMoodCheckins('pdf')">
                        <i class="fas fa-file-pdf"></i> PDF
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Daily Activities Export -->
                <div class="col-md-6 mb-3">
                  <div class="export-card">
                    <div class="export-icon">
                      <i class="fas fa-calendar-day text-success"></i>
                    </div>
                    <h6>Daily Activities</h6>
                    <p class="text-muted small">Export your activity tracking data</p>
                    <div class="btn-group w-100">
                      <button class="btn btn-outline-success btn-sm" @click="exportDailyActivities('csv')">
                        <i class="fas fa-file-csv"></i> CSV
                      </button>
                      <button class="btn btn-outline-danger btn-sm" @click="exportDailyActivities('pdf')">
                        <i class="fas fa-file-pdf"></i> PDF
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Helpful Resources Export -->
                <div class="col-md-6 mb-3">
                  <div class="export-card">
                    <div class="export-icon">
                      <i class="fas fa-hands-helping text-info"></i>
                    </div>
                    <h6>Helpful Resources</h6>
                    <p class="text-muted small">Export mental health resources</p>
                    <div class="btn-group w-100">
                      <button class="btn btn-outline-success btn-sm" @click="exportHelpfulResources('csv')">
                        <i class="fas fa-file-csv"></i> CSV
                      </button>
                      <button class="btn btn-outline-danger btn-sm" @click="exportHelpfulResources('pdf')">
                        <i class="fas fa-file-pdf"></i> PDF
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Events Export -->
                <div class="col-md-6 mb-3">
                  <div class="export-card">
                    <div class="export-icon">
                      <i class="fas fa-calendar-alt text-warning"></i>
                    </div>
                    <h6>Events</h6>
                    <p class="text-muted small">Export upcoming events and activities</p>
                    <div class="btn-group w-100">
                      <button class="btn btn-outline-success btn-sm" @click="exportEvents('csv')">
                        <i class="fas fa-file-csv"></i> CSV
                      </button>
                      <button class="btn btn-outline-danger btn-sm" @click="exportEvents('pdf')">
                        <i class="fas fa-file-pdf"></i> PDF
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Comprehensive Export -->
        <div class="col-md-4">
          <div class="card">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">
                <i class="fas fa-file-archive me-2"></i>
                Comprehensive Report
              </h5>
            </div>
            <div class="card-body text-center">
              <div class="comprehensive-icon mb-3">
                <i class="fas fa-chart-line text-success"></i>
              </div>
              <h6>Complete Data Export</h6>
              <p class="text-muted small">Export all your data in a comprehensive PDF report</p>
              <button class="btn btn-success w-100" @click="exportComprehensiveReport" :disabled="isExporting">
                <i class="fas fa-file-pdf" :class="{ 'fa-spin': isExporting }"></i>
                Export Complete Report
              </button>
            </div>
          </div>

          <!-- Export History -->
          <div class="card mt-3">
            <div class="card-header bg-info text-white">
              <h5 class="mb-0">
                <i class="fas fa-history me-2"></i>
                Export History
              </h5>
            </div>
            <div class="card-body">
              <div v-if="exportHistory.length === 0" class="text-center text-muted">
                <i class="fas fa-inbox fa-2x mb-2"></i>
                <p class="mb-0">No exports yet</p>
              </div>
              <div v-else>
                <div v-for="(exportItem, index) in exportHistory.slice(0, 5)" :key="index" class="export-history-item">
                  <div class="d-flex justify-content-between align-items-center">
                    <div>
                      <small class="text-muted">{{ exportItem.type }}</small>
                      <br>
                      <small class="fw-bold">{{ exportItem.filename }}</small>
                    </div>
                    <small class="text-muted">{{ exportItem.timestamp }}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Export Status -->
      <div v-if="exportStatus" class="row mt-4">
        <div class="col-12">
          <div class="alert" :class="exportStatus.success ? 'alert-success' : 'alert-danger'" role="alert">
            <div class="d-flex align-items-center">
              <i :class="exportStatus.success ? 'fas fa-check-circle' : 'fas fa-exclamation-triangle'" class="me-2"></i>
              <div>
                <strong>{{ exportStatus.success ? 'Export Successful!' : 'Export Failed' }}</strong>
                <p class="mb-0">{{ exportStatus.message }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Export Instructions -->
      <div class="row mt-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-warning text-dark">
              <h5 class="mb-0">
                <i class="fas fa-info-circle me-2"></i>
                Export Instructions
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h6>📄 CSV Export:</h6>
                  <ul class="mb-0">
                    <li>Compatible with Excel, Google Sheets</li>
                    <li>Raw data format</li>
                    <li>Easy to analyze and process</li>
                    <li>Smaller file size</li>
                  </ul>
                </div>
                <div class="col-md-6">
                  <h6>📋 PDF Export:</h6>
                  <ul class="mb-0">
                    <li>Professional report format</li>
                    <li>Includes charts and summaries</li>
                    <li>Ready for printing or sharing</li>
                    <li>Formatted for easy reading</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import ExportService from '@/services/exportService'
import MentalHealthDataService from '@/services/mentalHealthDataService'

export default {
  name: 'ExportPage',
  setup() {
    const isExporting = ref(false)
    const exportStatus = ref(null)
    const exportHistory = ref([])

    // Load sample data
    const loadData = () => {
      return {
        moodCheckins: MentalHealthDataService.generateMoodCheckins(30),
        dailyActivities: MentalHealthDataService.generateDailyActivities(50),
        helpfulResources: MentalHealthDataService.generateHelpfulResources(20),
        events: MentalHealthDataService.generateEvents(15)
      }
    }

    const showExportStatus = (success, message) => {
      exportStatus.value = { success, message }
      setTimeout(() => {
        exportStatus.value = null
      }, 5000)
    }

    const addToHistory = (type, filename) => {
      exportHistory.value.unshift({
        type,
        filename,
        timestamp: new Date().toLocaleTimeString()
      })
      // Keep only last 10 exports
      if (exportHistory.value.length > 10) {
        exportHistory.value = exportHistory.value.slice(0, 10)
      }
    }

    const exportMoodCheckins = async (format) => {
      isExporting.value = true
      try {
        const data = loadData().moodCheckins
        const result = format === 'csv' 
          ? ExportService.exportMoodCheckins(data)
          : ExportService.exportToPDF(data, 'mood-checkins.pdf', 'Mood Check-ins Report')
        
        if (result.success) {
          showExportStatus(true, `${format.toUpperCase()} file exported successfully!`)
          addToHistory(format.toUpperCase(), result.filename)
        } else {
          showExportStatus(false, result.error)
        }
      } catch (error) {
        showExportStatus(false, error.message)
      } finally {
        isExporting.value = false
      }
    }

    const exportDailyActivities = async (format) => {
      isExporting.value = true
      try {
        const data = loadData().dailyActivities
        const result = format === 'csv' 
          ? ExportService.exportDailyActivities(data)
          : ExportService.exportToPDF(data, 'daily-activities.pdf', 'Daily Activities Report')
        
        if (result.success) {
          showExportStatus(true, `${format.toUpperCase()} file exported successfully!`)
          addToHistory(format.toUpperCase(), result.filename)
        } else {
          showExportStatus(false, result.error)
        }
      } catch (error) {
        showExportStatus(false, error.message)
      } finally {
        isExporting.value = false
      }
    }

    const exportHelpfulResources = async (format) => {
      isExporting.value = true
      try {
        const data = loadData().helpfulResources
        const result = format === 'csv' 
          ? ExportService.exportHelpfulResources(data)
          : ExportService.exportToPDF(data, 'helpful-resources.pdf', 'Helpful Resources Report')
        
        if (result.success) {
          showExportStatus(true, `${format.toUpperCase()} file exported successfully!`)
          addToHistory(format.toUpperCase(), result.filename)
        } else {
          showExportStatus(false, result.error)
        }
      } catch (error) {
        showExportStatus(false, error.message)
      } finally {
        isExporting.value = false
      }
    }

    const exportEvents = async (format) => {
      isExporting.value = true
      try {
        const data = loadData().events
        const result = format === 'csv' 
          ? ExportService.exportEvents(data)
          : ExportService.exportToPDF(data, 'events.pdf', 'Events Report')
        
        if (result.success) {
          showExportStatus(true, `${format.toUpperCase()} file exported successfully!`)
          addToHistory(format.toUpperCase(), result.filename)
        } else {
          showExportStatus(false, result.error)
        }
      } catch (error) {
        showExportStatus(false, error.message)
      } finally {
        isExporting.value = false
      }
    }

    const exportComprehensiveReport = async () => {
      isExporting.value = true
      try {
        const allData = loadData()
        const result = ExportService.exportComprehensiveReport(allData, 'comprehensive-mental-health-report.pdf')
        
        if (result.success) {
          showExportStatus(true, 'Comprehensive report exported successfully!')
          addToHistory('PDF', result.filename)
        } else {
          showExportStatus(false, result.error)
        }
      } catch (error) {
        showExportStatus(false, error.message)
      } finally {
        isExporting.value = false
      }
    }

    onMounted(() => {
      // Load export history from localStorage
      const savedHistory = localStorage.getItem('exportHistory')
      if (savedHistory) {
        exportHistory.value = JSON.parse(savedHistory)
      }
    })

    // Save export history to localStorage
    const saveHistory = () => {
      localStorage.setItem('exportHistory', JSON.stringify(exportHistory.value))
    }

    // Watch exportHistory and save to localStorage
    const unwatch = ref(null)
    onMounted(() => {
      unwatch.value = ref(exportHistory.value)
    })

    return {
      isExporting,
      exportStatus,
      exportHistory,
      exportMoodCheckins,
      exportDailyActivities,
      exportHelpfulResources,
      exportEvents,
      exportComprehensiveReport
    }
  }
}
</script>

<style scoped>
.export-page {
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
}

.card {
  border: none;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 15px;
}

.card-header {
  border-radius: 15px 15px 0 0 !important;
  border: none;
}

.bg-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}

.bg-success {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%) !important;
}

.bg-info {
  background: linear-gradient(135deg, #17a2b8 0%, #6f42c1 100%) !important;
}

.bg-warning {
  background: linear-gradient(135deg, #ffc107 0%, #fd7e14 100%) !important;
}

.export-card {
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.export-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.export-icon {
  font-size: 2rem;
  margin-bottom: 10px;
}

.comprehensive-icon {
  font-size: 3rem;
}

.export-history-item {
  padding: 10px 0;
  border-bottom: 1px solid #e9ecef;
}

.export-history-item:last-child {
  border-bottom: none;
}

.btn-group .btn {
  border-radius: 6px;
}

.btn-outline-success {
  color: #28a745;
  border-color: #28a745;
}

.btn-outline-success:hover {
  background-color: #28a745;
  border-color: #28a745;
}

.btn-outline-danger {
  color: #dc3545;
  border-color: #dc3545;
}

.btn-outline-danger:hover {
  background-color: #dc3545;
  border-color: #dc3545;
}

.btn-success {
  background-color: #28a745;
  border-color: #28a745;
}

.btn-success:hover {
  background-color: #218838;
  border-color: #1e7e34;
}

.fa-spin {
  animation: fa-spin 1s infinite linear;
}

@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
