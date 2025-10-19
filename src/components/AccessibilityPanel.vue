<template>
  <div class="accessibility-panel">
    <!-- Accessibility Toggle Button -->
    <button 
      class="accessibility-toggle"
      @click="togglePanel"
      :aria-expanded="isOpen"
      aria-label="Open accessibility options"
      title="Accessibility Options"
    >
      <i class="fas fa-universal-access"></i>
    </button>

    <!-- Accessibility Panel -->
    <div v-if="isOpen" class="accessibility-controls" role="dialog" aria-labelledby="accessibility-title" @click.stop>
      <div class="accessibility-header">
        <h3 id="accessibility-title">
          <i class="fas fa-universal-access me-2"></i>
          Accessibility Options
        </h3>
        <button 
          class="btn-close" 
          @click="closePanel"
          aria-label="Close accessibility options"
        >
          <i class="fas fa-times"></i>
        </button>
      </div>

      <div class="accessibility-content">
        <!-- Font Size Control -->
        <div class="control-group">
          <label for="font-size" class="control-label">
            <i class="fas fa-text-height me-2"></i>
            Font Size
          </label>
          <div class="font-size-controls">
            <button 
              v-for="size in fontSizes" 
              :key="size.value"
              :class="['btn', 'btn-sm', size.value === currentFontSize ? 'btn-primary' : 'btn-outline-primary']"
              @click="setFontSize(size.value)"
              :aria-pressed="size.value === currentFontSize"
            >
              {{ size.label }}
            </button>
          </div>
        </div>

        <!-- High Contrast Toggle -->
        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-adjust me-2"></i>
            High Contrast
          </label>
          <div class="toggle-control">
            <button 
              :class="['btn', 'btn-sm', isHighContrast ? 'btn-warning' : 'btn-outline-secondary']"
              @click="toggleHighContrast"
              :aria-pressed="isHighContrast"
            >
              <i :class="isHighContrast ? 'fas fa-eye' : 'fas fa-eye-slash'" class="me-1"></i>
              {{ isHighContrast ? 'On' : 'Off' }}
            </button>
          </div>
        </div>

        <!-- Reduced Motion Toggle -->
        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-stop-circle me-2"></i>
            Reduced Motion
          </label>
          <div class="toggle-control">
            <button 
              :class="['btn', 'btn-sm', isReducedMotion ? 'btn-info' : 'btn-outline-secondary']"
              @click="toggleReducedMotion"
              :aria-pressed="isReducedMotion"
            >
              <i :class="isReducedMotion ? 'fas fa-pause' : 'fas fa-play'" class="me-1"></i>
              {{ isReducedMotion ? 'On' : 'Off' }}
            </button>
          </div>
        </div>

        <!-- Screen Reader Mode Toggle -->
        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-volume-up me-2"></i>
            Screen Reader Mode
          </label>
          <div class="toggle-control">
            <button 
              :class="['btn', 'btn-sm', isScreenReaderMode ? 'btn-success' : 'btn-outline-secondary']"
              @click="toggleScreenReaderMode"
              :aria-pressed="isScreenReaderMode"
            >
              <i :class="isScreenReaderMode ? 'fas fa-volume-up' : 'fas fa-volume-mute'" class="me-1"></i>
              {{ isScreenReaderMode ? 'On' : 'Off' }}
            </button>
          </div>
        </div>

        <!-- Keyboard Navigation Info -->
        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-keyboard me-2"></i>
            Keyboard Navigation
          </label>
          <div class="info-text">
            <small class="text-muted">
              Use Tab to navigate, Enter to activate, Escape to close
            </small>
          </div>
        </div>

        <!-- Accessibility Status -->
        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-info-circle me-2"></i>
            Status
          </label>
          <div class="status-indicators">
            <span 
              v-for="status in statusIndicators" 
              :key="status.key"
              :class="['badge', status.active ? 'bg-success' : 'bg-secondary']"
            >
              <i :class="status.icon" class="me-1"></i>
              {{ status.label }}
            </span>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="control-group">
          <label class="control-label">
            <i class="fas fa-bolt me-2"></i>
            Quick Actions
          </label>
          <div class="quick-actions">
            <button class="btn btn-sm btn-outline-primary" @click="announcePageInfo">
              <i class="fas fa-volume-up me-1"></i>
              Announce Page
            </button>
            <button class="btn btn-sm btn-outline-info" @click="generateReport">
              <i class="fas fa-file-alt me-1"></i>
              Generate Report
            </button>
            <button class="btn btn-sm btn-outline-warning" @click="resetSettings">
              <i class="fas fa-undo me-1"></i>
              Reset All
            </button>
          </div>
        </div>

        <!-- Accessibility Report -->
        <div v-if="report" class="accessibility-report">
          <h6>
            <i class="fas fa-clipboard-list me-2"></i>
            Accessibility Report
          </h6>
          <div v-if="report.issues.length === 0" class="alert alert-success">
            <i class="fas fa-check-circle me-2"></i>
            No accessibility issues found!
          </div>
          <div v-else>
            <div v-for="issue in report.issues" :key="issue" class="alert alert-warning">
              <i class="fas fa-exclamation-triangle me-2"></i>
              {{ issue }}
            </div>
            <div v-if="report.recommendations.length > 0">
              <h6>Recommendations:</h6>
              <ul>
                <li v-for="rec in report.recommendations" :key="rec">{{ rec }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Overlay -->
    <div v-if="isOpen" class="accessibility-overlay" @click="closePanel" @touchstart="closePanel"></div>
  </div>
</template>

<script>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import AccessibilityService from '@/services/accessibilityService'

export default {
  name: 'AccessibilityPanel',
  setup() {
    const isOpen = ref(false)
    const currentFontSize = ref('normal')
    const isHighContrast = ref(false)
    const isReducedMotion = ref(false)
    const isScreenReaderMode = ref(false)
    const report = ref(null)

    const fontSizes = [
      { value: 'small', label: 'Small' },
      { value: 'normal', label: 'Normal' },
      { value: 'large', label: 'Large' },
      { value: 'extra-large', label: 'Extra Large' }
    ]

    const statusIndicators = computed(() => [
      {
        key: 'keyboard',
        label: 'Keyboard',
        icon: 'fas fa-keyboard',
        active: AccessibilityService.isKeyboardNavigation
      },
      {
        key: 'contrast',
        label: 'High Contrast',
        icon: 'fas fa-adjust',
        active: isHighContrast.value
      },
      {
        key: 'motion',
        label: 'Reduced Motion',
        icon: 'fas fa-stop-circle',
        active: isReducedMotion.value
      },
      {
        key: 'screenreader',
        label: 'Screen Reader',
        icon: 'fas fa-volume-up',
        active: isScreenReaderMode.value
      }
    ])

    const togglePanel = (event) => {
      event.preventDefault()
      event.stopPropagation()
      isOpen.value = !isOpen.value
      if (isOpen.value) {
        AccessibilityService.announce('Accessibility options opened')
      }
    }

    const closePanel = (event) => {
      if (event) {
        event.preventDefault()
        event.stopPropagation()
      }
      isOpen.value = false
    }

    const setFontSize = (size, event) => {
      if (event) {
        event.preventDefault()
        event.stopPropagation()
      }
      currentFontSize.value = size
      AccessibilityService.setFontSize(size)
    }

    const toggleHighContrast = (event) => {
      if (event) {
        event.preventDefault()
        event.stopPropagation()
      }
      isHighContrast.value = !isHighContrast.value
      AccessibilityService.toggleHighContrast()
    }

    const toggleReducedMotion = (event) => {
      if (event) {
        event.preventDefault()
        event.stopPropagation()
      }
      isReducedMotion.value = !isReducedMotion.value
      AccessibilityService.toggleReducedMotion()
    }

    const toggleScreenReaderMode = (event) => {
      if (event) {
        event.preventDefault()
        event.stopPropagation()
      }
      isScreenReaderMode.value = !isScreenReaderMode.value
      AccessibilityService.toggleScreenReaderMode()
    }

    const announcePageInfo = () => {
      const pageTitle = document.title
      const headingCount = document.querySelectorAll('h1, h2, h3, h4, h5, h6').length
      const linkCount = document.querySelectorAll('a').length
      
      AccessibilityService.announce(
        `Page: ${pageTitle}. ${headingCount} headings found. ${linkCount} links available.`
      )
    }

    const generateReport = () => {
      report.value = AccessibilityService.generateReport()
      AccessibilityService.announce('Accessibility report generated')
    }

    const resetSettings = () => {
      currentFontSize.value = 'normal'
      isHighContrast.value = false
      isReducedMotion.value = false
      isScreenReaderMode.value = false
      
      AccessibilityService.setFontSize('normal')
      AccessibilityService.disableHighContrast()
      AccessibilityService.disableReducedMotion()
      AccessibilityService.disableScreenReaderMode()
      
      report.value = null
      AccessibilityService.announce('All accessibility settings reset')
    }

    // Handle escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen.value) {
        closePanel()
      }
    }

    onMounted(() => {
      // Initialize accessibility service
      AccessibilityService.init()
      
      // Load saved settings
      const savedSettings = localStorage.getItem('accessibility-settings')
      if (savedSettings) {
        const settings = JSON.parse(savedSettings)
        currentFontSize.value = settings.fontSize || 'normal'
        isHighContrast.value = settings.highContrast || false
        isReducedMotion.value = settings.reducedMotion || false
        isScreenReaderMode.value = settings.screenReaderMode || false
        
        // Apply settings
        AccessibilityService.setFontSize(currentFontSize.value)
        if (isHighContrast.value) AccessibilityService.enableHighContrast()
        if (isReducedMotion.value) AccessibilityService.enableReducedMotion()
        if (isScreenReaderMode.value) AccessibilityService.enableScreenReaderMode()
      }
      
      document.addEventListener('keydown', handleEscape)
    })

    onUnmounted(() => {
      // Save settings
      const settings = {
        fontSize: currentFontSize.value,
        highContrast: isHighContrast.value,
        reducedMotion: isReducedMotion.value,
        screenReaderMode: isScreenReaderMode.value
      }
      localStorage.setItem('accessibility-settings', JSON.stringify(settings))
      
      document.removeEventListener('keydown', handleEscape)
    })

    return {
      isOpen,
      currentFontSize,
      isHighContrast,
      isReducedMotion,
      isScreenReaderMode,
      report,
      fontSizes,
      statusIndicators,
      togglePanel,
      closePanel,
      setFontSize,
      toggleHighContrast,
      toggleReducedMotion,
      toggleScreenReaderMode,
      announcePageInfo,
      generateReport,
      resetSettings
    }
  }
}
</script>

