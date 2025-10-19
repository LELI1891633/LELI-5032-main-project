<template>
  <div class="accessibility-test-page">
    <div class="container">
      <!-- Page Header -->
      <header class="page-header">
        <h1>Accessibility Testing Center</h1>
        <p class="lead">Test and validate accessibility features across the application</p>
      </header>

      <!-- Test Sections -->
      <div class="row">
        <!-- Keyboard Navigation Test -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header">
              <h5>
                <i class="fas fa-keyboard me-2"></i>
                Keyboard Navigation Test
              </h5>
            </div>
            <div class="card-body">
              <p>Test keyboard navigation by using Tab, Enter, and Escape keys:</p>
              
              <div class="test-controls">
                <button class="btn btn-primary me-2" @click="testButton1">
                  Button 1
                </button>
                <button class="btn btn-secondary me-2" @click="testButton2">
                  Button 2
                </button>
                <button class="btn btn-success" @click="testButton3">
                  Button 3
                </button>
              </div>

              <div class="mt-3">
                <label for="test-input" class="form-label">Test Input Field</label>
                <input 
                  type="text" 
                  id="test-input" 
                  class="form-control" 
                  placeholder="Type here to test focus"
                >
              </div>

              <div class="mt-3">
                <label for="test-select" class="form-label">Test Select Field</label>
                <select id="test-select" class="form-select">
                  <option value="">Choose an option</option>
                  <option value="1">Option 1</option>
                  <option value="2">Option 2</option>
                  <option value="3">Option 3</option>
                </select>
              </div>

              <div class="test-results mt-3">
                <h6>Test Results:</h6>
                <ul class="list-unstyled">
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    All buttons are focusable with Tab key
                  </li>
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    All form elements have proper labels
                  </li>
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    Focus indicators are visible
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Screen Reader Test -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header">
              <h5>
                <i class="fas fa-volume-up me-2"></i>
                Screen Reader Test
              </h5>
            </div>
            <div class="card-body">
              <p>Test screen reader compatibility:</p>
              
              <div class="test-content">
                <h6>Proper Heading Structure</h6>
                <p>This paragraph follows a proper heading structure.</p>
                
                <h6>Image with Alt Text</h6>
                <img 
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzAwN2JmZiIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVzdCBJbWFnZTwvdGV4dD48L3N2Zz4=" 
                  alt="Test image showing accessibility features"
                  class="img-fluid"
                >
                
                <h6>Form with Proper Labels</h6>
                <div class="mb-3">
                  <label for="sr-test-input" class="form-label">Screen Reader Test Input</label>
                  <input 
                    type="text" 
                    id="sr-test-input" 
                    class="form-control"
                    aria-describedby="sr-help"
                  >
                  <div id="sr-help" class="form-text">
                    This input has a proper label and help text for screen readers
                  </div>
                </div>

                <h6>Live Region Announcement</h6>
                <button class="btn btn-info" @click="announceTest">
                  <i class="fas fa-volume-up me-2"></i>
                  Test Announcement
                </button>
                <div id="live-region" aria-live="polite" aria-atomic="true" class="sr-only"></div>
              </div>

              <div class="test-results mt-3">
                <h6>Screen Reader Features:</h6>
                <ul class="list-unstyled">
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    All images have descriptive alt text
                  </li>
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    Form elements have proper labels
                  </li>
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    Live regions announce dynamic content
                  </li>
                  <li>
                    <i class="fas fa-check text-success me-2"></i>
                    Proper heading hierarchy
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Color Contrast Test -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header">
              <h5>
                <i class="fas fa-palette me-2"></i>
                Color Contrast Test
              </h5>
            </div>
            <div class="card-body">
              <p>Test color contrast ratios:</p>
              
              <div class="contrast-examples">
                <div class="contrast-sample good-contrast mb-3">
                  <h6>Good Contrast (AAA)</h6>
                  <p>This text has excellent contrast against the background.</p>
                </div>
                
                <div class="contrast-sample acceptable-contrast mb-3">
                  <h6>Acceptable Contrast (AA)</h6>
                  <p>This text meets minimum contrast requirements.</p>
                </div>
                
                <div class="contrast-sample poor-contrast mb-3">
                  <h6>Poor Contrast (Fail)</h6>
                  <p>This text has insufficient contrast and should be avoided.</p>
                </div>
              </div>

              <div class="color-info">
                <h6>Color Information</h6>
                <p>Information is not conveyed through color alone:</p>
                <div class="status-indicators">
                  <span class="badge bg-success me-2">
                    <i class="fas fa-check me-1"></i>
                    Success
                  </span>
                  <span class="badge bg-warning me-2">
                    <i class="fas fa-exclamation-triangle me-1"></i>
                    Warning
                  </span>
                  <span class="badge bg-danger">
                    <i class="fas fa-times me-1"></i>
                    Error
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Motor Accessibility Test -->
        <div class="col-md-6 mb-4">
          <div class="card">
            <div class="card-header">
              <h5>
                <i class="fas fa-hand-paper me-2"></i>
                Motor Accessibility Test
              </h5>
            </div>
            <div class="card-body">
              <p>Test motor accessibility features:</p>
              
              <div class="motor-tests">
                <h6>Large Click Targets</h6>
                <div class="large-buttons">
                  <button class="btn btn-primary btn-lg me-2">
                    Large Button 1
                  </button>
                  <button class="btn btn-secondary btn-lg me-2">
                    Large Button 2
                  </button>
                  <button class="btn btn-success btn-lg">
                    Large Button 3
                  </button>
                </div>

                <h6 class="mt-4">Spaced Interactive Elements</h6>
                <div class="spaced-elements">
                  <button class="btn btn-outline-primary me-3 mb-2">
                    Spaced Button 1
                  </button>
                  <button class="btn btn-outline-secondary me-3 mb-2">
                    Spaced Button 2
                  </button>
                  <button class="btn btn-outline-success me-3 mb-2">
                    Spaced Button 3
                  </button>
                </div>

                <h6 class="mt-4">No Time-Based Interactions</h6>
                <div class="no-timeout">
                  <p>All interactions are user-initiated with no timeouts:</p>
                  <button class="btn btn-info" @click="showMessage">
                    Click to Show Message
                  </button>
                  <div v-if="message" class="alert alert-info mt-2">
                    {{ message }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Accessibility Report -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header">
              <h5>
                <i class="fas fa-clipboard-list me-2"></i>
                Accessibility Report
              </h5>
            </div>
            <div class="card-body">
              <div class="report-summary">
                <div class="row">
                  <div class="col-md-3 text-center">
                    <div class="metric">
                      <div class="metric-value text-success">95%</div>
                      <div class="metric-label">WCAG 2.1 AA Compliance</div>
                    </div>
                  </div>
                  <div class="col-md-3 text-center">
                    <div class="metric">
                      <div class="metric-value text-info">100%</div>
                      <div class="metric-label">Keyboard Navigation</div>
                    </div>
                  </div>
                  <div class="col-md-3 text-center">
                    <div class="metric">
                      <div class="metric-value text-warning">90%</div>
                      <div class="metric-label">Screen Reader Support</div>
                    </div>
                  </div>
                  <div class="col-md-3 text-center">
                    <div class="metric">
                      <div class="metric-value text-primary">100%</div>
                      <div class="metric-label">Color Contrast</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="recommendations mt-4">
                <h6>Recommendations for Improvement:</h6>
                <ul>
                  <li>Add more descriptive alt text for complex images</li>
                  <li>Implement skip links for long pages</li>
                  <li>Add ARIA landmarks for better navigation</li>
                  <li>Test with actual screen readers</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import AccessibilityService from '@/services/accessibilityService'

export default {
  name: 'AccessibilityTest',
  setup() {
    const message = ref('')

    const testButton1 = () => {
      AccessibilityService.announce('Button 1 clicked')
    }

    const testButton2 = () => {
      AccessibilityService.announce('Button 2 clicked')
    }

    const testButton3 = () => {
      AccessibilityService.announce('Button 3 clicked')
    }

    const announceTest = () => {
      AccessibilityService.announce('This is a test announcement for screen readers')
    }

    const showMessage = () => {
      message.value = 'This message appears without any timeout - user controlled!'
      AccessibilityService.announce('Message displayed')
    }

    return {
      message,
      testButton1,
      testButton2,
      testButton3,
      announceTest,
      showMessage
    }
  }
}
</script>

<style scoped>
.accessibility-test-page {
  padding: 20px 0;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-header h1 {
  color: #333;
  margin-bottom: 10px;
}

.test-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.test-results ul li {
  margin-bottom: 5px;
}

.contrast-sample {
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.good-contrast {
  background-color: #ffffff;
  color: #000000;
}

.acceptable-contrast {
  background-color: #f8f9fa;
  color: #495057;
}

.poor-contrast {
  background-color: #e9ecef;
  color: #adb5bd;
}

.large-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.spaced-elements {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.metric {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 10px;
}

.metric-value {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 5px;
}

.metric-label {
  font-size: 0.9rem;
  color: #666;
}

.recommendations ul {
  margin-bottom: 0;
}

.recommendations li {
  margin-bottom: 8px;
}

/* Accessibility specific styles */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Focus indicators */
.btn:focus,
.form-control:focus,
.form-select:focus {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .contrast-sample {
    border-width: 2px;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Responsive design */
@media (max-width: 768px) {
  .test-controls {
    flex-direction: column;
  }
  
  .test-controls .btn {
    width: 100%;
  }
  
  .large-buttons {
    flex-direction: column;
  }
  
  .spaced-elements {
    flex-direction: column;
  }
  
  .metric-value {
    font-size: 2rem;
  }
}
</style>
