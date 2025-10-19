<template>
  <div class="email-history-component">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">
          <i class="fas fa-history me-2"></i>
          Email History
        </h5>
        <div class="header-actions">
          <button class="btn btn-outline-primary btn-sm" @click="refreshHistory">
            <i class="fas fa-sync-alt me-1"></i>
            Refresh
          </button>
          <button class="btn btn-outline-success btn-sm" @click="exportHistory">
            <i class="fas fa-download me-1"></i>
            Export
          </button>
        </div>
      </div>
      <div class="card-body">
        <!-- Filters -->
        <div class="filters-section mb-4">
          <div class="row">
            <div class="col-md-3">
              <label for="statusFilter" class="form-label">Filter by Status</label>
              <select id="statusFilter" class="form-select form-select-sm" v-model="statusFilter" @change="filterHistory">
                <option value="">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="scheduled">Scheduled</option>
              </select>
            </div>
            <div class="col-md-3">
              <label for="templateFilter" class="form-label">Filter by Template</label>
              <select id="templateFilter" class="form-select form-select-sm" v-model="templateFilter" @change="filterHistory">
                <option value="">All Templates</option>
                <option v-for="template in emailTemplates" :key="template.id" :value="template.name">
                  {{ template.name }}
                </option>
              </select>
            </div>
            <div class="col-md-3">
              <label for="dateFilter" class="form-label">Filter by Date</label>
              <input
                type="date"
                id="dateFilter"
                class="form-control form-control-sm"
                v-model="dateFilter"
                @change="filterHistory"
              />
            </div>
            <div class="col-md-3">
              <label for="searchFilter" class="form-label">Search</label>
              <input
                type="text"
                id="searchFilter"
                class="form-control form-control-sm"
                v-model="searchFilter"
                @input="filterHistory"
                placeholder="Search emails..."
              />
            </div>
          </div>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-cards mb-4">
          <div class="row">
            <div class="col-md-3">
              <div class="stat-card">
                <div class="stat-icon">
                  <i class="fas fa-envelope text-primary"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ statistics.total }}</div>
                  <div class="stat-label">Total Emails</div>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="stat-card success">
                <div class="stat-icon">
                  <i class="fas fa-check-circle text-success"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ statistics.success }}</div>
                  <div class="stat-label">Successful</div>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="stat-card warning">
                <div class="stat-icon">
                  <i class="fas fa-clock text-warning"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ statistics.pending }}</div>
                  <div class="stat-label">Pending</div>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="stat-card danger">
                <div class="stat-icon">
                  <i class="fas fa-exclamation-triangle text-danger"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ statistics.failed }}</div>
                  <div class="stat-label">Failed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Email History Table -->
        <div class="table-responsive">
          <table class="table table-hover">
            <thead class="table-dark">
              <tr>
                <th>Subject</th>
                <th>Recipients</th>
                <th>Template</th>
                <th>Group</th>
                <th>Sent Date</th>
                <th>Status</th>
                <th>Success Rate</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="email in filteredHistory" :key="email.id" class="email-row">
                <td>
                  <div class="email-subject">
                    <strong>{{ email.subject }}</strong>
                    <div class="email-preview" v-if="email.preview">
                      {{ email.preview }}
                    </div>
                  </div>
                </td>
                <td>
                  <span class="badge bg-info">{{ email.recipients }}</span>
                </td>
                <td>
                  <span class="template-name">{{ email.template }}</span>
                </td>
                <td>
                  <span class="group-name">{{ email.group }}</span>
                </td>
                <td>
                  <div class="date-info">
                    <div>{{ formatDate(email.sentDate) }}</div>
                    <small class="text-muted">{{ formatTime(email.sentDate) }}</small>
                  </div>
                </td>
                <td>
                  <span :class="getStatusClass(email.status)">
                    {{ email.status.charAt(0).toUpperCase() + email.status.slice(1) }}
                  </span>
                </td>
                <td>
                  <div class="success-rate">
                    <div class="progress" style="height: 20px;">
                      <div 
                        class="progress-bar" 
                        :class="getSuccessRateClass(email.successCount, email.recipients)"
                        :style="{ width: getSuccessRate(email.successCount, email.recipients) + '%' }"
                      >
                        {{ getSuccessRate(email.successCount, email.recipients) }}%
                      </div>
                    </div>
                    <small class="text-muted">
                      {{ email.successCount }}/{{ email.recipients }}
                    </small>
                  </div>
                </td>
                <td>
                  <div class="action-buttons">
                    <button 
                      class="btn btn-sm btn-outline-primary" 
                      @click="viewEmailDetails(email)"
                      title="View Details"
                    >
                      <i class="fas fa-eye"></i>
                    </button>
                    <button 
                      class="btn btn-sm btn-outline-success" 
                      @click="resendEmail(email)"
                      title="Resend"
                      v-if="email.status === 'failed'"
                    >
                      <i class="fas fa-redo"></i>
                    </button>
                    <button 
                      class="btn btn-sm btn-outline-danger" 
                      @click="deleteEmail(email)"
                      title="Delete"
                    >
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="pagination-section">
          <nav aria-label="Email history pagination">
            <ul class="pagination justify-content-center">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button class="page-link" @click="goToPage(currentPage - 1)" :disabled="currentPage === 1">
                  Previous
                </button>
              </li>
              <li 
                v-for="page in visiblePages" 
                :key="page" 
                class="page-item" 
                :class="{ active: page === currentPage }"
              >
                <button class="page-link" @click="goToPage(page)">
                  {{ page }}
                </button>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <button class="page-link" @click="goToPage(currentPage + 1)" :disabled="currentPage === totalPages">
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <!-- No Results -->
        <div v-if="filteredHistory.length === 0" class="no-results">
          <div class="text-center py-5">
            <i class="fas fa-inbox fa-3x text-muted mb-3"></i>
            <h5 class="text-muted">No emails found</h5>
            <p class="text-muted">Try adjusting your filters or search criteria</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Email Details Modal -->
    <div v-if="selectedEmail" class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-envelope-open-text me-2"></i>
              Email Details
            </h5>
            <button type="button" class="btn-close" @click="closeEmailDetails" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Email Information</h6>
                <p><strong>Subject:</strong> {{ selectedEmail.subject }}</p>
                <p><strong>Template:</strong> {{ selectedEmail.template }}</p>
                <p><strong>Group:</strong> {{ selectedEmail.group }}</p>
                <p><strong>Recipients:</strong> {{ selectedEmail.recipients }}</p>
                <p><strong>Sent Date:</strong> {{ formatDateTime(selectedEmail.sentDate) }}</p>
                <p><strong>Status:</strong> 
                  <span :class="getStatusClass(selectedEmail.status)">
                    {{ selectedEmail.status.charAt(0).toUpperCase() + selectedEmail.status.slice(1) }}
                  </span>
                </p>
              </div>
              <div class="col-md-6">
                <h6>Delivery Statistics</h6>
                <p><strong>Successful:</strong> {{ selectedEmail.successCount }}</p>
                <p><strong>Failed:</strong> {{ selectedEmail.failureCount }}</p>
                <p><strong>Success Rate:</strong> {{ getSuccessRate(selectedEmail.successCount, selectedEmail.recipients) }}%</p>
                
                <div class="mt-3">
                  <h6>Progress</h6>
                  <div class="progress">
                    <div 
                      class="progress-bar" 
                      :class="getSuccessRateClass(selectedEmail.successCount, selectedEmail.recipients)"
                      :style="{ width: getSuccessRate(selectedEmail.successCount, selectedEmail.recipients) + '%' }"
                    >
                      {{ getSuccessRate(selectedEmail.successCount, selectedEmail.recipients) }}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div v-if="selectedEmail.content" class="mt-4">
              <h6>Email Content</h6>
              <div class="email-content-preview" v-html="selectedEmail.content"></div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeEmailDetails">Close</button>
            <button 
              v-if="selectedEmail.status === 'failed'" 
              type="button" 
              class="btn btn-success" 
              @click="resendEmail(selectedEmail)"
            >
              <i class="fas fa-redo me-1"></i>
              Resend Email
            </button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="selectedEmail" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import UserManagementService from '@/services/userManagementService'

