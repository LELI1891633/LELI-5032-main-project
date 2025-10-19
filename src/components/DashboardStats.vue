<template>
  <div class="dashboard-stats">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <h2 class="mb-1">📊 Weekly Mental Health Dashboard</h2>
          <p class="text-muted">Your mental health statistics powered by Cloud Functions</p>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="row">
        <div class="col-12 text-center">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-2">Loading your weekly statistics...</p>
        </div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="row">
        <div class="col-12">
          <div class="alert alert-danger" role="alert">
            <h4 class="alert-heading">⚠️ Unable to Load Statistics</h4>
            <p>{{ error }}</p>
            <button class="btn btn-outline-danger" @click="loadStats">
              <i class="fas fa-redo me-1"></i>
              Try Again
            </button>
          </div>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div v-else-if="stats" class="row">
        <!-- Weekly Check-ins Count -->
        <div class="col-md-3 mb-4">
          <div class="stat-card text-center">
            <div class="stat-icon">
              <i class="fas fa-calendar-check text-primary"></i>
            </div>
            <h3 class="stat-number text-primary">{{ stats.weeklyCount }}</h3>
            <p class="stat-label">Weekly Check-ins</p>
            <small class="text-muted">{{ stats.weekStart }} to {{ stats.weekEnd }}</small>
          </div>
        </div>

        <!-- Average Mood -->
        <div class="col-md-3 mb-4">
          <div class="stat-card text-center">
            <div class="stat-icon">
              <i class="fas fa-heart text-success"></i>
            </div>
            <h3 class="stat-number text-success">{{ stats.averageMood }}</h3>
            <p class="stat-label">Average Mood</p>
            <small class="text-muted">Out of 10</small>
          </div>
        </div>

        <!-- Average Stress -->
        <div class="col-md-3 mb-4">
          <div class="stat-card text-center">
            <div class="stat-icon">
              <i class="fas fa-exclamation-triangle text-warning"></i>
            </div>
            <h3 class="stat-number text-warning">{{ stats.averageStress }}</h3>
            <p class="stat-label">Average Stress</p>
            <small class="text-muted">Out of 10</small>
          </div>
        </div>

        <!-- Average Energy -->
        <div class="col-md-3 mb-4">
          <div class="stat-card text-center">
            <div class="stat-icon">
              <i class="fas fa-bolt text-info"></i>
            </div>
            <h3 class="stat-number text-info">{{ stats.averageEnergy }}</h3>
            <p class="stat-label">Average Energy</p>
            <small class="text-muted">Out of 10</small>
          </div>
        </div>
      </div>

      <!-- Cloud Functions Info -->
      <div class="row mt-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="fas fa-cloud me-2"></i>
                Cloud Functions Status
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h6>✅ Deployed Functions:</h6>
                  <ul class="list-unstyled">
                    <li><i class="fas fa-check text-success me-2"></i>countCheckins</li>
                    <li><i class="fas fa-check text-success me-2"></i>sendBulkNotification</li>
                    <li><i class="fas fa-check text-success me-2"></i>sendWelcomeEmail</li>
                    <li><i class="fas fa-check text-success me-2"></i>sendPasswordResetEmail</li>
                  </ul>
                </div>
                <div class="col-md-6">
                  <h6>📊 Data Source:</h6>
                  <p class="mb-1"><strong>Database:</strong> Firestore</p>
                  <p class="mb-1"><strong>Collection:</strong> moodCheckins</p>
                  <p class="mb-0"><strong>Processing:</strong> Serverless Cloud Functions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Refresh Button -->
      <div class="row mt-3">
        <div class="col-12 text-center">
          <button class="btn btn-outline-primary" @click="loadStats" :disabled="isLoading">
            <i class="fas fa-sync-alt me-1" :class="{ 'fa-spin': isLoading }"></i>
            Refresh Statistics
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import CloudFunctionsService from '@/services/cloudFunctionsService'

export default {
  name: 'DashboardStats',
  setup() {
    const isLoading = ref(false)
    const error = ref('')
    const stats = ref(null)

    const loadStats = async () => {
      isLoading.value = true
      error.value = ''
      
      try {
        const result = await CloudFunctionsService.getWeeklyCheckinStats()
        
        if (result.success) {
          stats.value = result.data
        } else {
          error.value = result.error || 'Failed to load statistics'
        }
      } catch (err) {
        error.value = 'An unexpected error occurred'
        console.error('Error loading stats:', err)
      } finally {
        isLoading.value = false
      }
    }

    onMounted(() => {
      loadStats()
    })

    return {
      isLoading,
      error,
      stats,
      loadStats
    }
  }
}
</script>

<style scoped>
.dashboard-stats {
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
}

.stat-card {
  background: white;
  border-radius: 15px;
  padding: 30px 20px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  font-size: 2.5rem;
  margin-bottom: 15px;
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 1.1rem;
  font-weight: 500;
  color: #6c757d;
  margin-bottom: 5px;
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

.text-primary { color: #667eea !important; }
.text-success { color: #28a745 !important; }
.text-warning { color: #ffc107 !important; }
.text-info { color: #17a2b8 !important; }

.btn-outline-primary {
  color: #667eea;
  border-color: #667eea;
}

.btn-outline-primary:hover {
  background-color: #667eea;
  border-color: #667eea;
}

.fa-spin {
  animation: fa-spin 1s infinite linear;
}

@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
