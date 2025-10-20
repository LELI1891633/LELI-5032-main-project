<template>
  <div class="datatables-container">
    <div class="row mb-3">
      <div class="col-md-6">
        <h4>{{ title }}</h4>
      </div>
      <div class="col-md-6 text-end">
        <div class="btn-group" role="group">
          <button class="btn btn-success" @click="exportToCSV" :disabled="isExporting">
            <i class="fas fa-file-csv" :class="{ 'fa-spin': isExporting }"></i>
            Export CSV
          </button>
          <button class="btn btn-danger" @click="exportToPDF" :disabled="isExporting">
            <i class="fas fa-file-pdf" :class="{ 'fa-spin': isExporting }"></i>
            Export PDF
          </button>
          <button class="btn btn-primary" @click="refreshData">
            <i class="fas fa-sync-alt"></i> Refresh
          </button>
        </div>
      </div>
    </div>
    
    <div class="table-responsive">
      <table id="dataTable" class="table table-striped table-hover">
        <thead>
          <tr>
            <th v-for="column in columns" :key="column.data">
              {{ column.title }}
            </th>
          </tr>
        </thead>
        <tbody>
          <!-- Data will be loaded by DataTables -->
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import $ from 'jquery'
import 'datatables.net'
import 'datatables.net-dt'
import ExportService from '@/services/exportService'

export default {
  name: 'DataTablesComponent',
  props: {
    title: {
      type: String,
      default: 'Data Table'
    },
    data: {
      type: Array,
      required: true
    },
    columns: {
      type: Array,
      required: true
    },
    pageSize: {
      type: Number,
      default: 10
    }
  },
  data() {
    return {
      dataTable: null,
      isExporting: false
    }
  },
  mounted() {
    this.initDataTable()
  },
  beforeUnmount() {
    if (this.dataTable) {
      this.dataTable.destroy()
    }
  },
  watch: {
    data: {
      handler() {
        this.refreshData()
      },
      deep: true
    }
    ,
    columns: {
      handler() {
        // Rebuild DataTable when columns structure changes
        this.rebuildDataTable()
      },
      deep: true
    }
  },
  methods: {
    initDataTable() {
      const self = this
      
      this.dataTable = $('#dataTable').DataTable({
        data: this.data,
        columns: this.columns,
        pageLength: this.pageSize,
        lengthMenu: [[10], [10]],
        responsive: true,
        language: {
          search: "Search:",
          lengthMenu: "Show _MENU_ entries",
          info: "Showing _START_ to _END_ of _TOTAL_ entries",
          infoEmpty: "Showing 0 to 0 of 0 entries",
          infoFiltered: "(filtered from _MAX_ total entries)",
          paginate: {
            first: "First",
            last: "Last",
            next: "Next",
            previous: "Previous"
          }
        },
        dom: 'Bfrtip',
        buttons: [
          {
            extend: 'csv',
            text: 'Export CSV',
            className: 'btn btn-sm btn-success'
          },
          {
            extend: 'excel',
            text: 'Export Excel',
            className: 'btn btn-sm btn-info'
          }
        ],
        order: [[0, 'asc']],
        columnDefs: [
          {
            targets: '_all',
            className: 'text-center'
          }
        ]
      })
    },
    
    refreshData() {
      if (this.dataTable) {
        this.dataTable.clear()
        this.dataTable.rows.add(this.data)
        this.dataTable.draw()
      }
    },

    rebuildDataTable() {
      if (this.dataTable) {
        this.dataTable.destroy()
        this.dataTable = null
      }
      // Recreate table after DOM updates
      this.$nextTick(() => {
        this.initDataTable()
      })
    },

    async exportToCSV() {
      this.isExporting = true
      try {
        const result = ExportService.exportToCSV(this.data, `${this.title.toLowerCase().replace(/\s+/g, '-')}.csv`)
        if (result.success) {
          this.$emit('export-success', { type: 'CSV', filename: result.filename })
        } else {
          this.$emit('export-error', { type: 'CSV', error: result.error })
        }
      } catch (error) {
        this.$emit('export-error', { type: 'CSV', error: error.message })
      } finally {
        this.isExporting = false
      }
    },

    async exportToPDF() {
      this.isExporting = true
      try {
        const result = ExportService.exportToPDF(this.data, `${this.title.toLowerCase().replace(/\s+/g, '-')}.pdf`, this.title)
        if (result.success) {
          this.$emit('export-success', { type: 'PDF', filename: result.filename })
        } else {
          this.$emit('export-error', { type: 'PDF', error: result.error })
        }
      } catch (error) {
        this.$emit('export-error', { type: 'PDF', error: error.message })
      } finally {
        this.isExporting = false
      }
    }
  }
}
</script>

<style scoped>
/* DataTables CSS */
:deep(.dataTables_wrapper) {
  font-family: Arial, sans-serif;
}

:deep(.dataTables_wrapper .dataTables_length),
:deep(.dataTables_wrapper .dataTables_filter),
:deep(.dataTables_wrapper .dataTables_info),
:deep(.dataTables_wrapper .dataTables_paginate) {
  margin: 10px 0;
}

:deep(.dataTables_wrapper .dataTables_filter input) {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 5px 10px;
  margin-left: 5px;
}

:deep(.dataTables_wrapper .dataTables_length select) {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 5px;
  margin: 0 5px;
}

:deep(.dataTables_wrapper .dataTables_paginate .paginate_button) {
  border: 1px solid #ddd;
  border-radius: 4px;
  margin: 0 2px;
  padding: 5px 10px;
  cursor: pointer;
}

:deep(.dataTables_wrapper .dataTables_paginate .paginate_button.current) {
  background-color: #667eea;
  color: white;
  border-color: #667eea;
}

:deep(.dataTables_wrapper .dataTables_paginate .paginate_button:hover) {
  background-color: #5a6fd8;
  color: white;
  border-color: #5a6fd8;
}

.datatables-container {
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.table {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.table thead th {
  background-color: #667eea;
  color: white;
  border: none;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.875rem;
  letter-spacing: 0.5px;
}

.table tbody tr:hover {
  background-color: #f8f9fa;
}

.dataTables_wrapper .dataTables_length,
.dataTables_wrapper .dataTables_filter,
.dataTables_wrapper .dataTables_info,
.dataTables_wrapper .dataTables_paginate {
  margin: 10px 0;
}

.dataTables_wrapper .dataTables_filter input {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 5px 10px;
  margin-left: 5px;
}

.dataTables_wrapper .dataTables_length select {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 5px;
  margin: 0 5px;
}

.dataTables_wrapper .dataTables_paginate .paginate_button {
  border: 1px solid #ddd;
  border-radius: 4px;
  margin: 0 2px;
  padding: 5px 10px;
}

.dataTables_wrapper .dataTables_paginate .paginate_button.current {
  background-color: #667eea;
  color: white;
  border-color: #667eea;
}

.btn {
  border-radius: 4px;
  font-weight: 500;
}

.btn-primary {
  background-color: #667eea;
  border-color: #667eea;
}

.btn-primary:hover {
  background-color: #5a6fd8;
  border-color: #5a6fd8;
}
</style>
