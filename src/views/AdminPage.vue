<template>
  <div class="admin-page">
    <div class="container-fluid">
      <!-- Page Header -->
      <div class="page-header">
        <div class="row align-items-center">
          <div class="col-md-8">
            <h1 class="page-title">
              <i class="fas fa-user-shield me-3"></i>
              Admin Dashboard
            </h1>
            <p class="page-subtitle">
              Manage users, send bulk emails, and monitor system activities. 
              Access comprehensive administrative tools for the Youth Mental Health Platform.
            </p>
          </div>
          <div class="col-md-4 text-end">
            <div class="admin-stats">
              <div class="stat-item">
                <div class="stat-number">{{ userStatistics.total }}</div>
                <div class="stat-label">Total Users</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">{{ userStatistics.active }}</div>
                <div class="stat-label">Active Users</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">{{ emailStatistics.total }}</div>
                <div class="stat-label">Emails Sent</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div class="admin-navigation">
        <ul class="nav nav-tabs" role="tablist">
          <li class="nav-item" role="presentation">
            <button 
              class="nav-link" 
              :class="{ active: activeTab === 'bulk-email' }"
              @click="setActiveTab('bulk-email')"
              type="button"
            >
              <i class="fas fa-envelope-open-text me-2"></i>
              Bulk Email
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button 
              class="nav-link" 
              :class="{ active: activeTab === 'email-history' }"
              @click="setActiveTab('email-history')"
              type="button"
            >
              <i class="fas fa-history me-2"></i>
              Email History
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button 
              class="nav-link" 
              :class="{ active: activeTab === 'user-management' }"
              @click="setActiveTab('user-management')"
              type="button"
            >
              <i class="fas fa-users me-2"></i>
              User Management
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button 
              class="nav-link" 
              :class="{ active: activeTab === 'system-settings' }"
              @click="setActiveTab('system-settings')"
              type="button"
            >
              <i class="fas fa-cogs me-2"></i>
              System Settings
            </button>
          </li>
        </ul>
      </div>

      <!-- Tab Content -->
      <div class="tab-content">
        <!-- Bulk Email Tab -->
        <div v-if="activeTab === 'bulk-email'" class="tab-pane active">
          <div class="row">
            <div class="col-12">
              <BulkEmailComponent 
                @email-sent="onEmailSent"
                @email-scheduled="onEmailScheduled"
                @form-reset="onFormReset"
              />
            </div>
          </div>
        </div>

        <!-- Email History Tab -->
        <div v-if="activeTab === 'email-history'" class="tab-pane active">
          <div class="row">
            <div class="col-12">
              <EmailHistoryComponent 
                @email-resend="onEmailResend"
                @email-delete="onEmailDelete"
              />
            </div>
          </div>
        </div>

        <!-- User Management Tab -->
        <div v-if="activeTab === 'user-management'" class="tab-pane active">
          <div class="row">
            <div class="col-12">
              <UserManagementComponent 
                @user-updated="onUserUpdated"
                @user-deleted="onUserDeleted"
              />
            </div>
          </div>
        </div>

        <!-- System Settings Tab -->
        <div v-if="activeTab === 'system-settings'" class="tab-pane active">
          <div class="row">
            <div class="col-md-6">
              <div class="card">
                <div class="card-header">
                  <h5 class="mb-0">
                    <i class="fas fa-bell me-2"></i>
                    Email Settings
                  </h5>
                </div>
                <div class="card-body">
                  <div class="mb-3">
                    <label class="form-label">Default Email Template</label>
                    <select class="form-select" v-model="systemSettings.defaultTemplate">
                      <option value="">Select default template</option>
                      <option v-for="template in emailTemplates" :key="template.id" :value="template.id">
                        {{ template.name }}
                      </option>
                    </select>
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Daily Email Limit</label>
                    <input 
                      type="number" 
                      class="form-control" 
                      v-model="systemSettings.dailyEmailLimit"
                      min="1"
                      max="1000"
                    />
                  </div>
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      id="emailNotifications"
                      v-model="systemSettings.emailNotifications"
                    />
                    <label class="form-check-label" for="emailNotifications">
                      Enable email notifications for admins
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="card">
                <div class="card-header">
                  <h5 class="mb-0">
                    <i class="fas fa-shield-alt me-2"></i>
                    Security Settings
                  </h5>
                </div>
                <div class="card-body">
                  <div class="mb-3">
                    <label class="form-label">Session Timeout (minutes)</label>
                    <input 
                      type="number" 
                      class="form-control" 
                      v-model="systemSettings.sessionTimeout"
                      min="5"
                      max="480"
                    />
                  </div>
                  <div class="mb-3">
                    <label class="form-label">Password Policy</label>
                    <select class="form-select" v-model="systemSettings.passwordPolicy">
                      <option value="basic">Basic (8+ characters)</option>
                      <option value="medium">Medium (8+ chars, mixed case)</option>
                      <option value="strong">Strong (8+ chars, mixed case, numbers, symbols)</option>
                    </select>
                  </div>
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      id="twoFactorAuth"
                      v-model="systemSettings.twoFactorAuth"
                    />
                    <label class="form-check-label" for="twoFactorAuth">
                      Require two-factor authentication
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="row mt-4">
            <div class="col-12">
              <div class="card">
                <div class="card-header">
                  <h5 class="mb-0">
                    <i class="fas fa-database me-2"></i>
                    System Information
                  </h5>
                </div>
                <div class="card-body">
                  <div class="row">
                    <div class="col-md-3">
                      <div class="info-item">
                        <div class="info-label">System Version</div>
                        <div class="info-value">v2.1.0</div>
                      </div>
                    </div>
                    <div class="col-md-3">
                      <div class="info-item">
                        <div class="info-label">Last Backup</div>
                        <div class="info-value">{{ systemInfo.lastBackup }}</div>
                      </div>
                    </div>
                    <div class="col-md-3">
                      <div class="info-item">
                        <div class="info-label">Database Size</div>
                        <div class="info-value">{{ systemInfo.databaseSize }}</div>
                      </div>
                    </div>
                    <div class="col-md-3">
                      <div class="info-item">
                        <div class="info-label">Uptime</div>
                        <div class="info-value">{{ systemInfo.uptime }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions Sidebar -->
      <div class="quick-actions-sidebar">
        <div class="card">
          <div class="card-header">
            <h6 class="mb-0">
              <i class="fas fa-bolt me-2"></i>
              Quick Actions
            </h6>
          </div>
          <div class="card-body">
            <div class="quick-action-list">
              <button class="btn btn-primary btn-sm w-100 mb-2" @click="sendWelcomeEmails">
                <i class="fas fa-envelope me-2"></i>
                Send Welcome Emails
              </button>
              <button class="btn btn-success btn-sm w-100 mb-2" @click="exportUserData">
                <i class="fas fa-download me-2"></i>
                Export User Data
              </button>
              <button class="btn btn-info btn-sm w-100 mb-2" @click="generateReport">
                <i class="fas fa-chart-bar me-2"></i>
                Generate Report
              </button>
              <button class="btn btn-warning btn-sm w-100 mb-2" @click="systemMaintenance">
                <i class="fas fa-tools me-2"></i>
                System Maintenance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import BulkEmailComponent from '@/components/BulkEmailComponent.vue'
import EmailHistoryComponent from '@/components/EmailHistoryComponent.vue'
import UserManagementComponent from '@/components/UserManagementComponent.vue'
import UserManagementService from '@/services/userManagementService'

export default {
  name: 'AdminPage',
  components: {
    BulkEmailComponent,
    EmailHistoryComponent,
    UserManagementComponent
  },
  setup() {
    const activeTab = ref('bulk-email')
    const userStatistics = ref({})
    const emailStatistics = ref({})
    const emailTemplates = ref([])
    const systemSettings = ref({
      defaultTemplate: '',
      dailyEmailLimit: 100,
      emailNotifications: true,
      sessionTimeout: 30,
      passwordPolicy: 'medium',
      twoFactorAuth: false
    })
    const systemInfo = ref({
      lastBackup: '2024-12-15 02:00:00',
      databaseSize: '2.3 GB',
      uptime: '15 days, 8 hours'
    })

    const loadData = () => {
      userStatistics.value = UserManagementService.getUserStatistics()
      emailTemplates.value = UserManagementService.getAllEmailTemplates()
      
      // Mock email statistics
      emailStatistics.value = {
        total: 45,
        success: 42,
        pending: 2,
        failed: 1
      }
    }

    const setActiveTab = (tab) => {
      activeTab.value = tab
    }

    const onEmailSent = (emailData) => {
      console.log('Email sent:', emailData)
      // Update statistics
      emailStatistics.value.total++
      emailStatistics.value.success++
    }

    const onEmailScheduled = (emailData) => {
      console.log('Email scheduled:', emailData)
      // Handle scheduled email
    }

    const onFormReset = () => {
      console.log('Form reset')
    }

    const onEmailResend = (email) => {
      console.log('Resending email:', email)
      // Implement resend logic
    }

    const onEmailDelete = (email) => {
      console.log('Deleting email:', email)
      // Implement delete logic
    }

    const onUserUpdated = (user) => {
      console.log('User updated:', user)
      // Refresh user statistics
      userStatistics.value = UserManagementService.getUserStatistics()
    }

    const onUserDeleted = (user) => {
      console.log('User deleted:', user)
      // Refresh user statistics
      userStatistics.value = UserManagementService.getUserStatistics()
    }

    const sendWelcomeEmails = () => {
      console.log('Sending welcome emails to new users')
      // Implement welcome email logic
    }

    const exportUserData = () => {
      console.log('Exporting user data')
      // Implement export logic
    }

    const generateReport = () => {
      console.log('Generating system report')
      // Implement report generation
    }

    const systemMaintenance = () => {
      console.log('Running system maintenance')
      // Implement maintenance logic
    }

    onMounted(() => {
      loadData()
    })

    return {
      activeTab,
      userStatistics,
      emailStatistics,
      emailTemplates,
      systemSettings,
      systemInfo,
      setActiveTab,
      onEmailSent,
      onEmailScheduled,
      onFormReset,
      onEmailResend,
      onEmailDelete,
      onUserUpdated,
      onUserDeleted,
      sendWelcomeEmails,
      exportUserData,
      generateReport,
      systemMaintenance
    }
  }
}
</script>

<style scoped>
.admin-page {
  min-height: 100vh;
  background-color: #f8f9fa;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 0;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 0;
}

.admin-stats {
  display: flex;
  gap: 20px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

.stat-item {
  background: rgba(255, 255, 255, 0.2);
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  min-width: 80px;
}

.stat-number {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 0.8rem;
  opacity: 0.9;
}

.admin-navigation {
  background: white;
  padding: 0;
  border-bottom: 1px solid #dee2e6;
}

.nav-tabs {
  border-bottom: none;
  margin: 0;
}

.nav-tabs .nav-link {
  border: none;
  border-radius: 0;
  padding: 15px 20px;
  color: #666;
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-tabs .nav-link:hover {
  color: #667eea;
  background-color: #f8f9fa;
}

.nav-tabs .nav-link.active {
  color: #667eea;
  background-color: white;
  border-bottom: 3px solid #667eea;
}

.tab-content {
  background: white;
  margin: 20px 0;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  padding: 30px;
}

.quick-actions-sidebar {
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 200px;
  z-index: 1000;
}

.quick-action-list .btn {
  border-radius: 20px;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.quick-action-list .btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.info-item {
  text-align: center;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.info-label {
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 5px;
}

.info-value {
  font-size: 1.1rem;
  font-weight: 600;
  color: #333;
}

/* Responsive design */
@media (max-width: 1200px) {
  .quick-actions-sidebar {
    display: none;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .admin-stats {
    justify-content: center;
    margin-top: 20px;
  }
  
  .stat-item {
    padding: 12px;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .nav-tabs .nav-link {
    padding: 12px 15px;
    font-size: 0.9rem;
  }
  
  .tab-content {
    padding: 20px;
  }
}

@media (max-width: 576px) {
  .page-header {
    padding: 30px 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .admin-stats {
    flex-direction: column;
    gap: 10px;
  }
  
  .nav-tabs {
    flex-wrap: wrap;
  }
  
  .nav-tabs .nav-link {
    flex: 1;
    min-width: 120px;
  }
  
  .tab-content {
    padding: 15px;
  }
}
</style>