<style scoped>
.accessibility-panel {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
}

.accessibility-toggle {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.accessibility-toggle:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.accessibility-toggle:focus {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}

.accessibility-controls {
  position: absolute;
  top: 60px;
  right: 0;
  width: 350px;
  background: white;
  border-radius: 15px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  border: 1px solid #e9ecef;
  overflow: hidden;
  z-index: 10000;
  pointer-events: auto;
}

.accessibility-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.accessibility-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.btn-close {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.btn-close:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.btn-close:focus {
  outline: 2px solid white;
  outline-offset: 2px;
}

.accessibility-content {
  padding: 20px;
  max-height: 500px;
  overflow-y: auto;
}

.control-group {
  margin-bottom: 20px;
}

.control-label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
  font-size: 0.9rem;
}

.font-size-controls {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.font-size-controls .btn {
  flex: 1;
  min-width: 60px;
  pointer-events: auto;
  cursor: pointer;
}

.toggle-control .btn {
  pointer-events: auto;
  cursor: pointer;
}

.quick-actions .btn {
  pointer-events: auto;
  cursor: pointer;
}

.toggle-control {
  display: flex;
  align-items: center;
}

.info-text {
  font-size: 0.8rem;
  color: #666;
}

.status-indicators {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.status-indicators .badge {
  font-size: 0.7rem;
  padding: 4px 8px;
}

.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quick-actions .btn {
  justify-content: flex-start;
}

.accessibility-report {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e9ecef;
}

.accessibility-report h6 {
  color: #333;
  margin-bottom: 10px;
  font-weight: 600;
}

.accessibility-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.1);
  z-index: 9998;
  pointer-events: auto;
}

/* Responsive design */
@media (max-width: 768px) {
  .accessibility-panel {
    top: 10px;
    right: 10px;
  }
  
  .accessibility-controls {
    width: 300px;
    right: -10px;
  }
  
  .accessibility-toggle {
    width: 45px;
    height: 45px;
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .accessibility-controls {
    width: calc(100vw - 20px);
    right: -10px;
  }
  
  .accessibility-content {
    padding: 15px;
  }
  
  .font-size-controls {
    flex-direction: column;
  }
  
  .font-size-controls .btn {
    width: 100%;
  }
}
</style>
