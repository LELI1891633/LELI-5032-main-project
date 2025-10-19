<template>
  <div class="interactive-table-container">
    <!-- Table Controls -->
    <div class="table-controls mb-3">
      <div class="row align-items-center">
        <!-- Search -->
        <div class="col-md-4">
          <div class="input-group">
            <span class="input-group-text">
              <i class="fas fa-search"></i>
            </span>
            <input
              type="text"
              class="form-control"
              placeholder="Search..."
              v-model="searchQuery"
              @input="handleSearch"
            />
          </div>
        </div>
        
        <!-- Filters -->
        <div class="col-md-4">
          <div class="d-flex gap-2">
            <select 
              v-if="filterableColumns.length > 0" 
              class="form-select" 
              v-model="selectedFilterColumn"
              @change="handleFilterChange"
            >
              <option value="">All Columns</option>
              <option 
                v-for="column in filterableColumns" 
                :key="column.key" 
                :value="column.key"
              >
                {{ column.label }}
              </option>
            </select>
            
            <input
              v-if="selectedFilterColumn"
              type="text"
              class="form-control"
              placeholder="Filter value..."
              v-model="filterValue"
              @input="handleFilter"
            />
          </div>
        </div>
        
        <!-- Actions -->
        <div class="col-md-4 text-end">
          <div class="btn-group" role="group">
            <button 
              class="btn btn-outline-primary btn-sm"
              @click="exportToCSV"
              :disabled="!data.length"
            >
              <i class="fas fa-download me-1"></i>
              CSV
            </button>
            <button 
              class="btn btn-outline-success btn-sm"
              @click="exportToExcel"
              :disabled="!data.length"
            >
              <i class="fas fa-file-excel me-1"></i>
              Excel
            </button>
            <button 
              v-if="showRefresh"
              class="btn btn-outline-secondary btn-sm"
              @click="$emit('refresh')"
            >
              <i class="fas fa-sync-alt me-1"></i>
              Refresh
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="table-responsive">
      <table class="table table-striped table-hover">
        <thead class="table-dark">
          <tr>
            <th 
              v-for="column in columns" 
              :key="column.key"
              :class="{ 'sortable': column.sortable !== false }"
              @click="handleSort(column.key)"
              :style="{ cursor: column.sortable !== false ? 'pointer' : 'default' }"
            >
              <div class="d-flex align-items-center justify-content-between">
                <span>{{ column.label }}</span>
                <div v-if="column.sortable !== false" class="sort-indicators">
                  <i 
                    class="fas fa-sort-up" 
                    :class="{ 'text-primary': sortColumn === column.key && sortDirection === 'asc' }"
                  ></i>
                  <i 
                    class="fas fa-sort-down" 
                    :class="{ 'text-primary': sortColumn === column.key && sortDirection === 'desc' }"
                  ></i>
                </div>
              </div>
            </th>
            <th v-if="showActions" class="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td :colspan="columns.length + (showActions ? 1 : 0)" class="text-center py-4">
              <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
            </td>
          </tr>
          <tr v-else-if="paginatedData.length === 0">
            <td :colspan="columns.length + (showActions ? 1 : 0)" class="text-center py-4 text-muted">
              No data available
            </td>
          </tr>
          <tr v-else v-for="(row, index) in paginatedData" :key="getRowKey(row, index)">
            <td v-for="column in columns" :key="column.key">
              <slot 
                :name="`cell-${column.key}`" 
                :row="row" 
                :value="row[column.key]" 
                :column="column"
              >
                <span v-if="column.type === 'date'">
                  {{ formatDate(row[column.key]) }}
                </span>
                <span v-else-if="column.type === 'currency'">
                  {{ formatCurrency(row[column.key]) }}
                </span>
                <span v-else-if="column.type === 'number'">
                  {{ formatNumber(row[column.key]) }}
                </span>
                <span v-else-if="column.type === 'boolean'">
                  <span 
                    class="badge" 
                    :class="row[column.key] ? 'bg-success' : 'bg-secondary'"
                  >
                    {{ row[column.key] ? 'Yes' : 'No' }}
                  </span>
                </span>
                <span v-else>
                  {{ row[column.key] }}
                </span>
              </slot>
            </td>
            <td v-if="showActions" class="text-center">
              <div class="btn-group btn-group-sm" role="group">
                <button 
                  v-if="actions.includes('view')"
                  class="btn btn-outline-info"
                  @click="$emit('view', row)"
                  title="View"
                >
                  <i class="fas fa-eye"></i>
                </button>
                <button 
                  v-if="actions.includes('edit')"
                  class="btn btn-outline-warning"
                  @click="$emit('edit', row)"
                  title="Edit"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button 
                  v-if="actions.includes('delete')"
                  class="btn btn-outline-danger"
                  @click="confirmDelete(row)"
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
    <div v-if="showPagination && totalPages > 1" class="d-flex justify-content-between align-items-center mt-3">
      <div class="text-muted">
        Showing {{ startIndex + 1 }} to {{ endIndex }} of {{ filteredData.length }} entries
      </div>
      
      <nav>
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link" @click="goToPage(1)" :disabled="currentPage === 1">
              <i class="fas fa-angle-double-left"></i>
            </button>
          </li>
          <li class="page-item" :class="{ disabled: currentPage === 1 }">
            <button class="page-link" @click="goToPage(currentPage - 1)" :disabled="currentPage === 1">
              <i class="fas fa-angle-left"></i>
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
              <i class="fas fa-angle-right"></i>
            </button>
          </li>
          <li class="page-item" :class="{ disabled: currentPage === totalPages }">
            <button class="page-link" @click="goToPage(totalPages)" :disabled="currentPage === totalPages">
              <i class="fas fa-angle-double-right"></i>
            </button>
          </li>
        </ul>
      </nav>
      
      <div class="d-flex align-items-center gap-2">
        <label class="form-label mb-0">Rows per page:</label>
        <select class="form-select form-select-sm" v-model="pageSize" @change="handlePageSizeChange" disabled>
          <option value="10">10</option>
        </select>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div 
      class="modal fade" 
      id="deleteModal" 
      tabindex="-1" 
      aria-labelledby="deleteModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="deleteModalLabel">Confirm Delete</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <p>Are you sure you want to delete this item? This action cannot be undone.</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-danger" @click="confirmDeleteAction">Delete</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'

