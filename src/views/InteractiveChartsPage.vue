<template>
  <div class="charts-page">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <h2 class="mb-1">📊 Interactive Charts (F4)</h2>
          <p class="text-muted">Mental health analytics and data visualization</p>
        </div>
      </div>

      <!-- Analytics Summary -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card bg-gradient-primary text-white">
            <div class="card-body">
              <div class="row">
                <div class="col-md-3 text-center">
                  <h3 class="mb-1">{{ analyticsSummary.totalCheckins }}</h3>
                  <p class="mb-0">Total Check-ins</p>
                </div>
                <div class="col-md-3 text-center">
                  <h3 class="mb-1">{{ analyticsSummary.averageMood }}</h3>
                  <p class="mb-0">Avg Mood (1-10)</p>
                </div>
                <div class="col-md-3 text-center">
                  <h3 class="mb-1">{{ analyticsSummary.averageStress }}</h3>
                  <p class="mb-0">Avg Stress (1-10)</p>
                </div>
                <div class="col-md-3 text-center">
                  <h3 class="mb-1">{{ analyticsSummary.averageEnergy }}</h3>
                  <p class="mb-0">Avg Energy (1-10)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row 1 -->
      <div class="row mb-4">
        <!-- Mood Trend Chart -->
        <div class="col-lg-8">
          <InteractiveChart
            type="line"
            :data="moodTrendData"
            title="📈 Mood & Wellness Trends (Last 7 Days)"
            chart-info="Shows daily averages for mood, stress, and energy levels"
            :loading="loading"
            :error="error"
            :last-updated="lastUpdated"
          />
        </div>
        
        <!-- Stress Sources Pie Chart -->
        <div class="col-lg-4">
          <InteractiveChart
            type="pie"
            :data="stressSourcesData"
            title="🍰 Stress Sources Distribution"
            chart-info="Breakdown of main stress sources from high-stress check-ins"
            :loading="loading"
            :error="error"
            :last-updated="lastUpdated"
          />
        </div>
      </div>

      <!-- Charts Row 2 -->
      <div class="row mb-4">
        <!-- Activity Distribution -->
        <div class="col-lg-6">
          <InteractiveChart
            type="doughnut"
            :data="activityDistributionData"
            title="🎯 Daily Activities Distribution"
            chart-info="Most common activities reported in check-ins"
            :loading="loading"
            :error="error"
            :last-updated="lastUpdated"
          />
        </div>
        
        <!-- Sleep Pattern Chart -->
        <div class="col-lg-6">
          <InteractiveChart
            type="bar"
            :data="sleepPatternData"
            title="😴 Sleep Patterns (Last 7 Days)"
            chart-info="Average sleep hours per day"
            :loading="loading"
            :error="error"
            :last-updated="lastUpdated"
          />
        </div>
      </div>

      <!-- Data Insights -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h5 class="mb-0">
                <i class="fas fa-lightbulb me-2"></i>
                Data Insights & Recommendations
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <h6>📊 Key Insights:</h6>
                  <ul class="list-unstyled">
                    <li v-for="insight in insights" :key="insight" class="mb-2">
                      <i class="fas fa-check-circle text-success me-2"></i>
                      {{ insight }}
                    </li>
                  </ul>
                </div>
                <div class="col-md-6">
                  <h6>💡 Recommendations:</h6>
                  <ul class="list-unstyled">
                    <li v-for="recommendation in recommendations" :key="recommendation" class="mb-2">
                      <i class="fas fa-star text-warning me-2"></i>
                      {{ recommendation }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Refresh Button -->
      <div class="row mt-4">
        <div class="col-12 text-center">
          <button 
            class="btn btn-primary btn-lg" 
            @click="refreshAllCharts"
            :disabled="loading"
          >
            <i class="fas fa-sync-alt" :class="{ 'fa-spin': loading }"></i>
            Refresh All Charts
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import InteractiveChart from '@/components/InteractiveChart.vue'
import ChartDataService from '@/services/chartDataService.js'

export default {
  name: 'InteractiveChartsPage',
  components: {
    InteractiveChart
  },
  setup() {
    const loading = ref(false)
    const error = ref('')
    const lastUpdated = ref('')
    const analyticsData = ref(null)

    // Chart data
    const moodTrendData = ref(null)
    const stressSourcesData = ref(null)
    const activityDistributionData = ref(null)
    const sleepPatternData = ref(null)

    // Analytics summary
    const analyticsSummary = computed(() => {
      if (!analyticsData.value) {
        return {
          totalCheckins: 0,
          averageMood: '0.0',
          averageStress: '0.0',
          averageEnergy: '0.0'
        }
      }

      const moodTrend = analyticsData.value.moodTrend
      const rawData = moodTrend?.rawData || []
      
      if (rawData.length === 0) {
        return {
          totalCheckins: 0,
          averageMood: '0.0',
          averageStress: '0.0',
          averageEnergy: '0.0'
        }
      }

      const totalCheckins = rawData.reduce((sum, day) => sum + day.checkinCount, 0)
      const avgMood = (rawData.reduce((sum, day) => sum + parseFloat(day.averageMood), 0) / rawData.length).toFixed(1)
      const avgStress = (rawData.reduce((sum, day) => sum + parseFloat(day.averageStress), 0) / rawData.length).toFixed(1)
      const avgEnergy = (rawData.reduce((sum, day) => sum + parseFloat(day.averageEnergy), 0) / rawData.length).toFixed(1)

      return {
        totalCheckins,
        averageMood: avgMood,
        averageStress: avgStress,
        averageEnergy: avgEnergy
      }
    })

    // Generate insights based on data
    const insights = computed(() => {
      if (!analyticsData.value) return []

      const insights = []
      const moodTrend = analyticsData.value.moodTrend
      const stressSources = analyticsData.value.stressSources

      if (moodTrend?.rawData) {
        const avgMood = parseFloat(analyticsSummary.value.averageMood)
        if (avgMood >= 7) {
          insights.push('Mood levels are generally positive this week')
        } else if (avgMood <= 4) {
          insights.push('Mood levels are concerning and may need attention')
        }

        const moodTrend = moodTrend.rawData.map(d => parseFloat(d.averageMood))
        const isImproving = moodTrend[moodTrend.length - 1] > moodTrend[0]
        if (isImproving) {
          insights.push('Mood trend is improving over the week')
        }
      }

      if (stressSources?.rawData) {
        const topStressSource = Object.entries(stressSources.rawData)
          .sort(([,a], [,b]) => b - a)[0]
        
        if (topStressSource && topStressSource[1] > 0) {
          insights.push(`${topStressSource[0]} is the primary stress source`)
        }
      }

      return insights.length > 0 ? insights : ['No significant patterns detected in current data']
    })

    // Generate recommendations
    const recommendations = computed(() => {
      const recs = []
      
      if (analyticsData.value) {
        const avgMood = parseFloat(analyticsSummary.value.averageMood)
        const avgStress = parseFloat(analyticsSummary.value.averageStress)
        const avgEnergy = parseFloat(analyticsSummary.value.averageEnergy)

        if (avgMood < 6) {
          recs.push('Consider engaging in mood-boosting activities')
        }
        
        if (avgStress > 6) {
          recs.push('Practice stress management techniques')
        }
        
        if (avgEnergy < 5) {
          recs.push('Focus on improving sleep quality and nutrition')
        }

        const stressSources = analyticsData.value.stressSources?.rawData
        if (stressSources) {
          const topStress = Object.entries(stressSources).sort(([,a], [,b]) => b - a)[0]
          if (topStress && topStress[1] > 0) {
            recs.push(`Address ${topStress[0].toLowerCase()} concerns`)
          }
        }
      }

      return recs.length > 0 ? recs : ['Continue monitoring your mental health patterns']
    })

    const loadAnalyticsData = async () => {
      loading.value = true
      error.value = ''
      
      try {
        const data = await ChartDataService.getAnalyticsData()
        
        if (data.success) {
          analyticsData.value = data
          moodTrendData.value = data.moodTrend
          stressSourcesData.value = data.stressSources
          activityDistributionData.value = data.activityDistribution
          
          // Generate sleep pattern data
          sleepPatternData.value = generateSleepPatternData(data.moodTrend)
          
          lastUpdated.value = new Date().toLocaleString()
        } else {
          error.value = data.error || 'Failed to load analytics data'
        }
      } catch (err) {
        error.value = 'An unexpected error occurred while loading data'
        console.error('Error loading analytics data:', err)
      } finally {
        loading.value = false
      }
    }

    const generateSleepPatternData = (moodTrend) => {
      if (!moodTrend?.rawData) {
        return {
          labels: [],
          datasets: [{
            label: 'Sleep Hours',
            data: [],
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }]
        }
      }

      return {
        labels: moodTrend.labels,
        datasets: [{
          label: 'Sleep Hours',
          data: moodTrend.rawData.map(d => parseFloat(d.averageSleep)),
          backgroundColor: 'rgba(54, 162, 235, 0.6)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        }]
      }
    }

    const refreshAllCharts = () => {
      loadAnalyticsData()
    }

    onMounted(() => {
      loadAnalyticsData()
    })

    return {
      loading,
      error,
      lastUpdated,
      analyticsSummary,
      moodTrendData,
      stressSourcesData,
      activityDistributionData,
      sleepPatternData,
      insights,
      recommendations,
      refreshAllCharts
    }
  }
}
</script>

<style scoped>
.charts-page {
  padding: 20px;
  background-color: #f8f9fa;
  min-height: 100vh;
}

.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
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

.bg-info {
  background: linear-gradient(135deg, #17a2b8 0%, #6f42c1 100%) !important;
}

.btn-primary {
  background-color: #667eea;
  border-color: #667eea;
}

.btn-primary:hover {
  background-color: #5a6fd8;
  border-color: #5a6fd8;
}

.fa-spin {
  animation: fa-spin 1s infinite linear;
}

@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .charts-page {
    padding: 10px;
  }
  
  .card-body .row > div {
    margin-bottom: 15px;
  }
}
</style>
