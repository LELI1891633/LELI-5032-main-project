<template>
  <div class="appointment-calendar">
    <div class="calendar-header">
      <div class="row align-items-center">
        <div class="col-md-6">
          <h4 class="mb-0">
            <i class="fas fa-calendar-alt me-2"></i>
            Appointment Calendar
          </h4>
          <p class="text-muted mb-0">View and manage counseling appointments</p>
        </div>
        <div class="col-md-6 text-end">
          <div class="calendar-controls">
            <button class="btn btn-outline-primary btn-sm me-2" @click="showToday">
              <i class="fas fa-home me-1"></i>
              Today
            </button>
            <button class="btn btn-outline-secondary btn-sm me-2" @click="toggleView">
              <i class="fas fa-calendar-week me-1"></i>
              {{ currentView === 'dayGridMonth' ? 'Week View' : 'Month View' }}
            </button>
            <button class="btn btn-primary btn-sm" @click="showBookingForm">
              <i class="fas fa-plus me-1"></i>
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Calendar Filters -->
    <div class="calendar-filters">
      <div class="row">
        <div class="col-md-3">
          <label for="counselorFilter" class="form-label">Filter by Counselor</label>
          <select id="counselorFilter" class="form-select form-select-sm" v-model="selectedCounselor" @change="filterAppointments">
            <option value="">All Counselors</option>
            <option v-for="counselor in counselors" :key="counselor.id" :value="counselor.id">
              {{ counselor.name }}
            </option>
          </select>
        </div>
        <div class="col-md-3">
          <label for="statusFilter" class="form-label">Filter by Status</label>
          <select id="statusFilter" class="form-select form-select-sm" v-model="selectedStatus" @change="filterAppointments">
            <option value="">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        <div class="col-md-3">
          <label for="sessionTypeFilter" class="form-label">Filter by Session Type</label>
          <select id="sessionTypeFilter" class="form-select form-select-sm" v-model="selectedSessionType" @change="filterAppointments">
            <option value="">All Session Types</option>
            <option v-for="type in sessionTypes" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
        </div>
        <div class="col-md-3">
          <label for="searchFilter" class="form-label">Search</label>
          <input
            type="text"
            id="searchFilter"
            class="form-control form-control-sm"
            v-model="searchQuery"
            @input="filterAppointments"
            placeholder="Search appointments..."
          />
        </div>
      </div>
    </div>

    <!-- Calendar Container -->
    <div class="calendar-container">
      <FullCalendar
        ref="calendar"
        :options="calendarOptions"
        @dateSelect="onDateSelect"
        @eventClick="onEventClick"
        @eventDrop="onEventDrop"
        @eventResize="onEventResize"
      />
    </div>

    <!-- Appointment Details Modal -->
    <div v-if="selectedAppointment" class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-calendar-check me-2"></i>
              Appointment Details
            </h5>
            <button type="button" class="btn-close" @click="closeAppointmentModal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Student Information</h6>
                <p><strong>Name:</strong> {{ selectedAppointment.studentName }}</p>
                <p><strong>Email:</strong> {{ selectedAppointment.studentEmail }}</p>
                <p v-if="selectedAppointment.extendedProps?.student?.phone">
                  <strong>Phone:</strong> {{ selectedAppointment.extendedProps.student.phone }}
                </p>
                <p v-if="selectedAppointment.extendedProps?.student?.studentId">
                  <strong>Student ID:</strong> {{ selectedAppointment.extendedProps.student.studentId }}
                </p>
              </div>
              <div class="col-md-6">
                <h6>Appointment Information</h6>
                <p><strong>Counselor:</strong> {{ selectedAppointment.counselorName }}</p>
                <p><strong>Session Type:</strong> {{ selectedAppointment.sessionType }}</p>
                <p><strong>Date:</strong> {{ formatDate(selectedAppointment.start) }}</p>
                <p><strong>Time:</strong> {{ formatTime(selectedAppointment.start) }} - {{ formatTime(selectedAppointment.end) }}</p>
                <p><strong>Location:</strong> {{ selectedAppointment.location }}</p>
                <p><strong>Status:</strong> 
                  <span :class="getStatusClass(selectedAppointment.status)">
                    {{ selectedAppointment.status.charAt(0).toUpperCase() + selectedAppointment.status.slice(1) }}
                  </span>
                </p>
              </div>
            </div>
            
            <div v-if="selectedAppointment.notes" class="mt-3">
              <h6>Notes</h6>
              <p>{{ selectedAppointment.notes }}</p>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeAppointmentModal">Close</button>
            <button v-if="selectedAppointment.status === 'pending'" type="button" class="btn btn-success" @click="confirmAppointment">
              <i class="fas fa-check me-1"></i>
              Confirm
            </button>
            <button v-if="selectedAppointment.status === 'confirmed'" type="button" class="btn btn-info" @click="completeAppointment">
              <i class="fas fa-check-circle me-1"></i>
              Complete
            </button>
            <button v-if="['pending', 'confirmed'].includes(selectedAppointment.status)" type="button" class="btn btn-danger" @click="cancelAppointment">
              <i class="fas fa-times me-1"></i>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="selectedAppointment" class="modal-backdrop fade show"></div>

    <!-- Booking Form Modal -->
    <div v-if="showBookingModal" class="modal fade show d-block" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="fas fa-calendar-plus me-2"></i>
              Book New Appointment
            </h5>
            <button type="button" class="btn-close" @click="closeBookingModal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <AppointmentForm 
              @appointment-created="onAppointmentCreated"
              @form-reset="onFormReset"
            />
          </div>
        </div>
      </div>
    </div>
    <div v-if="showBookingModal" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import AppointmentForm from './AppointmentForm.vue'
