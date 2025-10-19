<template>
  <div class="admin-dashboard">
    <!-- Admin Navigation -->
    <nav class="admin-navbar">
      <div class="admin-nav-container">
        <div class="admin-brand">
          <i class="fas fa-shield-alt me-2"></i>
          Admin Panel
        </div>
        <div class="admin-nav-links">
          <router-link to="/admin-dashboard" class="admin-nav-link active">
            <i class="fas fa-tachometer-alt me-1"></i>
            Dashboard
          </router-link>
          <router-link to="/admin-users" class="admin-nav-link">
            <i class="fas fa-users me-1"></i>
            Users
          </router-link>
          <router-link to="/admin-sessions" class="admin-nav-link">
            <i class="fas fa-calendar-check me-1"></i>
            Sessions
          </router-link>
          <router-link to="/admin-reports" class="admin-nav-link">
            <i class="fas fa-chart-bar me-1"></i>
            Reports
          </router-link>
          <router-link to="/admin-settings" class="admin-nav-link">
            <i class="fas fa-cog me-1"></i>
            Settings
          </router-link>
        </div>
        <div class="admin-nav-user">
          <span class="admin-user-name">{{ currentUser?.name }}</span>
          <button @click="logout" class="admin-logout-btn">
            <i class="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>
    </nav>

    <div class="container-fluid">
      <!-- Admin Header -->
      <div class="admin-header">
        <h1 class="admin-title">
          <i class="fas fa-shield-alt me-3"></i>
          Admin Dashboard
        </h1>
        <p class="admin-subtitle">System Administration & User Management</p>
      </div>

      <!-- Admin Stats Cards -->
      <div class="row mb-4">
        <div class="col-md-3">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-users"></i>
            </div>
            <div class="stat-content">
              <h3>{{ totalUsers }}</h3>
              <p>Total Users</p>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-user-check"></i>
            </div>
            <div class="stat-content">
              <h3>{{ activeUsers }}</h3>
              <p>Active Users</p>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-calendar-check"></i>
            </div>
            <div class="stat-content">
              <h3>{{ totalSessions }}</h3>
              <p>Total Sessions</p>
            </div>
          </div>
        </div>
        <div class="col-md-3">
          <div class="stat-card">
            <div class="stat-icon">
              <i class="fas fa-star"></i>
            </div>
            <div class="stat-content">
              <h3>{{ averageRating }}</h3>
              <p>Avg Rating</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Admin Actions -->
      <div class="row">
        <div class="col-md-6">
          <div class="admin-card">
            <div class="card-header">
              <h5><i class="fas fa-cog me-2"></i>System Management</h5>
            </div>
            <div class="card-body">
              <div class="admin-actions">
                <button class="btn btn-primary mb-2" @click="viewAllUsers">
                  <i class="fas fa-users me-2"></i>View All Users
                </button>
                <button class="btn btn-success mb-2" @click="viewSessions">
                  <i class="fas fa-calendar me-2"></i>Manage Sessions
                </button>
                <button class="btn btn-info mb-2" @click="viewReports">
                  <i class="fas fa-chart-bar me-2"></i>View Reports
                </button>
                <button class="btn btn-warning mb-2" @click="systemSettings">
                  <i class="fas fa-cog me-2"></i>System Settings
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-6">
          <div class="admin-card">
            <div class="card-header">
              <h5><i class="fas fa-shield-alt me-2"></i>Security & Access</h5>
            </div>
            <div class="card-body">
              <div class="admin-actions">
                <button class="btn btn-danger mb-2" @click="manageRoles">
                  <i class="fas fa-user-shield me-2"></i>Manage User Roles
                </button>
                <button class="btn btn-secondary mb-2" @click="viewLogs">
                  <i class="fas fa-file-alt me-2"></i>View System Logs
                </button>
                <button class="btn btn-dark mb-2" @click="backupData">
                  <i class="fas fa-download me-2"></i>Backup Data
                </button>
                <button class="btn btn-outline-primary mb-2" @click="exportData">
                  <i class="fas fa-file-export me-2"></i>Export Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="row mt-4">
        <div class="col-12">
          <div class="admin-card">
            <div class="card-header">
              <h5><i class="fas fa-history me-2"></i>Recent Activity</h5>
            </div>
            <div class="card-body">
              <div class="activity-list">
                <div v-for="activity in recentActivities" :key="activity.id" class="activity-item">
                  <div class="activity-icon">
                    <i :class="activity.icon"></i>
                  </div>
                  <div class="activity-content">
                    <p class="activity-text">{{ activity.text }}</p>
                    <small class="activity-time">{{ activity.time }}</small>
                  </div>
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
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export default {
  name: 'AdminDashboard',
  setup() {
    const store = useStore()
    const router = useRouter()

    // Get current user
    const currentUser = computed(() => store.getters.currentUser)

    // Mock data - replace with real data from Firebase
    const totalUsers = ref(156)
    const activeUsers = ref(89)
    const totalSessions = ref(234)
    const averageRating = ref(4.7)

    const recentActivities = ref([
      {
        id: 1,
        icon: 'fas fa-user-plus',
        text: 'New user registered: john.doe@example.com',
        time: '2 minutes ago'
      },
      {
        id: 2,
        icon: 'fas fa-calendar-check',
        text: 'Session completed: Anxiety Management',
        time: '15 minutes ago'
      },
      {
        id: 3,
        icon: 'fas fa-star',
        text: 'New rating received: 5 stars',
        time: '1 hour ago'
      },
      {
        id: 4,
        icon: 'fas fa-user-shield',
        text: 'User role updated: counselor@example.com',
        time: '2 hours ago'
      }
    ])

    const logout = () => {
      store.dispatch('logout')
      router.push('/login')
    }

    const viewAllUsers = () => {
      console.log('View all users')
      // Navigate to user management page
    }

    const viewSessions = () => {
      console.log('View sessions')
      // Navigate to session management page
    }

    const viewReports = () => {
      console.log('View reports')
      // Navigate to reports page
    }

    const systemSettings = () => {
      console.log('System settings')
      // Navigate to settings page
    }

    const manageRoles = () => {
      console.log('Manage roles')
      // Navigate to role management page
    }

    const viewLogs = () => {
      console.log('View logs')
      // Navigate to logs page
    }

    const backupData = () => {
      console.log('Backup data')
      // Start backup process
    }

    const exportData = () => {
      console.log('Export data')
      // Start export process
    }

    return {
      currentUser,
      totalUsers,
      activeUsers,
      totalSessions,
      averageRating,
      recentActivities,
      logout,
      viewAllUsers,
      viewSessions,
      viewReports,
      systemSettings,
      manageRoles,
      viewLogs,
      backupData,
      exportData
    }
  }
}
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Admin Navigation */
.admin-navbar {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.admin-nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.admin-brand {
  font-size: 1.5rem;
  font-weight: bold;
  color: #667eea;
  display: flex;
  align-items: center;
}

.admin-nav-links {
  display: flex;
  gap: 2rem;
}

.admin-nav-link {
  color: #555;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  font-weight: 500;
}

.admin-nav-link:hover,
.admin-nav-link.active {
  background: #667eea;
  color: white;
  text-decoration: none;
}

.admin-nav-user {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.admin-user-name {
  color: #555;
  font-weight: 500;
}

.admin-logout-btn {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.admin-logout-btn:hover {
  background: #c82333;
}

/* Main Content */
.admin-dashboard .container-fluid {
  padding: 2rem 0;
}

.admin-header {
  text-align: center;
  margin-bottom: 3rem;
  color: white;
}

.admin-title {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.admin-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
}

.stat-card {
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.stat-icon {
  font-size: 2.5rem;
  color: #667eea;
  margin-right: 1rem;
}

.stat-content h3 {
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0;
}

.stat-content p {
  color: #666;
  margin-bottom: 0;
}

.admin-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 15px 15px 0 0;
  padding: 1rem 1.5rem;
}

.card-header h5 {
  margin-bottom: 0;
  font-weight: bold;
}

.card-body {
  padding: 1.5rem;
}

.admin-actions .btn {
  width: 100%;
  padding: 0.75rem;
  font-weight: 500;
  border-radius: 8px;
}

.activity-list {
  max-height: 300px;
  overflow-y: auto;
}

.activity-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-icon {
  font-size: 1.2rem;
  color: #667eea;
  margin-right: 1rem;
  width: 30px;
}

.activity-content {
  flex-grow: 1;
}

.activity-text {
  margin-bottom: 0.25rem;
  color: #333;
}

.activity-time {
  color: #666;
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .admin-title {
    font-size: 2rem;
  }
  
  .stat-card {
    flex-direction: column;
    text-align: center;
  }
  
  .stat-icon {
    margin-right: 0;
    margin-bottom: 0.5rem;
  }
}
</style>