export default {
  name: 'EmailHistoryComponent',
  emits: ['email-resend', 'email-delete'],
  setup(props, { emit }) {
    const emailHistory = ref([])
    const filteredHistory = ref([])
    const emailTemplates = ref([])
    const selectedEmail = ref(null)
    
    // Filters
    const statusFilter = ref('')
    const templateFilter = ref('')
    const dateFilter = ref('')
    const searchFilter = ref('')
    
    // Pagination
    const currentPage = ref(1)
    const itemsPerPage = ref(10)

    // Statistics
    const statistics = ref({
      total: 0,
      success: 0,
      pending: 0,
      failed: 0
    })

    // Computed properties
    const totalPages = computed(() => {
      return Math.ceil(filteredHistory.value.length / itemsPerPage.value)
    })

    const visiblePages = computed(() => {
      const pages = []
      const start = Math.max(1, currentPage.value - 2)
      const end = Math.min(totalPages.value, currentPage.value + 2)
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    })

    // Methods
    const loadData = () => {
      emailHistory.value = UserManagementService.getEmailHistory()
      emailTemplates.value = UserManagementService.getAllEmailTemplates()
      filterHistory()
      calculateStatistics()
    }

    const filterHistory = () => {
      let filtered = [...emailHistory.value]

      if (statusFilter.value) {
        filtered = filtered.filter(email => email.status === statusFilter.value)
      }

      if (templateFilter.value) {
        filtered = filtered.filter(email => email.template === templateFilter.value)
      }

      if (dateFilter.value) {
        const filterDate = new Date(dateFilter.value)
        filtered = filtered.filter(email => {
          const emailDate = new Date(email.sentDate)
          return emailDate.toDateString() === filterDate.toDateString()
        })
      }

      if (searchFilter.value.trim()) {
        const query = searchFilter.value.toLowerCase()
        filtered = filtered.filter(email => 
          email.subject.toLowerCase().includes(query) ||
          email.template.toLowerCase().includes(query) ||
          email.group.toLowerCase().includes(query)
        )
      }

      filteredHistory.value = filtered
      currentPage.value = 1
    }

    const calculateStatistics = () => {
      statistics.value = {
        total: emailHistory.value.length,
        success: emailHistory.value.filter(email => email.status === 'completed').length,
        pending: emailHistory.value.filter(email => email.status === 'pending').length,
        failed: emailHistory.value.filter(email => email.status === 'failed').length
      }
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    const formatTime = (dateString) => {
      return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    const formatDateTime = (dateString) => {
      return new Date(dateString).toLocaleString()
    }

    const getStatusClass = (status) => {
      const classes = {
        completed: 'badge bg-success',
        pending: 'badge bg-warning',
        failed: 'badge bg-danger',
        scheduled: 'badge bg-info'
      }
      return classes[status] || 'badge bg-secondary'
    }

    const getSuccessRate = (successCount, totalCount) => {
      if (totalCount === 0) return 0
      return Math.round((successCount / totalCount) * 100)
    }

    const getSuccessRateClass = (successCount, totalCount) => {
      const rate = getSuccessRate(successCount, totalCount)
      if (rate >= 90) return 'bg-success'
      if (rate >= 70) return 'bg-warning'
      return 'bg-danger'
    }

    const viewEmailDetails = (email) => {
      selectedEmail.value = email
    }

    const closeEmailDetails = () => {
      selectedEmail.value = null
    }

    const resendEmail = (email) => {
      if (confirm(`Are you sure you want to resend "${email.subject}"?`)) {
        emit('email-resend', email)
      }
    }

    const deleteEmail = (email) => {
      if (confirm(`Are you sure you want to delete "${email.subject}"? This action cannot be undone.`)) {
        emit('email-delete', email)
      }
    }

    const refreshHistory = () => {
      loadData()
    }

    const exportHistory = () => {
      // Export functionality would be implemented here
      console.log('Exporting email history...')
    }

    const goToPage = (page) => {
      if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page
      }
    }

    onMounted(() => {
      loadData()
    })

    return {
      emailHistory,
      filteredHistory,
      emailTemplates,
      selectedEmail,
      statusFilter,
      templateFilter,
      dateFilter,
      searchFilter,
      currentPage,
      itemsPerPage,
      statistics,
      totalPages,
      visiblePages,
      filterHistory,
      formatDate,
      formatTime,
      formatDateTime,
      getStatusClass,
      getSuccessRate,
      getSuccessRateClass,
      viewEmailDetails,
      closeEmailDetails,
      resendEmail,
      deleteEmail,
      refreshHistory,
      exportHistory,
      goToPage
    }
  }
}
</script>

<style scoped>
.email-history-component {
  max-width: 1200px;
  margin: 0 auto;
}

.filters-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.stats-cards {
  margin-bottom: 30px;
}

.stat-card {
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  gap: 15px;
  height: 100%;
}

.stat-card.success {
  border-left: 4px solid #28a745;
}

.stat-card.warning {
  border-left: 4px solid #ffc107;
}

.stat-card.danger {
  border-left: 4px solid #dc3545;
}

.stat-icon {
  font-size: 2rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 50%;
}

.stat-number {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
}

.stat-label {
  color: #666;
  font-size: 0.9rem;
}

.email-row {
  transition: background-color 0.2s;
}

.email-row:hover {
  background-color: #f8f9fa;
}

.email-subject {
  max-width: 300px;
}

.email-preview {
  font-size: 0.8rem;
  color: #666;
  margin-top: 5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.template-name,
.group-name {
  font-size: 0.9rem;
  color: #666;
}

.date-info {
  font-size: 0.9rem;
}

.success-rate {
  min-width: 120px;
}

.progress {
  margin-bottom: 5px;
}

.action-buttons {
  display: flex;
  gap: 5px;
}

.action-buttons .btn {
  padding: 4px 8px;
}

.email-content-preview {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
  max-height: 300px;
  overflow-y: auto;
}

.no-results {
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.pagination-section {
  margin-top: 30px;
}

/* Responsive design */
@media (max-width: 768px) {
  .email-history-component {
    margin: 0 15px;
  }
  
  .filters-section .row {
    flex-direction: column;
  }
  
  .filters-section .col-md-3 {
    margin-bottom: 15px;
  }
  
  .stats-cards .row {
    flex-direction: column;
  }
  
  .stats-cards .col-md-3 {
    margin-bottom: 15px;
  }
  
  .stat-card {
    flex-direction: column;
    text-align: center;
  }
  
  .table-responsive {
    font-size: 0.8rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .email-subject {
    max-width: 200px;
  }
}

@media (max-width: 576px) {
  .email-subject {
    max-width: 150px;
  }
  
  .success-rate {
    min-width: 100px;
  }
  
  .progress {
    height: 15px;
  }
}
</style>