export default {
  name: 'InteractiveTable',
  props: {
    data: {
      type: Array,
      default: () => []
    },
    columns: {
      type: Array,
      required: true
    },
    loading: {
      type: Boolean,
      default: false
    },
    showPagination: {
      type: Boolean,
      default: true
    },
    showActions: {
      type: Boolean,
      default: false
    },
    actions: {
      type: Array,
      default: () => ['view', 'edit', 'delete']
    },
    showRefresh: {
      type: Boolean,
      default: false
    },
    rowKey: {
      type: String,
      default: 'id'
    },
    initialPageSize: {
      type: Number,
      default: 25
    }
  },
  emits: ['view', 'edit', 'delete', 'refresh'],
  setup(props, { emit }) {
    // Reactive data
    const searchQuery = ref('')
    const sortColumn = ref('')
    const sortDirection = ref('asc')
    const currentPage = ref(1)
    const pageSize = ref(props.initialPageSize)
    const selectedFilterColumn = ref('')
    const filterValue = ref('')
    const itemToDelete = ref(null)

    // Computed properties
    const filterableColumns = computed(() => {
      return props.columns.filter(col => col.filterable !== false)
    })

    const filteredData = computed(() => {
      let result = [...props.data]

      // Apply search
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        result = result.filter(row => {
          return props.columns.some(column => {
            const value = row[column.key]
            return value && value.toString().toLowerCase().includes(query)
          })
        })
      }

      // Apply column filter
      if (selectedFilterColumn.value && filterValue.value) {
        const filterQuery = filterValue.value.toLowerCase()
        result = result.filter(row => {
          const value = row[selectedFilterColumn.value]
          return value && value.toString().toLowerCase().includes(filterQuery)
        })
      }

      return result
    })

    const sortedData = computed(() => {
      if (!sortColumn.value) return filteredData.value

      return [...filteredData.value].sort((a, b) => {
        const aVal = a[sortColumn.value]
        const bVal = b[sortColumn.value]

        if (aVal === null || aVal === undefined) return 1
        if (bVal === null || bVal === undefined) return -1

        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return sortDirection.value === 'asc' 
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal)
        }

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return sortDirection.value === 'asc' ? aVal - bVal : bVal - aVal
        }

        return sortDirection.value === 'asc' 
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal))
      })
    })

    const totalPages = computed(() => {
      return Math.ceil(sortedData.value.length / pageSize.value)
    })

    const paginatedData = computed(() => {
      const start = (currentPage.value - 1) * pageSize.value
      const end = start + pageSize.value
      return sortedData.value.slice(start, end)
    })

    const startIndex = computed(() => {
      return (currentPage.value - 1) * pageSize.value
    })

    const endIndex = computed(() => {
      return Math.min(startIndex.value + pageSize.value, filteredData.value.length)
    })

    const visiblePages = computed(() => {
      const pages = []
      const total = totalPages.value
      const current = currentPage.value
      
      let start = Math.max(1, current - 2)
      let end = Math.min(total, current + 2)
      
      if (end - start < 4) {
        if (start === 1) {
          end = Math.min(total, start + 4)
        } else {
          start = Math.max(1, end - 4)
        }
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    })

    // Methods
    const handleSearch = () => {
      currentPage.value = 1
    }

    const handleSort = (columnKey) => {
      if (sortColumn.value === columnKey) {
        sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
      } else {
        sortColumn.value = columnKey
        sortDirection.value = 'asc'
      }
      currentPage.value = 1
    }

    const handleFilter = () => {
      currentPage.value = 1
    }

    const handleFilterChange = () => {
      filterValue.value = ''
      currentPage.value = 1
    }

    const goToPage = (page) => {
      if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page
      }
    }

    const handlePageSizeChange = () => {
      currentPage.value = 1
    }

    const getRowKey = (row, index) => {
      return row[props.rowKey] || index
    }

    const confirmDelete = (row) => {
      itemToDelete.value = row
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'))
      modal.show()
    }

    const confirmDeleteAction = () => {
      if (itemToDelete.value) {
        emit('delete', itemToDelete.value)
        itemToDelete.value = null
        const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'))
        modal.hide()
      }
    }

    const formatDate = (date) => {
      if (!date) return ''
      return new Date(date).toLocaleDateString()
    }

    const formatCurrency = (value) => {
      if (value === null || value === undefined) return ''
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(value)
    }

    const formatNumber = (value) => {
      if (value === null || value === undefined) return ''
      return new Intl.NumberFormat('en-US').format(value)
    }

    const exportToCSV = () => {
      const csvContent = generateCSV(sortedData.value)
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      saveAs(blob, `table-data-${new Date().toISOString().split('T')[0]}.csv`)
    }

    const exportToExcel = () => {
      const worksheet = XLSX.utils.json_to_sheet(sortedData.value)
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data')
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
      const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
      saveAs(blob, `table-data-${new Date().toISOString().split('T')[0]}.xlsx`)
    }

    const generateCSV = (data) => {
      if (!data.length) return ''
      
      const headers = props.columns.map(col => col.label).join(',')
      const rows = data.map(row => 
        props.columns.map(col => {
          const value = row[col.key]
          return typeof value === 'string' && value.includes(',') 
            ? `"${value}"` 
            : value
        }).join(',')
      )
      
      return [headers, ...rows].join('\n')
    }

    // Watch for data changes
    watch(() => props.data, () => {
      currentPage.value = 1
    })

    onMounted(() => {
      // Initialize Bootstrap modals if not already loaded
      if (typeof window !== 'undefined' && !window.bootstrap) {
        const script = document.createElement('script')
        script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js'
        document.head.appendChild(script)
      }
    })

    return {
      searchQuery,
      sortColumn,
      sortDirection,
      currentPage,
      pageSize,
      selectedFilterColumn,
      filterValue,
      filterableColumns,
      filteredData,
      sortedData,
      totalPages,
      paginatedData,
      startIndex,
      endIndex,
      visiblePages,
      handleSearch,
      handleSort,
      handleFilter,
      handleFilterChange,
      goToPage,
      handlePageSizeChange,
      getRowKey,
      confirmDelete,
      confirmDeleteAction,
      formatDate,
      formatCurrency,
      formatNumber,
      exportToCSV,
      exportToExcel
    }
  }
}
</script>

<style scoped>
.interactive-table-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}

.table-controls {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #dee2e6;
}

.sortable {
  user-select: none;
}

.sort-indicators {
  display: flex;
  flex-direction: column;
  margin-left: 0.5rem;
}

.sort-indicators i {
  font-size: 0.7rem;
  line-height: 0.5;
  opacity: 0.3;
}

.sort-indicators i.text-primary {
  opacity: 1;
}

.table th {
  border-top: none;
  font-weight: 600;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table td {
  vertical-align: middle;
  font-size: 0.9rem;
}

.table-hover tbody tr:hover {
  background-color: rgba(0, 123, 255, 0.05);
}

.pagination {
  margin-bottom: 0;
}

.page-link {
  border-radius: 4px;
  margin: 0 2px;
  border: 1px solid #dee2e6;
}

.page-item.active .page-link {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.btn-group-sm .btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
}

@media (max-width: 768px) {
  .table-controls .row > div {
    margin-bottom: 0.5rem;
  }
  
  .table-controls .text-end {
    text-align: left !important;
  }
  
  .btn-group {
    flex-wrap: wrap;
  }
}
</style>

