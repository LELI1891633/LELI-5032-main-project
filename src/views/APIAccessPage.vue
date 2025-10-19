<template>
  <div class="api-access-page">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <h2 class="mb-1">🔌 API Access (F3)</h2>
          <p class="text-muted">Open API endpoints for external access to mental health data</p>
        </div>
      </div>

      <!-- API Status -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">
                <i class="fas fa-check-circle me-2"></i>
                API Status: Online
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h6>🌐 Base URL:</h6>
                  <code>http://localhost:3001/api</code>
                </div>
                <div class="col-md-6">
                  <h6>📊 Available Endpoints:</h6>
                  <ul class="list-unstyled">
                    <li><code>GET /api/resources</code> - Mental health resources</li>
                    <li><code>GET /api/checkins/recent</code> - Recent mood check-ins</li>
                    <li><code>GET /api/health</code> - Server health check</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- API Endpoints -->
      <div class="row">
        <!-- Resources API -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="fas fa-hospital me-2"></i>
                Mental Health Resources API
              </h5>
            </div>
            <div class="card-body">
              <h6>Endpoint:</h6>
              <code>GET /api/resources</code>
              
              <h6 class="mt-3">Description:</h6>
              <p>Returns a comprehensive list of mental health resources including counseling centers, support groups, and crisis hotlines.</p>
              
              <h6>Response Format:</h6>
              <pre class="bg-light p-2 rounded"><code>{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": 1,
      "name": "Youth Counseling Center",
      "type": "Counseling Center",
      "address": "123 University Ave",
      "phone": "(555) 123-4567",
      "services": ["Individual Therapy", "Group Therapy"],
      "hours": "Mon-Fri: 8:00 AM - 6:00 PM"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z"
}</code></pre>
              
              <div class="mt-3">
                <button class="btn btn-primary" @click="testResourcesAPI" :disabled="resourcesLoading">
                  <i class="fas fa-play me-1"></i>
                  Test API
                </button>
                <a :href="resourcesUrl" target="_blank" class="btn btn-outline-primary ms-2">
                  <i class="fas fa-external-link-alt me-1"></i>
                  Open in Browser
                </a>
              </div>
              
              <div v-if="resourcesLoading" class="mt-3 text-center">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Testing API...</p>
              </div>
              
              <div v-if="resourcesResult" class="mt-3">
                <div class="alert" :class="resourcesResult.success ? 'alert-success' : 'alert-danger'">
                  <h6>{{ resourcesResult.success ? '✅ Success' : '❌ Error' }}</h6>
                  <p><strong>Count:</strong> {{ resourcesResult.count }} resources</p>
                  <p><strong>Response Time:</strong> {{ resourcesResult.responseTime }}ms</p>
                  <details v-if="resourcesResult.data">
                    <summary>View Sample Data</summary>
                    <pre class="mt-2">{{ JSON.stringify(resourcesResult.data.slice(0, 2), null, 2) }}</pre>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Check-ins API -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h5 class="mb-0">
                <i class="fas fa-chart-line me-2"></i>
                Recent Check-ins API
              </h5>
            </div>
            <div class="card-body">
              <h6>Endpoint:</h6>
              <code>GET /api/checkins/recent</code>
              
              <h6 class="mt-3">Description:</h6>
              <p>Returns mood check-ins from the last 7 days with detailed analytics and summary statistics.</p>
              
              <h6>Response Format:</h6>
              <pre class="bg-light p-2 rounded"><code>{
  "success": true,
  "period": "last_7_days",
  "count": 25,
  "data": [
    {
      "id": "checkin_123",
      "userId": "user_1",
      "date": "2024-01-01",
      "mood": 8,
      "stress": 3,
      "energy": 7,
      "sleep": 8,
      "activity": "Exercise",
      "notes": "Feeling great!"
    }
  ],
  "summary": {
    "averageMood": "7.2",
    "averageStress": "4.1",
    "totalCheckins": 25
  }
}</code></pre>
              
              <div class="mt-3">
                <button class="btn btn-info" @click="testCheckinsAPI" :disabled="checkinsLoading">
                  <i class="fas fa-play me-1"></i>
                  Test API
                </button>
                <a :href="checkinsUrl" target="_blank" class="btn btn-outline-info ms-2">
                  <i class="fas fa-external-link-alt me-1"></i>
                  Open in Browser
                </a>
              </div>
              
              <div v-if="checkinsLoading" class="mt-3 text-center">
                <div class="spinner-border text-info" role="status">
                  <span class="visually-hidden">Loading...</span>
                </div>
                <p class="mt-2">Testing API...</p>
              </div>
              
              <div v-if="checkinsResult" class="mt-3">
                <div class="alert" :class="checkinsResult.success ? 'alert-success' : 'alert-danger'">
                  <h6>{{ checkinsResult.success ? '✅ Success' : '❌ Error' }}</h6>
                  <p><strong>Period:</strong> {{ checkinsResult.period }}</p>
                  <p><strong>Total Check-ins:</strong> {{ checkinsResult.count }}</p>
                  <p v-if="checkinsResult.summary"><strong>Average Mood:</strong> {{ checkinsResult.summary.averageMood }}/10</p>
                  <p><strong>Response Time:</strong> {{ checkinsResult.responseTime }}ms</p>
                  <details v-if="checkinsResult.data">
                    <summary>View Sample Data</summary>
                    <pre class="mt-2">{{ JSON.stringify(checkinsResult.data.slice(0, 2), null, 2) }}</pre>
                  </details>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- API Documentation -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-warning text-dark">
              <h5 class="mb-0">
                <i class="fas fa-book me-2"></i>
                API Documentation & Usage
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h6>📋 Screenshots to Take:</h6>
                  <ol>
                    <li><strong>Browser API Test:</strong> Open API URLs in browser showing JSON responses</li>
                    <li><strong>API Test Page:</strong> This page showing successful API calls</li>
                    <li><strong>Server Logs:</strong> Terminal showing server running and API endpoints</li>
                    <li><strong>Response Examples:</strong> JSON data structure screenshots</li>
                  </ol>
                </div>
                <div class="col-md-6">
                  <h6>🔧 Integration Examples:</h6>
                  <p><strong>JavaScript Fetch:</strong></p>
                  <pre class="bg-light p-2 rounded"><code>fetch('http://localhost:3001/api/resources')
  .then(response => response.json())
  .then(data => console.log(data));</code></pre>
                  
                  <p class="mt-3"><strong>cURL Command:</strong></p>
                  <pre class="bg-light p-2 rounded"><code>curl http://localhost:3001/api/checkins/recent</code></pre>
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
import { ref, computed } from 'vue'

