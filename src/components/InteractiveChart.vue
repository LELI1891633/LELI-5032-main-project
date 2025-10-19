<template>
  <div class="chart-container">
    <div class="chart-header">
      <h5 class="chart-title">{{ title }}</h5>
      <div class="chart-controls">
        <button 
          class="btn btn-sm btn-outline-primary" 
          @click="refreshChart"
          :disabled="loading"
        >
          <i class="fas fa-sync-alt" :class="{ 'fa-spin': loading }"></i>
          Refresh
        </button>
        <button 
          class="btn btn-sm btn-outline-secondary" 
          @click="downloadChart"
        >
          <i class="fas fa-download"></i>
          Download
        </button>
      </div>
    </div>
    
    <div class="chart-wrapper">
      <div v-if="loading" class="chart-loading">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-2">Loading chart data...</p>
      </div>
      
      <div v-else-if="error" class="chart-error">
        <div class="alert alert-warning">
          <i class="fas fa-exclamation-triangle me-2"></i>
          {{ error }}
          <button class="btn btn-sm btn-outline-warning ms-2" @click="refreshChart">
            Try Again
          </button>
        </div>
      </div>
      
      <div v-else class="chart-canvas-container">
        <canvas ref="chartCanvas"></canvas>
      </div>
    </div>
    
    <div v-if="chartData && !loading && !error" class="chart-info">
      <div class="row">
        <div class="col-md-6">
          <small class="text-muted">
            <i class="fas fa-info-circle me-1"></i>
            {{ chartInfo }}
          </small>
        </div>
        <div class="col-md-6 text-end">
          <small class="text-muted">
            Last updated: {{ lastUpdated }}
          </small>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { Chart, registerables } from 'chart.js'

// Register Chart.js components
Chart.register(...registerables)

export default {
  name: 'InteractiveChart',
  props: {
    type: {
      type: String,
      required: true,
      validator: (value) => ['line', 'pie', 'doughnut', 'bar'].includes(value)
    },
    data: {
      type: Object,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    chartInfo: {
      type: String,
      default: ''
    },
    loading: {
      type: Boolean,
      default: false
    },
    error: {
      type: String,
      default: ''
    },
    lastUpdated: {
      type: String,
      default: ''
    }
  },
  setup(props) {
    const chartCanvas = ref(null)
    const chartInstance = ref(null)

    const defaultOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#fff',
          bodyColor: '#fff',
          borderColor: '#fff',
          borderWidth: 1
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }

    const getChartOptions = () => {
      const options = { ...defaultOptions }

      if (props.type === 'line') {
        options.scales = {
          y: {
            beginAtZero: true,
            max: 10,
            ticks: {
              stepSize: 1
            },
            grid: {
              color: 'rgba(0, 0, 0, 0.1)'
            }
          },
          x: {
            grid: {
              color: 'rgba(0, 0, 0, 0.1)'
            }
          }
        }
      }

      if (props.type === 'pie' || props.type === 'doughnut') {
        options.plugins.legend.position = 'right'
        options.plugins.tooltip.callbacks = {
          label: function(context) {
            const label = context.label || ''
            const value = context.parsed
            const total = context.dataset.data.reduce((a, b) => a + b, 0)
            const percentage = ((value / total) * 100).toFixed(1)
            return `${label}: ${value} (${percentage}%)`
          }
        }
      }

      return options
    }

    const createChart = () => {
      if (!chartCanvas.value || !props.data) return

      // Destroy existing chart
      if (chartInstance.value) {
        chartInstance.value.destroy()
      }

      const ctx = chartCanvas.value.getContext('2d')
      chartInstance.value = new Chart(ctx, {
        type: props.type,
        data: props.data,
        options: getChartOptions()
      })
    }

    const refreshChart = () => {
      if (chartInstance.value) {
        chartInstance.value.update()
      }
    }

    const downloadChart = () => {
      if (chartInstance.value) {
        const url = chartInstance.value.toBase64Image()
        const link = document.createElement('a')
        link.download = `${props.title.toLowerCase().replace(/\s+/g, '-')}-chart.png`
        link.href = url
        link.click()
      }
    }

    // Watch for data changes
    watch(() => props.data, () => {
      nextTick(() => {
        createChart()
      })
    }, { deep: true })

    // Watch for type changes
    watch(() => props.type, () => {
      nextTick(() => {
        createChart()
      })
    })

    onMounted(() => {
      nextTick(() => {
        createChart()
      })
    })

    onUnmounted(() => {
      if (chartInstance.value) {
        chartInstance.value.destroy()
      }
    })

    return {
      chartCanvas,
      refreshChart,
      downloadChart
    }
  }
}
</script>

<style scoped>
.chart-container {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid #f8f9fa;
}

.chart-title {
  margin: 0;
  color: #2c3e50;
  font-weight: 600;
}

.chart-controls {
  display: flex;
  gap: 10px;
}

.chart-wrapper {
  position: relative;
  height: 400px;
  margin-bottom: 15px;
}

.chart-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #6c757d;
}

.chart-error {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.chart-canvas-container {
  height: 100%;
  width: 100%;
}

.chart-info {
  padding-top: 10px;
  border-top: 1px solid #e9ecef;
}

.btn-sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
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
  .chart-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .chart-controls {
    width: 100%;
    justify-content: flex-end;
  }
  
  .chart-wrapper {
    height: 300px;
  }
}
</style>
