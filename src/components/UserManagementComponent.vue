<template>
  <div class="user-management-component">
    <div class="card">
      <div class="card-header d-flex justify-content-between align-items-center">
        <h5 class="mb-0">
          <i class="fas fa-users me-2"></i>
          User Management
        </h5>
        <div class="header-actions">
          <button class="btn btn-outline-primary btn-sm" @click="refreshUsers">
            <i class="fas fa-sync-alt me-1"></i>
            Refresh
          </button>
          <button class="btn btn-outline-success btn-sm" @click="exportUsers">
            <i class="fas fa-download me-1"></i>
            Export
          </button>
        </div>
      </div>
      <div class="card-body">
        <!-- Filters and Search -->
        <div class="filters-section mb-4">
          <div class="row">
            <div class="col-md-3">
              <label for="roleFilter" class="form-label">Filter by Role</label>
              <select id="roleFilter" class="form-select form-select-sm" v-model="roleFilter" @change="filterUsers">
                <option value="">All Roles</option>
                <option value="student">Students</option>
                <option value="counselor">Counselors</option>
                <option value="admin">Admins</option>
              </select>
            </div>
            <div class="col-md-3">
              <label for="statusFilter" class="form-label">Filter by Status</label>
              <select id="statusFilter" class="form-select form-select-sm" v-model="statusFilter" @change="filterUsers">
                <option value="">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div class="col-md-3">
              <label for="searchFilter" class="form-label">Search Users</label>
              <input
                type="text"
                id="searchFilter"
                class="form-control form-control-sm"
                v-model="searchFilter"
                @input="filterUsers"
                placeholder="Search by name or email..."
              />
            </div>
            <div class="col-md-3">
              <label class="form-label">&nbsp;</label>
              <div class="d-flex gap-2">
                <button class="btn btn-primary btn-sm flex-fill" @click="showAddUserModal">
                  <i class="fas fa-plus me-1"></i>
                  Add User
                </button>
                <button class="btn btn-outline-secondary btn-sm" @click="clearFilters">
                  <i class="fas fa-times me-1"></i>
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- User Statistics -->
        <div class="user-stats mb-4">
          <div class="row">
            <div class="col-md-3">
              <div class="stat-card">
                <div class="stat-icon">
                  <i class="fas fa-users text-primary"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ userStatistics.total }}</div>
                  <div class="stat-label">Total Users</div>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="stat-card success">
                <div class="stat-icon">
                  <i class="fas fa-user-check text-success"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ userStatistics.active }}</div>
                  <div class="stat-label">Active Users</div>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="stat-card warning">
                <div class="stat-icon">
                  <i class="fas fa-graduation-cap text-warning"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ userStatistics.students }}</div>
                  <div class="stat-label">Students</div>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="stat-card info">
                <div class="stat-icon">
                  <i class="fas fa-user-md text-info"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">{{ userStatistics.counselors }}</div>
                  <div class="stat-label">Counselors</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Users Table -->
        <div class="table-responsive">
          <table class="table table-hover">
            <thead class="table-dark">
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Last Login</th>
                <th>Email Preferences</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="user in filteredUsers" :key="user.id" class="user-row">
                <td>
                  <div class="user-info">
                    <div class="user-avatar">
                      {{ getUserInitials(user.name) }}
                    </div>
                    <div class="user-details">
                      <div class="user-name">{{ user.name }}</div>
                      <div class="user-email">{{ user.email }}</div>
                      <div v-if="user.profile.major" class="user-major">
                        {{ user.profile.major }} - {{ user.profile.year }}
                      </div>
                      <div v-if="user.profile.specialization" class="user-specialization">
                        {{ user.profile.specialization }}
                      </div>
                    </div>
                  </div>
                </td>
                <td>
                  <span :class="getRoleClass(user.role)">
                    {{ user.role.charAt(0).toUpperCase() + user.role.slice(1) }}
                  </span>
                </td>
                <td>
                  <span :class="getStatusClass(user.status)">
                    {{ user.status.charAt(0).toUpperCase() + user.status.slice(1) }}
                  </span>
                </td>
                <td>
                  <div class="date-info">
                    {{ formatDate(user.joinDate) }}
                  </div>
                </td>
                <td>
                  <div class="date-info">
                    {{ formatDate(user.lastLogin) }}
                    <small class="text-muted d-block">{{ getTimeAgo(user.lastLogin) }}</small>
                  </div>
                </td>
                <td>
                  <div class="email-preferences">
                    <div class="preference-item" v-if="user.preferences.emailNotifications">
                      <i class="fas fa-envelope text-success"></i>
                      <span>Notifications</span>
                    </div>
                    <div class="preference-item" v-if="user.preferences.weeklyDigest">
                      <i class="fas fa-calendar-week text-info"></i>
                      <span>Weekly Digest</span>
                    </div>
                    <div class="preference-item" v-if="user.preferences.eventReminders">
                      <i class="fas fa-bell text-warning"></i>
                      <span>Event Reminders</span>
                    </div>
                    <div class="preference-item" v-if="user.preferences.emergencyAlerts">
                      <i class="fas fa-exclamation-triangle text-danger"></i>
                      <span>Emergency Alerts</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div class="action-buttons">
                    <button 
                      class="btn btn-sm btn-outline-primary" 
                      @click="viewUserDetails(user)"
                      title="View Details"
                    >
                      <i class="fas fa-eye"></i>
                    </button>
                    <button 
                      class="btn btn-sm btn-outline-warning" 
                      @click="editUser(user)"
                      title="Edit User"
                    >
                      <i class="fas fa-edit"></i>
                    </button>
                    <button 
                      class="btn btn-sm btn-outline-danger" 
                      @click="deleteUser(user)"
                      title="Delete User"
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
          <nav aria-label="User management pagination">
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
        <div v-if="filteredUsers.length === 0" class="no-results">
          <div class="text-center py-5">
            <i class="fas fa-users fa-3x text-muted mb-3"></i>
            <h5 class="text-muted">No users found</h5>
            <p class="text-muted">Try adjusting your filters or search criteria</p>
          </div>
        </div>
      </div>
    </div>

    <!-- User Details Modal -->
    <div v-if="selectedUser" class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-user me-2"></i>
              User Details
            </h5>
            <button type="button" class="btn-close" @click="closeUserDetails" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Basic Information</h6>
                <p><strong>Name:</strong> {{ selectedUser.name }}</p>
                <p><strong>Email:</strong> {{ selectedUser.email }}</p>
                <p><strong>Role:</strong> 
                  <span :class="getRoleClass(selectedUser.role)">
                    {{ selectedUser.role.charAt(0).toUpperCase() + selectedUser.role.slice(1) }}
                  </span>
                </p>
                <p><strong>Status:</strong> 
                  <span :class="getStatusClass(selectedUser.status)">
                    {{ selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1) }}
                  </span>
                </p>
                <p><strong>Join Date:</strong> {{ formatDate(selectedUser.joinDate) }}</p>
                <p><strong>Last Login:</strong> {{ formatDate(selectedUser.lastLogin) }}</p>
              </div>
              <div class="col-md-6">
                <h6>Profile Information</h6>
                <div v-if="selectedUser.profile.major">
                  <p><strong>Major:</strong> {{ selectedUser.profile.major }}</p>
                  <p><strong>Year:</strong> {{ selectedUser.profile.year }}</p>
                </div>
                <div v-if="selectedUser.profile.specialization">
                  <p><strong>Specialization:</strong> {{ selectedUser.profile.specialization }}</p>
                  <p><strong>Experience:</strong> {{ selectedUser.profile.experience }}</p>
                </div>
                <div v-if="selectedUser.profile.interests">
                  <p><strong>Interests:</strong></p>
                  <div class="interests-tags">
                    <span 
                      v-for="interest in selectedUser.profile.interests" 
                      :key="interest"
                      class="interest-tag"
                    >
                      {{ interest }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-4">
              <h6>Email Preferences</h6>
              <div class="preferences-grid">
                <div class="preference-item">
                  <i class="fas fa-envelope" :class="selectedUser.preferences.emailNotifications ? 'text-success' : 'text-muted'"></i>
                  <span>Email Notifications</span>
                </div>
                <div class="preference-item">
                  <i class="fas fa-calendar-week" :class="selectedUser.preferences.weeklyDigest ? 'text-success' : 'text-muted'"></i>
                  <span>Weekly Digest</span>
                </div>
                <div class="preference-item">
                  <i class="fas fa-bell" :class="selectedUser.preferences.eventReminders ? 'text-success' : 'text-muted'"></i>
                  <span>Event Reminders</span>
                </div>
                <div class="preference-item">
                  <i class="fas fa-exclamation-triangle" :class="selectedUser.preferences.emergencyAlerts ? 'text-success' : 'text-muted'"></i>
                  <span>Emergency Alerts</span>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeUserDetails">Close</button>
            <button type="button" class="btn btn-warning" @click="editUser(selectedUser)">
              <i class="fas fa-edit me-1"></i>
              Edit User
            </button>
            <button type="button" class="btn btn-danger" @click="deleteUser(selectedUser)">
              <i class="fas fa-trash me-1"></i>
              Delete User
            </button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="selectedUser" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import UserManagementService from '@/services/userManagementService'

export default {
  name: 'UserManagementComponent',
  emits: ['user-updated', 'user-deleted'],
  setup(props, { emit }) {
    const users = ref([])
    const filteredUsers = ref([])
    const selectedUser = ref(null)
    
    // Filters
    const roleFilter = ref('')
    const statusFilter = ref('')
    const searchFilter = ref('')
    
    // Pagination
    const currentPage = ref(1)
    const itemsPerPage = ref(10)

    // Statistics
    const userStatistics = ref({})

    // Computed properties
    const totalPages = computed(() => {
      return Math.ceil(filteredUsers.value.length / itemsPerPage.value)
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
      users.value = UserManagementService.getAllUsers()
      filterUsers()
      userStatistics.value = UserManagementService.getUserStatistics()
    }

    const filterUsers = () => {
      let filtered = [...users.value]

      if (roleFilter.value) {
        filtered = filtered.filter(user => user.role === roleFilter.value)
      }

      if (statusFilter.value) {
        filtered = filtered.filter(user => user.status === statusFilter.value)
      }

      if (searchFilter.value.trim()) {
        const query = searchFilter.value.toLowerCase()
        filtered = filtered.filter(user => 
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.profile.major?.toLowerCase().includes(query) ||
          user.profile.specialization?.toLowerCase().includes(query)
        )
      }

      filteredUsers.value = filtered
      currentPage.value = 1
    }

    const clearFilters = () => {
      roleFilter.value = ''
      statusFilter.value = ''
      searchFilter.value = ''
      filterUsers()
    }

    const getUserInitials = (name) => {
      return name.split(' ').map(n => n[0]).join('').toUpperCase()
    }

    const getRoleClass = (role) => {
      const classes = {
        student: 'badge bg-primary',
        counselor: 'badge bg-info',
        admin: 'badge bg-danger'
      }
      return classes[role] || 'badge bg-secondary'
    }

    const getStatusClass = (status) => {
      const classes = {
        active: 'badge bg-success',
        inactive: 'badge bg-warning'
      }
      return classes[status] || 'badge bg-secondary'
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    const getTimeAgo = (dateString) => {
      const now = new Date()
      const date = new Date(dateString)
      const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))
      
      if (diffInDays === 0) return 'Today'
      if (diffInDays === 1) return 'Yesterday'
      if (diffInDays < 7) return `${diffInDays} days ago`
      if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`
      return `${Math.floor(diffInDays / 30)} months ago`
    }

    const viewUserDetails = (user) => {
      selectedUser.value = user
    }

    const closeUserDetails = () => {
      selectedUser.value = null
    }

    const editUser = (user) => {
      console.log('Edit user:', user)
      // Implement edit user logic
    }

    const deleteUser = (user) => {
      if (confirm(`Are you sure you want to delete user "${user.name}"? This action cannot be undone.`)) {
        emit('user-deleted', user)
        // Remove user from local list
        const index = users.value.findIndex(u => u.id === user.id)
        if (index !== -1) {
          users.value.splice(index, 1)
          filterUsers()
          userStatistics.value = UserManagementService.getUserStatistics()
        }
      }
    }

    const showAddUserModal = () => {
      console.log('Show add user modal')
      // Implement add user logic
    }

    const refreshUsers = () => {
      loadData()
    }

    const exportUsers = () => {
      console.log('Exporting users...')
      // Implement export logic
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
      users,
      filteredUsers,
      selectedUser,
      roleFilter,
      statusFilter,
      searchFilter,
      currentPage,
      itemsPerPage,
      userStatistics,
      totalPages,
      visiblePages,
      filterUsers,
      clearFilters,
      getUserInitials,
      getRoleClass,
      getStatusClass,
      formatDate,
      getTimeAgo,
      viewUserDetails,
      closeUserDetails,
      editUser,
      deleteUser,
      showAddUserModal,
      refreshUsers,
      exportUsers,
      goToPage
    }
  }
}
</script>

<style scoped>
.user-management-component {
  max-width: 1200px;
  margin: 0 auto;
}

.filters-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.user-stats {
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

.stat-card.info {
  border-left: 4px solid #17a2b8;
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

.user-row {
  transition: background-color 0.2s;
}

.user-row:hover {
  background-color: #f8f9fa;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #667eea;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1.1rem;
}

.user-details {
  flex: 1;
}

.user-name {
  font-weight: 600;
  color: #333;
  margin-bottom: 2px;
}

.user-email {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 2px;
}

.user-major,
.user-specialization {
  font-size: 0.8rem;
  color: #888;
}

.date-info {
  font-size: 0.9rem;
}

.email-preferences {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.preference-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.8rem;
}

.preferences-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.interests-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.interest-tag {
  background: #e9ecef;
  color: #495057;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
}

.action-buttons {
  display: flex;
  gap: 5px;
}

.action-buttons .btn {
  padding: 4px 8px;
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
  .user-management-component {
    margin: 0 15px;
  }
  
  .filters-section .row {
    flex-direction: column;
  }
  
  .filters-section .col-md-3 {
    margin-bottom: 15px;
  }
  
  .user-stats .row {
    flex-direction: column;
  }
  
  .user-stats .col-md-3 {
    margin-bottom: 15px;
  }
  
  .stat-card {
    flex-direction: column;
    text-align: center;
  }
  
  .user-info {
    flex-direction: column;
    text-align: center;
  }
  
  .user-avatar {
    align-self: center;
  }
  
  .table-responsive {
    font-size: 0.8rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .preferences-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 576px) {
  .user-avatar {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
  
  .stat-icon {
    font-size: 1.5rem;
    width: 50px;
    height: 50px;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
}
</style>
