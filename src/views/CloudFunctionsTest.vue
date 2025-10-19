<template>
  <div class="cloud-functions-test">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <h2 class="mb-1">🧪 Cloud Functions Test</h2>
          <p class="text-muted">Testing E1: Cloud Functions functionality</p>
        </div>
      </div>

      <!-- Test Results -->
      <div class="row">
        <!-- Count Checkins Test -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="fas fa-chart-bar me-2"></i>
                Test 1: Count Checkins Function
              </h5>
            </div>
            <div class="card-body">
              <p>This function counts weekly mood check-ins from Firestore.</p>
              
              <div v-if="countTest.loading" class="text-center">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Testing function...</p>
              </div>
              
              <div v-else-if="countTest.result" class="alert" :class="countTest.success ? 'alert-success' : 'alert-danger'">
                <h6>{{ countTest.success ? '✅ Success' : '❌ Error' }}</h6>
                <pre>{{ JSON.stringify(countTest.result, null, 2) }}</pre>
              </div>
              
              <button class="btn btn-primary" @click="testCountCheckins" :disabled="countTest.loading">
                <i class="fas fa-play me-1"></i>
                Test Count Checkins
              </button>
            </div>
          </div>
        </div>

        <!-- Bulk Notification Test -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">
                <i class="fas fa-envelope me-2"></i>
                Test 2: Bulk Notification Function
              </h5>
            </div>
            <div class="card-body">
              <p>This function sends bulk notification emails.</p>
              
              <div v-if="bulkTest.loading" class="text-center">
                <div class="spinner-border text-success" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Testing function...</p>
              </div>
              
              <div v-else-if="bulkTest.result" class="alert" :class="bulkTest.success ? 'alert-success' : 'alert-danger'">
                <h6>{{ bulkTest.success ? '✅ Success' : '❌ Error' }}</h6>
                <pre>{{ JSON.stringify(bulkTest.result, null, 2) }}</pre>
              </div>
              
              <button class="btn btn-success" @click="testBulkNotification" :disabled="bulkTest.loading">
                <i class="fas fa-play me-1"></i>
                Test Bulk Notification
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Function Status -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h5 class="mb-0">
                <i class="fas fa-info-circle me-2"></i>
                Cloud Functions Status
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h6>📋 Function List:</h6>
                  <ul class="list-unstyled">
                    <li><i class="fas fa-code me-2"></i>countCheckins</li>
                    <li><i class="fas fa-code me-2"></i>sendBulkNotification</li>
                    <li><i class="fas fa-code me-2"></i>sendWelcomeEmail</li>
                    <li><i class="fas fa-code me-2"></i>sendPasswordResetEmail</li>
                  </ul>
                </div>
                <div class="col-md-6">
                  <h6>⚠️ Deployment Status:</h6>
                  <div class="alert alert-warning" role="alert">
                    <strong>Note:</strong> Functions need to be deployed to Firebase.<br>
                    <small>Upgrade to Blaze plan required for deployment.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Test Instructions -->
      <div class="row mt-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-warning text-dark">
              <h5 class="mb-0">
                <i class="fas fa-exclamation-triangle me-2"></i>
                Test Instructions
              </h5>
            </div>
            <div class="card-body">
              <h6>📸 Screenshots to Take:</h6>
              <ol>
                <li><strong>Firebase Console:</strong> Functions page showing deployed functions</li>
                <li><strong>VSCode Terminal:</strong> Successful deployment output</li>
                <li><strong>Test Page:</strong> This page showing successful function calls</li>
                <li><strong>Email Screenshot:</strong> Received notification email</li>
              </ol>
              
              <h6 class="mt-3">🔧 Deployment Steps:</h6>
              <ol>
                <li>Upgrade Firebase project to Blaze plan</li>
                <li>Run: <code>firebase deploy --only functions</code></li>
                <li>Test functions from this page</li>
                <li>Take screenshots for submission</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import CloudFunctionsService from '@/services/cloudFunctionsService'

export default {
  name: 'CloudFunctionsTest',
  setup() {
    const countTest = ref({
      loading: false,
      success: false,
      result: null
    })

    const bulkTest = ref({
      loading: false,
      success: false,
      result: null
    })

    const testCountCheckins = async () => {
      countTest.value.loading = true
      countTest.value.result = null
      
      try {
        const result = await CloudFunctionsService.getWeeklyCheckinStats()
        countTest.value.success = result.success
        countTest.value.result = result
      } catch (error) {
        countTest.value.success = false
        countTest.value.result = {
          error: error.message,
          details: 'Function not deployed or authentication required'
        }
      } finally {
        countTest.value.loading = false
      }
    }

    const testBulkNotification = async () => {
      bulkTest.value.loading = true
      bulkTest.value.result = null
      
      try {
        // Test with a single email (your own email for testing)
        const result = await CloudFunctionsService.sendBulkNotification(
          ['test@example.com'], // Replace with your email for testing
          'Test Notification',
          'This is a test notification from Cloud Functions.',
          'test'
        )
        bulkTest.value.success = result.success
        bulkTest.value.result = result
      } catch (error) {
        bulkTest.value.success = false
        bulkTest.value.result = {
          error: error.message,
          details: 'Function not deployed or authentication required'
        }
      } finally {
        bulkTest.value.loading = false
      }
    }

    return {
      countTest,
      bulkTest,
      testCountCheckins,
      testBulkNotification
    }
  }
}
</script>

<style scoped>
.cloud-functions-test {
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

pre {
  background-color: #f8f9fa;
  padding: 10px;
  border-radius: 5px;
  font-size: 12px;
  max-height: 200px;
  overflow-y: auto;
}

.btn-primary {
  background-color: #667eea;
  border-color: #667eea;
}

.btn-primary:hover {
  background-color: #5a6fd8;
  border-color: #5a6fd8;
}

.btn-success {
  background-color: #28a745;
  border-color: #28a745;
}

.btn-success:hover {
  background-color: #218838;
  border-color: #1e7e34;
}
</style>