import AppointmentService from '@/services/appointmentService'

export default {
  name: 'AppointmentCalendar',
  components: {
    FullCalendar,
    AppointmentForm
  },
  setup() {
    const calendar = ref(null)
    const appointments = ref([])
    const filteredAppointments = ref([])
    const counselors = ref([])
    const sessionTypes = ref([])
    const selectedAppointment = ref(null)
    const showBookingModal = ref(false)
    const currentView = ref('dayGridMonth')
    
    // Filters
    const selectedCounselor = ref('')
    const selectedStatus = ref('')
    const selectedSessionType = ref('')
    const searchQuery = ref('')

    // Calendar options
    const calendarOptions = computed(() => ({
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      initialView: currentView.value,
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      },
      events: filteredAppointments.value,
      selectable: true,
      selectMirror: true,
      dayMaxEvents: true,
      weekends: false,
      businessHours: {
        daysOfWeek: [1, 2, 3, 4, 5], // Monday - Friday
        startTime: '08:00',
        endTime: '17:00'
      },
      eventConstraint: 'businessHours', // Prevent events outside business hours
      eventOverlap: false, // Prevent overlapping events
      selectConstraint: 'businessHours', // Prevent selection outside business hours
      eventTimeFormat: {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      },
      slotMinTime: '08:00',
      slotMaxTime: '18:00',
      height: 'auto',
      eventClick: (info) => {
        selectedAppointment.value = info.event.extendedProps
      },
      dateClick: (info) => {
        // Handle date click if needed
      },
      eventAllow: (dropInfo, draggedEvent) => {
        // Prevent dropping events that would create conflicts
        const startTime = dropInfo.start
        const endTime = dropInfo.end
        
        // Check if the new time conflicts with existing appointments
        const conflicts = filteredAppointments.value.filter(event => {
          if (event.id === draggedEvent.id) return false
          
          const eventStart = new Date(event.start)
          const eventEnd = new Date(event.end)
          
          return (startTime < eventEnd && endTime > eventStart)
        })
        
        if (conflicts.length > 0) {
          alert(`Cannot reschedule: Time conflict with existing appointment(s)`)
          return false
        }
        
        return true
      },
      selectAllow: (selectInfo) => {
        // Prevent selection that would create conflicts
        const startTime = selectInfo.start
        const endTime = selectInfo.end
        
        const conflicts = filteredAppointments.value.filter(event => {
          const eventStart = new Date(event.start)
          const eventEnd = new Date(event.end)
          
          return (startTime < eventEnd && endTime > eventStart)
        })
        
        if (conflicts.length > 0) {
          alert(`Cannot book: Time conflict with existing appointment(s)`)
          return false
        }
        
        return true
      }
    }))

    // Methods
    const loadData = () => {
      appointments.value = AppointmentService.getAllAppointments()
      counselors.value = AppointmentService.getAllCounselors()
      sessionTypes.value = AppointmentService.getSessionTypes()
      filteredAppointments.value = appointments.value
    }

    const filterAppointments = () => {
      let filtered = appointments.value

      if (selectedCounselor.value) {
        filtered = filtered.filter(apt => apt.counselorId === parseInt(selectedCounselor.value))
      }

      if (selectedStatus.value) {
        filtered = filtered.filter(apt => apt.status === selectedStatus.value)
      }

      if (selectedSessionType.value) {
        filtered = filtered.filter(apt => apt.sessionType === selectedSessionType.value)
      }

      if (searchQuery.value.trim()) {
        const query = searchQuery.value.toLowerCase()
        filtered = filtered.filter(apt => 
          apt.title.toLowerCase().includes(query) ||
          apt.counselorName.toLowerCase().includes(query) ||
          apt.studentName.toLowerCase().includes(query) ||
          apt.sessionType.toLowerCase().includes(query)
        )
      }

      filteredAppointments.value = filtered
    }

    const onDateSelect = (selectInfo) => {
      // Handle date selection for booking
      showBookingModal.value = true
    }

    const onEventClick = (info) => {
      selectedAppointment.value = {
        ...info.event.extendedProps,
        id: info.event.id,
        title: info.event.title,
        start: info.event.start.toISOString(),
        end: info.event.end.toISOString(),
        status: info.event.extendedProps.status || 'pending'
      }
    }

    const onEventDrop = (info) => {
      // Handle event drop (rescheduling)
      const appointmentId = info.event.id
      const newStart = info.event.start.toISOString()
      const newEnd = info.event.end.toISOString()
      
      AppointmentService.updateAppointment(appointmentId, {
        start: newStart,
        end: newEnd
      })
    }

    const onEventResize = (info) => {
      // Handle event resize (duration change)
      const appointmentId = info.event.id
      const newEnd = info.event.end.toISOString()
      
      AppointmentService.updateAppointment(appointmentId, {
        end: newEnd
      })
    }

    const showToday = () => {
      if (calendar.value) {
        calendar.value.getApi().today()
      }
    }

    const toggleView = () => {
      currentView.value = currentView.value === 'dayGridMonth' ? 'timeGridWeek' : 'dayGridMonth'
      if (calendar.value) {
        calendar.value.getApi().changeView(currentView.value)
      }
    }

    const showBookingForm = () => {
      showBookingModal.value = true
    }

    const closeAppointmentModal = () => {
      selectedAppointment.value = null
    }

    const closeBookingModal = () => {
      showBookingModal.value = false
    }

    const onAppointmentCreated = (newAppointment) => {
      appointments.value.push(newAppointment)
      filterAppointments()
      closeBookingModal()
    }

    const onFormReset = () => {
      // Handle form reset if needed
    }

    const confirmAppointment = () => {
      if (selectedAppointment.value) {
        AppointmentService.confirmAppointment(selectedAppointment.value.id)
        loadData()
        filterAppointments()
        closeAppointmentModal()
      }
    }

    const completeAppointment = () => {
      if (selectedAppointment.value) {
        AppointmentService.completeAppointment(selectedAppointment.value.id)
        loadData()
        filterAppointments()
        closeAppointmentModal()
      }
    }

    const cancelAppointment = () => {
      if (selectedAppointment.value) {
        const reason = prompt('Please provide a reason for cancellation:')
        if (reason !== null) {
          AppointmentService.cancelAppointment(selectedAppointment.value.id, reason)
          loadData()
          filterAppointments()
          closeAppointmentModal()
        }
      }
    }

    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString()
    }

    const formatTime = (dateString) => {
      return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    const getStatusClass = (status) => {
      const classes = {
        confirmed: 'badge bg-success',
        pending: 'badge bg-warning',
        completed: 'badge bg-info',
        cancelled: 'badge bg-danger'
      }
      return classes[status] || 'badge bg-secondary'
    }

    onMounted(() => {
      loadData()
    })

    return {
      calendar,
      appointments,
      filteredAppointments,
      counselors,
      sessionTypes,
      selectedAppointment,
      showBookingModal,
      currentView,
      selectedCounselor,
      selectedStatus,
      selectedSessionType,
      searchQuery,
      calendarOptions,
      filterAppointments,
      onDateSelect,
      onEventClick,
      onEventDrop,
      onEventResize,
      showToday,
      toggleView,
      showBookingForm,
      closeAppointmentModal,
      closeBookingModal,
      onAppointmentCreated,
      onFormReset,
      confirmAppointment,
      completeAppointment,
      cancelAppointment,
      formatDate,
      formatTime,
      getStatusClass
    }
  }
}
</script>

