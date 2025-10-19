<template>
  <div id="app">
    <!-- Skip Links -->
    <div class="skip-links">
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <a href="#navigation" class="skip-link">Skip to navigation</a>
      <a href="#footer" class="skip-link">Skip to footer</a>
    </div>

    <!-- Navigation -->
    <nav v-if="!isAdminPage" class="navbar navbar-expand-lg navbar-light bg-white" id="navigation">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          <span class="brand-icon">🧠</span>
          Youth Mental Health
        </router-link>
        <button 
          v-if="!isAuthPage"
          class="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <!-- Only show navigation links on non-auth pages -->
          <ul v-if="!isAuthPage" class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/community">Community</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/data-tables">Data Tables</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/mental-health">Mental Health Tracking</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/dashboard-stats">Cloud Functions Stats</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/cloud-functions-test">🧪 Test Functions</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/export">📊 Export Data</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/map">🗺️ Resources Map</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/accessibility-test">♿ Accessibility Test</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated">
              <router-link class="nav-link" to="/appointments">📅 Book Appointment</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated && isCounselor">
              <router-link class="nav-link" to="/admin">Counselor Panel</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated && currentUser?.role === 'admin'">
              <router-link class="nav-link" to="/admin-dashboard">🛡️ Admin Dashboard</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated && (isCounselor || currentUser?.role === 'admin')">
              <router-link class="nav-link" to="/api-access">🔌 API Access</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated && (isCounselor || currentUser?.role === 'admin')">
              <router-link class="nav-link" to="/charts">📊 Interactive Charts</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated && (isCounselor || currentUser?.role === 'admin')">
              <router-link class="nav-link" to="/firebase-test">🔥 Firebase Test</router-link>
            </li>
            <li class="nav-item" v-if="isAuthenticated && currentUser?.role === 'admin'">
              <router-link class="nav-link" to="/email-compose">📧 Compose Email</router-link>
            </li>
          </ul>
          <ul v-if="!isAuthPage" class="navbar-nav">
            <li class="nav-item" v-if="!isAuthenticated">
              <router-link class="nav-link" to="/login">Login</router-link>
            </li>
            <li class="nav-item" v-if="!isAuthenticated">
              <router-link class="nav-link" to="/register">Register</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main id="main-content" class="container mt-4" role="main">
      <router-view />
    </main>

    <!-- Footer -->
    <footer v-if="!isAdminPage" id="footer" class="bg-dark text-light py-4 mt-5">
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            <h5>Youth Mental Health App</h5>
            <p class="mb-0">Supporting young people's mental health and wellbeing.</p>
          </div>
          <div class="col-md-6 text-end">
            <h6>Accessibility</h6>
            <p class="mb-0">
              This website is designed to be accessible to all users. 
              <a href="#" class="text-light" @click="showAccessibilityInfo">Learn more about accessibility features</a>.
            </p>
          </div>
        </div>
        <hr class="my-3">
        <div class="row">
          <div class="col-12 text-center">
            <p class="mb-0">
              &copy; 2024 Youth Mental Health App. All rights reserved. |
              <a href="#" class="text-light" @click="showAccessibilityStatement">Accessibility Statement</a>
            </p>
          </div>
        </div>
      </div>
    </footer>

    <!-- Accessibility Panel -->
    <AccessibilityPanel />

    <!-- Accessibility Info Modal -->
    <div v-if="showAccessibilityModal" class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-universal-access me-2"></i>
              Accessibility Features
            </h5>
            <button type="button" class="btn-close" @click="closeAccessibilityModal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Keyboard Navigation</h6>
                <ul>
                  <li>Use Tab to navigate between elements</li>
                  <li>Use Enter to activate buttons and links</li>
                  <li>Use Escape to close modals and menus</li>
                  <li>Use arrow keys to navigate within components</li>
                </ul>
                
                <h6>Screen Reader Support</h6>
                <ul>
                  <li>All images have descriptive alt text</li>
                  <li>Form elements have proper labels</li>
                  <li>Headings provide clear page structure</li>
                  <li>Live regions announce dynamic content</li>
                </ul>
              </div>
              <div class="col-md-6">
                <h6>Visual Accessibility</h6>
                <ul>
                  <li>High contrast mode available</li>
                  <li>Adjustable font sizes</li>
                  <li>Focus indicators clearly visible</li>
                  <li>Color is not the only way to convey information</li>
                </ul>
                
                <h6>Motor Accessibility</h6>
                <ul>
                  <li>Large click targets (minimum 44px)</li>
                  <li>Reduced motion options</li>
                  <li>Keyboard alternatives for all functions</li>
                  <li>No time-based interactions</li>
                </ul>
              </div>
            </div>
            
            <div class="alert alert-info mt-3">
              <h6>Need Help?</h6>
              <p class="mb-0">
                If you encounter any accessibility issues, please contact us at 
                <a href="mailto:accessibility@mentalhealth.app">accessibility@mentalhealth.app</a>
              </p>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeAccessibilityModal">Close</button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="showAccessibilityModal" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useAuth } from './composables/useAuth'
import { useRoute } from 'vue-router'
import AccessibilityPanel from './components/AccessibilityPanel.vue'

export default {
  name: 'App',
  components: {
    AccessibilityPanel
  },
  setup() {
    const route = useRoute()
    const { 
      isAuthenticated, 
      isCounselor, 
      showForRole,
      showForRoles 
    } = useAuth()

    // Check if current page is authentication page (login/register)
    const isAuthPage = computed(() => {
      return route.path === '/login' || route.path === '/register' || route.path === '/reset-password'
    })

    // Check if current page is admin page
    const isAdminPage = computed(() => {
      return route.path.startsWith('/admin-dashboard') || route.path.startsWith('/admin-')
    })

    const showAccessibilityModal = ref(false)

    const showAccessibilityInfo = () => {
      showAccessibilityModal.value = true
    }

    const showAccessibilityStatement = () => {
      showAccessibilityModal.value = true
    }

    const closeAccessibilityModal = () => {
      showAccessibilityModal.value = false
    }

    return {
      isAuthenticated,
      isCounselor,
      showForRole,
      showForRoles,
      isAuthPage,
      isAdminPage,
      showAccessibilityModal,
      showAccessibilityInfo,
      showAccessibilityStatement,
      closeAccessibilityModal
    }
  }
}
</script>

<style>
#app {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.navbar-brand {
  font-weight: 600;
  font-size: 1.25rem;
  color: #667eea !important;
}

.brand-icon {
  margin-right: 0.5rem;
  font-size: 1.5rem;
  color: #667eea;
}

.navbar-nav .nav-link {
  font-weight: 500;
  transition: all 0.3s ease;
  color: #6c757d !important;
}

.navbar-nav .nav-link:hover {
  transform: translateY(-1px);
  color: #667eea !important;
}

.navbar-toggler {
  border: none;
}

.navbar-toggler:focus {
  box-shadow: none;
}

.navbar {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
</style>
