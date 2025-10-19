<template>
  <div class="data-tables-demo">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h2 class="mb-1">Interactive Data Tables</h2>
              <p class="text-muted mb-0">Advanced table functionality with sorting, filtering, and pagination</p>
            </div>
            <div class="btn-group" role="group">
              <button 
                class="btn btn-outline-primary"
                @click="refreshData"
                :disabled="loading"
              >
                <i class="fas fa-sync-alt me-1" :class="{ 'fa-spin': loading }"></i>
                Refresh
              </button>
              <div class="btn-group" role="group">
                <button 
                  class="btn btn-outline-success dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  :disabled="loading || !currentData || currentData.length === 0"
                >
                  <i class="fas fa-download me-1"></i>
                  Export Data
                </button>
                <ul class="dropdown-menu">
                  <li>
                    <button 
                      class="dropdown-item" 
                      @click="exportData('csv')"
                      :disabled="loading || !currentData || currentData.length === 0"
                    >
                      <i class="fas fa-file-csv me-2 text-success"></i>
                      Export as CSV
                    </button>
                  </li>
                  <li>
                    <button 
                      class="dropdown-item" 
                      @click="exportData('json')"
                      :disabled="loading || !currentData || currentData.length === 0"
                    >
                      <i class="fas fa-file-code me-2 text-warning"></i>
                      Export as JSON
                    </button>
                  </li>
                  <li>
                    <button 
                      class="dropdown-item" 
                      @click="exportData('xlsx')"
                      :disabled="loading || !currentData || currentData.length === 0"
                    >
                      <i class="fas fa-file-excel me-2 text-success"></i>
                      Export as Excel
                    </button>
                  </li>
                  <li><hr class="dropdown-divider"></li>
                  <li>
                    <button 
                      class="dropdown-item" 
                      @click="showExportModal = true"
                      :disabled="loading || !currentData || currentData.length === 0"
                    >
                      <i class="fas fa-cog me-2 text-primary"></i>
                      Export Options
                    </button>
                  </li>
                </ul>
              </div>
              <button 
                class="btn btn-primary"
                @click="showAddModal = true"
              >
                <i class="fas fa-plus me-1"></i>
                Add {{ currentTableType }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Table Type Selector -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Select Data Type</h5>
              <div class="btn-group" role="group">
                <button 
                  v-for="type in tableTypes" 
                  :key="type.key"
                  class="btn"
                  :class="currentTableType === type.key ? 'btn-primary' : 'btn-outline-primary'"
                  @click="switchTableType(type.key)"
                >
                  <i :class="type.icon" class="me-1"></i>
                  {{ type.label }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Interactive Table -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-body p-0">
              <InteractiveTable
                :data="currentData"
                :columns="currentColumns"
                :loading="loading"
                :show-actions="true"
                :actions="['view', 'edit', 'delete']"
                :show-refresh="true"
                :initial-page-size="10"
                @view="handleView"
                @edit="handleEdit"
                @delete="handleDelete"
                @refresh="refreshData"
              >
                <!-- Custom cell templates -->
                <template #cell-status="{ value }">
                  <span 
                    class="badge" 
                    :class="getStatusBadgeClass(value)"
                  >
                    {{ value }}
                  </span>
                </template>

                <template #cell-role="{ value }">
                  <span 
                    class="badge" 
                    :class="getRoleBadgeClass(value)"
                  >
                    {{ value }}
                  </span>
                </template>

                <template #cell-isVerified="{ value }">
                  <i 
                    class="fas" 
                    :class="value ? 'fa-check-circle text-success' : 'fa-times-circle text-danger'"
                  ></i>
                </template>

                <template #cell-isPaid="{ value }">
                  <i 
                    class="fas" 
                    :class="value ? 'fa-check-circle text-success' : 'fa-times-circle text-danger'"
                  ></i>
                </template>
              </InteractiveTable>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- View Modal -->
    <div 
      class="modal fade" 
      id="viewModal" 
      tabindex="-1" 
      aria-labelledby="viewModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="viewModalLabel">View {{ currentTableType }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div v-if="selectedItem" class="row">
              <div 
                v-for="column in currentColumns" 
                :key="column.key"
                class="col-md-6 mb-3"
              >
                <label class="form-label fw-bold">{{ column.label }}:</label>
                <div class="form-control-plaintext">
                  <span v-if="column.type === 'date'">
                    {{ formatDate(selectedItem[column.key]) }}
                  </span>
                  <span v-else-if="column.type === 'currency'">
                    {{ formatCurrency(selectedItem[column.key]) }}
                  </span>
                  <span v-else-if="column.type === 'boolean'">
                    <i 
                      class="fas" 
                      :class="selectedItem[column.key] ? 'fa-check-circle text-success' : 'fa-times-circle text-danger'"
                    ></i>
                    {{ selectedItem[column.key] ? 'Yes' : 'No' }}
                  </span>
                  <span v-else>
                    {{ selectedItem[column.key] }}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Modal -->
    <div 
      class="modal fade" 
      id="editModal" 
      tabindex="-1" 
      aria-labelledby="editModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="editModalLabel">Edit {{ currentTableType }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form v-if="editingItem" @submit.prevent="handleSave">
              <div class="row">
                <div 
                  v-for="column in editableColumns" 
                  :key="column.key"
                  class="col-md-6 mb-3"
                >
                  <label :for="column.key" class="form-label">{{ column.label }}</label>
                  
                  <!-- Text input -->
                  <input 
                    v-if="!column.type || column.type === 'text'"
                    type="text"
                    class="form-control"
                    :id="column.key"
                    v-model="editingItem[column.key]"
                  />
                  
                  <!-- Number input -->
                  <input 
                    v-else-if="column.type === 'number'"
                    type="number"
                    class="form-control"
                    :id="column.key"
                    v-model.number="editingItem[column.key]"
                  />
                  
                  <!-- Email input -->
                  <input 
                    v-else-if="column.type === 'email'"
                    type="email"
                    class="form-control"
                    :id="column.key"
                    v-model="editingItem[column.key]"
                  />
                  
                  <!-- Date input -->
                  <input 
                    v-else-if="column.type === 'date'"
                    type="date"
                    class="form-control"
                    :id="column.key"
                    v-model="editingItem[column.key]"
                  />
                  
                  <!-- Select -->
                  <select 
                    v-else-if="column.options"
                    class="form-select"
                    :id="column.key"
                    v-model="editingItem[column.key]"
                  >
                    <option value="">Select {{ column.label }}</option>
                    <option 
                      v-for="option in column.options" 
                      :key="option.value" 
                      :value="option.value"
                    >
                      {{ option.label }}
                    </option>
                  </select>
                  
                  <!-- Checkbox -->
                  <div 
                    v-else-if="column.type === 'boolean'"
                    class="form-check"
                  >
                    <input 
                      class="form-check-input"
                      type="checkbox"
                      :id="column.key"
                      v-model="editingItem[column.key]"
                    />
                    <label class="form-check-label" :for="column.key">
                      {{ column.label }}
                    </label>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="handleSave">Save Changes</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Export Options Modal -->
    <div 
      class="modal fade" 
      id="exportModal" 
      tabindex="-1" 
      aria-labelledby="exportModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="exportModalLabel">
              <i class="fas fa-download me-2"></i>
              Export Data Options
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <!-- Export Statistics -->
            <div class="row mb-4">
              <div class="col-12">
                <div class="alert alert-info">
                  <h6 class="alert-heading">
                    <i class="fas fa-info-circle me-2"></i>
                    Export Information
                  </h6>
                  <div class="row">
                    <div class="col-md-3">
                      <strong>{{ exportStats.totalRows }}</strong> rows
                    </div>
                    <div class="col-md-3">
                      <strong>{{ exportStats.totalColumns }}</strong> columns
                    </div>
                    <div class="col-md-3">
                      <strong>{{ exportStats.estimatedSize }}</strong> estimated size
                    </div>
                    <div class="col-md-3">
                      <strong>{{ currentTableType }}</strong> data type
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Export Format Selection -->
            <div class="row mb-4">
              <div class="col-12">
                <h6>Export Format</h6>
                <div class="btn-group w-100" role="group">
                  <input 
                    type="radio" 
                    class="btn-check" 
                    name="exportFormat" 
                    id="format-csv" 
                    value="csv"
                    v-model="exportOptions.format"
                  />
                  <label class="btn btn-outline-success" for="format-csv">
                    <i class="fas fa-file-csv me-2"></i>
                    CSV
                  </label>

                  <input 
                    type="radio" 
                    class="btn-check" 
                    name="exportFormat" 
                    id="format-json" 
                    value="json"
                    v-model="exportOptions.format"
                  />
                  <label class="btn btn-outline-warning" for="format-json">
                    <i class="fas fa-file-code me-2"></i>
                    JSON
                  </label>

                  <input 
                    type="radio" 
                    class="btn-check" 
                    name="exportFormat" 
                    id="format-xlsx" 
                    value="xlsx"
                    v-model="exportOptions.format"
                  />
                  <label class="btn btn-outline-success" for="format-xlsx">
                    <i class="fas fa-file-excel me-2"></i>
                    Excel
                  </label>
                </div>
              </div>
            </div>

            <!-- Column Selection -->
            <div class="row mb-4">
              <div class="col-12">
                <h6>Select Columns to Export</h6>
                <div class="form-check mb-2">
                  <input 
                    class="form-check-input" 
                    type="checkbox" 
                    id="selectAllColumns"
                    :checked="allColumnsSelected"
                    @change="toggleAllColumns"
                  />
                  <label class="form-check-label" for="selectAllColumns">
                    <strong>Select All Columns</strong>
                  </label>
                </div>
                <div class="row">
                  <div 
                    v-for="column in currentColumns" 
                    :key="column.key"
                    class="col-md-6 mb-2"
                  >
                    <div class="form-check">
                      <input 
                        class="form-check-input" 
                        type="checkbox" 
                        :id="`export-${column.key}`"
                        :value="column.key"
                        v-model="exportOptions.selectedColumns"
                      />
                      <label class="form-check-label" :for="`export-${column.key}`">
                        {{ column.label || column.key }}
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Filename -->
            <div class="row mb-4">
              <div class="col-12">
                <h6>Filename</h6>
                <div class="input-group">
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="exportOptions.filename"
                    placeholder="Enter filename"
                  />
                  <span class="input-group-text">{{ getFileExtension() }}</span>
                </div>
                <small class="form-text text-muted">
                  Leave empty to use default filename with timestamp
                </small>
              </div>
            </div>

            <!-- Export Options -->
            <div class="row mb-4">
              <div class="col-12">
                <h6>Additional Options</h6>
                <div class="form-check">
                  <input 
                    class="form-check-input" 
                    type="checkbox" 
                    id="includeHeaders"
                    v-model="exportOptions.includeHeaders"
                  />
                  <label class="form-check-label" for="includeHeaders">
                    Include column headers
                  </label>
                </div>
                <div class="form-check">
                  <input 
                    class="form-check-input" 
                    type="checkbox" 
                    id="formatDates"
                    v-model="exportOptions.formatDates"
                  />
                  <label class="form-check-label" for="formatDates">
                    Format dates in readable format
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>
            <button 
              type="button" 
              class="btn btn-success"
              @click="performExport"
              :disabled="exporting || !exportOptions.format || exportOptions.selectedColumns.length === 0"
            >
              <i class="fas fa-download me-2" :class="{ 'fa-spin': exporting }"></i>
              {{ exporting ? 'Exporting...' : 'Export Data' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Modal -->
    <div 
      class="modal fade" 
      id="addModal" 
      tabindex="-1" 
      aria-labelledby="addModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="addModalLabel">Add New {{ currentTableType }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="handleAdd">
              <div class="row">
                <div 
                  v-for="column in addableColumns" 
                  :key="column.key"
                  class="col-md-6 mb-3"
                >
                  <label :for="`add-${column.key}`" class="form-label">{{ column.label }}</label>
                  
                  <!-- Text input -->
                  <input 
                    v-if="!column.type || column.type === 'text'"
                    type="text"
                    class="form-control"
                    :id="`add-${column.key}`"
                    v-model="newItem[column.key]"
                    :required="column.required"
                  />
                  
                  <!-- Number input -->
                  <input 
                    v-else-if="column.type === 'number'"
                    type="number"
                    class="form-control"
                    :id="`add-${column.key}`"
                    v-model.number="newItem[column.key]"
                    :required="column.required"
                  />
                  
                  <!-- Email input -->
                  <input 
                    v-else-if="column.type === 'email'"
                    type="email"
                    class="form-control"
                    :id="`add-${column.key}`"
                    v-model="newItem[column.key]"
                    :required="column.required"
                  />
                  
                  <!-- Date input -->
                  <input 
                    v-else-if="column.type === 'date'"
                    type="date"
                    class="form-control"
                    :id="`add-${column.key}`"
                    v-model="newItem[column.key]"
                    :required="column.required"
                  />
                  
                  <!-- Select -->
                  <select 
                    v-else-if="column.options"
                    class="form-select"
                    :id="`add-${column.key}`"
                    v-model="newItem[column.key]"
                    :required="column.required"
                  >
                    <option value="">Select {{ column.label }}</option>
                    <option 
                      v-for="option in column.options" 
                      :key="option.value" 
                      :value="option.value"
                    >
                      {{ option.label }}
                    </option>
                  </select>
                  
                  <!-- Checkbox -->
                  <div 
                    v-else-if="column.type === 'boolean'"
                    class="form-check"
                  >
                    <input 
                      class="form-check-input"
                      type="checkbox"
                      :id="`add-${column.key}`"
                      v-model="newItem[column.key]"
                    />
                    <label class="form-check-label" :for="`add-${column.key}`">
                      {{ column.label }}
                    </label>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="handleAdd">Add {{ currentTableType }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue'
import InteractiveTable from '@/components/InteractiveTable.vue'
import DataManagementService from '@/services/dataManagementService'
import DataExportService from '@/services/dataExportService'

export default {
  name: 'DataTablesDemo',
  components: {
    InteractiveTable
  },
  setup() {
    const loading = ref(false)
    const currentTableType = ref('users')
    const selectedItem = ref(null)
    const editingItem = ref(null)
    const newItem = ref({})
    const showAddModal = ref(false)
    const showExportModal = ref(false)
    const exporting = ref(false)

    // Export options
    const exportOptions = ref({
      format: 'csv',
      selectedColumns: [],
      filename: '',
      includeHeaders: true,
      formatDates: true
    })

    const tableTypes = [
      { key: 'users', label: 'Users', icon: 'fas fa-users' },
      { key: 'appointments', label: 'Appointments', icon: 'fas fa-calendar-check' },
      { key: 'sessions', label: 'Sessions', icon: 'fas fa-comments' },
      { key: 'articles', label: 'Articles', icon: 'fas fa-newspaper' },
      { key: 'counselors', label: 'Counselors', icon: 'fas fa-user-md' }
    ]

    const currentData = ref([])
    const currentColumns = computed(() => DataManagementService.getColumnConfig(currentTableType.value))

    const editableColumns = computed(() => {
      return currentColumns.value.filter(col => 
        col.key !== 'id' && 
        col.key !== 'joinDate' && 
        col.key !== 'createdAt' && 
        col.key !== 'updatedAt'
      ).map(col => ({
        ...col,
        options: getColumnOptions(col.key)
      }))
    })

    const addableColumns = computed(() => {
      return currentColumns.value.filter(col => 
        col.key !== 'id' && 
        col.key !== 'joinDate' && 
        col.key !== 'lastLogin' &&
        col.key !== 'createdAt' && 
        col.key !== 'updatedAt'
      ).map(col => ({
        ...col,
        required: ['firstName', 'lastName', 'email', 'title', 'patientName', 'counselorName'].includes(col.key),
        options: getColumnOptions(col.key)
      }))
    })

    // Export-related computed properties
    const exportStats = computed(() => {
      return DataExportService.getExportStats(currentData.value, currentColumns.value)
    })

    const allColumnsSelected = computed(() => {
      return exportOptions.value.selectedColumns.length === currentColumns.value.length
    })

    const getFileExtension = () => {
      const extensions = {
        csv: '.csv',
        json: '.json',
        xlsx: '.xlsx'
      }
      return extensions[exportOptions.value.format] || '.csv'
    }

    const getColumnOptions = (key) => {
      const options = {
        role: [
          { value: 'user', label: 'User' },
          { value: 'counselor', label: 'Counselor' },
          { value: 'admin', label: 'Admin' }
        ],
        status: [
          { value: 'active', label: 'Active' },
          { value: 'inactive', label: 'Inactive' },
          { value: 'pending', label: 'Pending' },
          { value: 'scheduled', label: 'Scheduled' },
          { value: 'completed', label: 'Completed' },
          { value: 'cancelled', label: 'Cancelled' },
          { value: 'published', label: 'Published' },
          { value: 'draft', label: 'Draft' }
        ],
        type: [
          { value: 'Individual Therapy', label: 'Individual Therapy' },
          { value: 'Group Therapy', label: 'Group Therapy' },
          { value: 'Family Therapy', label: 'Family Therapy' },
          { value: 'Couples Counseling', label: 'Couples Counseling' }
        ],
        category: [
          { value: 'Anxiety', label: 'Anxiety' },
          { value: 'Depression', label: 'Depression' },
          { value: 'Stress Management', label: 'Stress Management' },
          { value: 'Relationships', label: 'Relationships' }
        ]
      }
      return options[key] || null
    }

    const switchTableType = async (type) => {
      currentTableType.value = type
      await loadData()
    }

    const loadData = async () => {
      loading.value = true
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500))
        currentData.value = DataManagementService.generateSampleData(currentTableType.value, 100)
      } catch (error) {
        console.error('Error loading data:', error)
      } finally {
        loading.value = false
      }
    }

    const refreshData = () => {
      loadData()
    }

    const handleView = (item) => {
      selectedItem.value = item
      const modal = new bootstrap.Modal(document.getElementById('viewModal'))
      modal.show()
    }

    const handleEdit = (item) => {
      editingItem.value = { ...item }
      const modal = new bootstrap.Modal(document.getElementById('editModal'))
      modal.show()
    }

    const handleDelete = async (item) => {
      try {
        await DataManagementService.deleteItem(currentData.value, item.id)
        console.log('Item deleted successfully')
      } catch (error) {
        console.error('Error deleting item:', error)
      }
    }

    const handleSave = async () => {
      try {
        await DataManagementService.updateItem(currentData.value, editingItem.value.id, editingItem.value)
        const modal = bootstrap.Modal.getInstance(document.getElementById('editModal'))
        modal.hide()
        console.log('Item updated successfully')
      } catch (error) {
        console.error('Error updating item:', error)
      }
    }

    const handleAdd = async () => {
      try {
        await DataManagementService.createItem(currentData.value, newItem.value)
        newItem.value = {}
        const modal = bootstrap.Modal.getInstance(document.getElementById('addModal'))
        modal.hide()
        console.log('Item added successfully')
      } catch (error) {
        console.error('Error adding item:', error)
      }
    }

    // Export functions
    const exportData = async (format) => {
      try {
        exporting.value = true
        
        // Set default export options
        exportOptions.value.format = format
        exportOptions.value.selectedColumns = currentColumns.value.map(col => col.key)
        
        // Generate filename
        const timestamp = new Date().toISOString().split('T')[0]
        const filename = `${currentTableType.value}_${timestamp}.${format}`
        
        // Prepare data and columns for export
        const dataToExport = currentData.value
        const columnsToExport = currentColumns.value.filter(col => 
          exportOptions.value.selectedColumns.includes(col.key)
        )
        
        // Perform export
        const result = await DataExportService.exportData(
          dataToExport, 
          columnsToExport, 
          format, 
          filename
        )
        
        if (result.success) {
          console.log('Export successful:', result.message)
        } else {
          console.error('Export failed:', result.message)
          alert(`Export failed: ${result.message}`)
        }
      } catch (error) {
        console.error('Error during export:', error)
        alert('An error occurred during export')
      } finally {
        exporting.value = false
      }
    }

    const performExport = async () => {
      try {
        exporting.value = true
        
        // Validate export options
        const validation = DataExportService.validateData(currentData.value, currentColumns.value)
        if (!validation.isValid) {
          alert(`Export validation failed: ${validation.errors.join(', ')}`)
          return
        }
        
        // Generate filename if not provided
        let filename = exportOptions.value.filename
        if (!filename) {
          const timestamp = new Date().toISOString().split('T')[0]
          filename = `${currentTableType.value}_${timestamp}.${exportOptions.value.format}`
        } else if (!filename.includes('.')) {
          filename += getFileExtension()
        }
        
        // Prepare data and columns for export
        const dataToExport = currentData.value
        const columnsToExport = currentColumns.value.filter(col => 
          exportOptions.value.selectedColumns.includes(col.key)
        )
        
        // Perform export
        const result = await DataExportService.exportData(
          dataToExport, 
          columnsToExport, 
          exportOptions.value.format, 
          filename
        )
        
        if (result.success) {
          console.log('Export successful:', result.message)
          // Close modal
          const modal = bootstrap.Modal.getInstance(document.getElementById('exportModal'))
          modal.hide()
        } else {
          console.error('Export failed:', result.message)
          alert(`Export failed: ${result.message}`)
        }
      } catch (error) {
        console.error('Error during export:', error)
        alert('An error occurred during export')
      } finally {
        exporting.value = false
      }
    }

    const toggleAllColumns = () => {
      if (allColumnsSelected.value) {
        exportOptions.value.selectedColumns = []
      } else {
        exportOptions.value.selectedColumns = currentColumns.value.map(col => col.key)
      }
    }

    const getStatusBadgeClass = (status) => {
      const classes = {
        active: 'bg-success',
        inactive: 'bg-secondary',
        pending: 'bg-warning',
        scheduled: 'bg-info',
        completed: 'bg-success',
        cancelled: 'bg-danger',
        published: 'bg-success',
        draft: 'bg-warning'
      }
      return classes[status] || 'bg-secondary'
    }

    const getRoleBadgeClass = (role) => {
      const classes = {
        user: 'bg-primary',
        counselor: 'bg-info',
        admin: 'bg-danger'
      }
      return classes[role] || 'bg-secondary'
    }

    const formatDate = (date) => {
      return DataManagementService.formatDate(date)
    }

    const formatCurrency = (value) => {
      return DataManagementService.formatCurrency(value)
    }

    // Watch for modal state changes
    watch(showAddModal, (newVal) => {
      if (newVal) {
        newItem.value = {}
        const modal = new bootstrap.Modal(document.getElementById('addModal'))
        modal.show()
        showAddModal.value = false
      }
    })

    watch(showExportModal, (newVal) => {
      if (newVal) {
        // Initialize export options
        exportOptions.value.selectedColumns = currentColumns.value.map(col => col.key)
        exportOptions.value.filename = ''
        
        const modal = new bootstrap.Modal(document.getElementById('exportModal'))
        modal.show()
        showExportModal.value = false
      }
    })

    // Watch for table type changes to reset export options
    watch(currentTableType, () => {
      exportOptions.value.selectedColumns = currentColumns.value.map(col => col.key)
      exportOptions.value.filename = ''
    })

    onMounted(async () => {
      await loadData()
      
      // Initialize Bootstrap modals if not already loaded
      if (typeof window !== 'undefined' && !window.bootstrap) {
        const script = document.createElement('script')
        script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js'
        document.head.appendChild(script)
      }
    })

    return {
      loading,
      currentTableType,
      selectedItem,
      editingItem,
      newItem,
      showAddModal,
      showExportModal,
      exporting,
      exportOptions,
      exportStats,
      allColumnsSelected,
      tableTypes,
      currentData,
      currentColumns,
      editableColumns,
      addableColumns,
      switchTableType,
      refreshData,
      handleView,
      handleEdit,
      handleDelete,
      handleSave,
      handleAdd,
      exportData,
      performExport,
      toggleAllColumns,
      getFileExtension,
      getStatusBadgeClass,
      getRoleBadgeClass,
      formatDate,
      formatCurrency
    }
  }
}
</script>

<style scoped>
.data-tables-demo {
  padding: 2rem 0;
  background: #f8f9fa;
  min-height: 100vh;
}

.card {
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.btn-group .btn {
  border-radius: 6px;
  margin-right: 0.5rem;
}

.btn-group .btn:last-child {
  margin-right: 0;
}

.modal-content {
  border: none;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.form-control-plaintext {
  padding: 0.375rem 0;
  border-bottom: 1px solid #dee2e6;
}

.badge {
  font-size: 0.75rem;
  padding: 0.375rem 0.75rem;
}

@media (max-width: 768px) {
  .data-tables-demo {
    padding: 1rem 0;
  }
  
  .btn-group {
    flex-wrap: wrap;
  }
  
  .btn-group .btn {
    margin-bottom: 0.5rem;
  }
}
</style>