<style scoped>
.appointment-calendar {
  background: white;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.calendar-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
}

.calendar-controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.calendar-filters {
  background: #f8f9fa;
  padding: 20px;
  border-bottom: 1px solid #dee2e6;
}

.calendar-container {
  padding: 20px;
}

/* FullCalendar custom styles */
:deep(.fc) {
  font-family: inherit;
}

:deep(.fc-toolbar-title) {
  font-size: 1.5rem;
  font-weight: 600;
}

:deep(.fc-button-primary) {
  background-color: #667eea;
  border-color: #667eea;
}

:deep(.fc-button-primary:hover) {
  background-color: #5a6fd8;
  border-color: #5a6fd8;
}

:deep(.fc-button-primary:focus) {
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

:deep(.fc-event) {
  border-radius: 4px;
  border: none;
  padding: 2px 4px;
  font-size: 0.8rem;
}

:deep(.fc-event-title) {
  font-weight: 500;
}

:deep(.fc-daygrid-event) {
  margin: 1px 0;
}

:deep(.fc-timegrid-event) {
  border-radius: 4px;
}

/* Status colors */
:deep(.fc-event[data-status="confirmed"]) {
  background-color: #28a745;
}

:deep(.fc-event[data-status="pending"]) {
  background-color: #ffc107;
  color: #000;
}

:deep(.fc-event[data-status="completed"]) {
  background-color: #17a2b8;
}

:deep(.fc-event[data-status="cancelled"]) {
  background-color: #dc3545;
}

/* Modal styles */
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}

.modal-dialog {
  margin: 1.75rem auto;
}

.modal-xl {
  max-width: 1200px;
}

/* Responsive design */
@media (max-width: 768px) {
  .calendar-header .row {
    text-align: center;
  }
  
  .calendar-controls {
    justify-content: center;
    margin-top: 15px;
  }
  
  .calendar-filters .row {
    margin-bottom: 10px;
  }
  
  .calendar-filters .col-md-3 {
    margin-bottom: 15px;
  }
  
  :deep(.fc-toolbar) {
    flex-direction: column;
    gap: 10px;
  }
  
  :deep(.fc-toolbar-chunk) {
    display: flex;
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .calendar-container {
    padding: 10px;
  }
  
  :deep(.fc-button) {
    font-size: 0.8rem;
    padding: 0.25rem 0.5rem;
  }
  
  :deep(.fc-toolbar-title) {
    font-size: 1.2rem;
  }
}
</style>