export default {
  name: 'APIAccessPage',
  setup() {
    const resourcesLoading = ref(false)
    const checkinsLoading = ref(false)
    const resourcesResult = ref(null)
    const checkinsResult = ref(null)

    const baseUrl = process.env.NODE_ENV === 'production' 
      ? 'https://a3-5032-leli.web.app' 
      : 'http://localhost:3001'
    const resourcesUrl = computed(() => `${baseUrl}/api/resources`)
    const checkinsUrl = computed(() => `${baseUrl}/api/checkins/recent`)

    const testResourcesAPI = async () => {
      resourcesLoading.value = true
      resourcesResult.value = null
      
      try {
        const startTime = Date.now()
        const response = await fetch(resourcesUrl.value)
        const data = await response.json()
        const responseTime = Date.now() - startTime
        
        resourcesResult.value = {
          success: response.ok,
          count: data.count,
          data: data.data,
          responseTime: responseTime
        }
      } catch (error) {
        resourcesResult.value = {
          success: false,
          error: error.message,
          responseTime: 0
        }
      } finally {
        resourcesLoading.value = false
      }
    }

    const testCheckinsAPI = async () => {
      checkinsLoading.value = true
      checkinsResult.value = null
      
      try {
        const startTime = Date.now()
        const response = await fetch(checkinsUrl.value)
        const data = await response.json()
        const responseTime = Date.now() - startTime
        
        checkinsResult.value = {
          success: response.ok,
          period: data.period,
          count: data.count,
          summary: data.summary,
          data: data.data,
          responseTime: responseTime
        }
      } catch (error) {
        checkinsResult.value = {
          success: false,
          error: error.message,
          responseTime: 0
        }
      } finally {
        checkinsLoading.value = false
      }
    }

    return {
      resourcesLoading,
      checkinsLoading,
      resourcesResult,
      checkinsResult,
      resourcesUrl,
      checkinsUrl,
      testResourcesAPI,
      testCheckinsAPI
    }
  }
}
</script>

<style scoped>
.api-access-page {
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

.bg-info {
  background: linear-gradient(135deg, #17a2b8 0%, #6f42c1 100%) !important;
}

.bg-success {
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%) !important;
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

code {
  background-color: #f8f9fa;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 14px;
}

.btn-primary {
  background-color: #667eea;
  border-color: #667eea;
}

.btn-primary:hover {
  background-color: #5a6fd8;
  border-color: #5a6fd8;
}

.btn-info {
  background-color: #17a2b8;
  border-color: #17a2b8;
}

.btn-info:hover {
  background-color: #138496;
  border-color: #117a8b;
}
</style>
