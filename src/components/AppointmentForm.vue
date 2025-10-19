<template>
  <div class="appointment-form">
    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">
          <i class="fas fa-calendar-plus me-2"></i>
          Book New Appointment
        </h5>
      </div>
      <div class="card-body">
        <form @submit.prevent="handleSubmit" novalidate>
          <!-- Student Information -->
          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label for="studentName" class="form-label">
                  Student Name <span class="text-danger">*</span>
                </label>
                <input
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.studentName, 'is-valid': !errors.studentName && form.studentName }"
                  id="studentName"
                  v-model="form.studentName"
                  @blur="validateStudentName"
                  @input="clearError('studentName')"
                  placeholder="Enter your full name"
                  required
                />
                <div v-if="errors.studentName" class="invalid-feedback">
                  {{ errors.studentName }}
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3">
                <label for="studentEmail" class="form-label">
                  Email Address <span class="text-danger">*</span>
                </label>
                <input
                  type="email"
                  class="form-control"
                  :class="{ 'is-invalid': errors.studentEmail, 'is-valid': !errors.studentEmail && form.studentEmail }"
                  id="studentEmail"
                  v-model="form.studentEmail"
                  @blur="validateStudentEmail"
                  @input="clearError('studentEmail')"
                  placeholder="Enter your email"
                  required
                />
                <div v-if="errors.studentEmail" class="invalid-feedback">
                  {{ errors.studentEmail }}
                </div>
              </div>
            </div>
          </div>

          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label for="studentPhone" class="form-label">Phone Number</label>
                <input
                  type="tel"
                  class="form-control"
                  id="studentPhone"
                  v-model="form.studentPhone"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3">
                <label for="studentId" class="form-label">Student ID</label>
                <input
                  type="text"
                  class="form-control"
                  id="studentId"
                  v-model="form.studentId"
                  placeholder="STU123456"
                />
              </div>
            </div>
          </div>

          <!-- Counselor Selection -->
          <div class="mb-3">
            <label for="counselorId" class="form-label">
              Select Counselor <span class="text-danger">*</span>
            </label>
            <select
              class="form-select"
              :class="{ 'is-invalid': errors.counselorId, 'is-valid': !errors.counselorId && form.counselorId }"
              id="counselorId"
              v-model="form.counselorId"
              @change="onCounselorChange"
              required
            >
              <option value="">Choose a counselor</option>
              <option v-for="counselor in counselors" :key="counselor.id" :value="counselor.id">
                {{ counselor.name }} - {{ counselor.specialization }}
              </option>
            </select>
            <div v-if="errors.counselorId" class="invalid-feedback">
              {{ errors.counselorId }}
            </div>
          </div>

          <!-- Counselor Info -->
          <div v-if="selectedCounselor" class="counselor-info mb-3">
            <div class="card bg-light">
              <div class="card-body">
                <div class="row align-items-center">
                  <div class="col-md-2 text-center">
                    <div class="counselor-avatar">
                      {{ selectedCounselor.avatar }}
                    </div>
                  </div>
                  <div class="col-md-10">
                    <h6 class="mb-1">{{ selectedCounselor.name }}</h6>
                    <p class="mb-1 text-muted">{{ selectedCounselor.specialization }}</p>
                    <div class="counselor-details">
                      <small class="text-muted">
                        <i class="fas fa-star text-warning me-1"></i>
                        {{ selectedCounselor.rating }} | 
                        <i class="fas fa-clock me-1"></i>
                        {{ selectedCounselor.experience }} | 
                        <i class="fas fa-map-marker-alt me-1"></i>
                        {{ selectedCounselor.location }}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Session Type -->
          <div class="mb-3">
            <label for="sessionType" class="form-label">
              Session Type <span class="text-danger">*</span>
            </label>
            <select
              class="form-select"
              :class="{ 'is-invalid': errors.sessionType, 'is-valid': !errors.sessionType && form.sessionType }"
              id="sessionType"
              v-model="form.sessionType"
              required
            >
              <option value="">Choose session type</option>
              <option v-for="type in sessionTypes" :key="type" :value="type">
                {{ type }}
              </option>
            </select>
            <div v-if="errors.sessionType" class="invalid-feedback">
              {{ errors.sessionType }}
            </div>
          </div>

          <!-- Date and Time Selection -->
          <div class="row">
            <div class="col-md-6">
              <div class="mb-3">
                <label for="appointmentDate" class="form-label">
                  Appointment Date <span class="text-danger">*</span>
                </label>
                <input
                  type="date"
                  class="form-control"
                  :class="{ 'is-invalid': errors.appointmentDate, 'is-valid': !errors.appointmentDate && form.appointmentDate }"
                  id="appointmentDate"
                  v-model="form.appointmentDate"
                  @change="onDateChange"
                  :min="minDate"
                  :max="maxDate"
                  required
                />
                <div v-if="errors.appointmentDate" class="invalid-feedback">
                  {{ errors.appointmentDate }}
                </div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3">
                <label for="appointmentTime" class="form-label">
                  Appointment Time <span class="text-danger">*</span>
                </label>
                <select
                  class="form-select"
                  :class="{ 'is-invalid': errors.appointmentTime, 'is-valid': !errors.appointmentTime && form.appointmentTime }"
                  id="appointmentTime"
                  v-model="form.appointmentTime"
                  :disabled="!availableTimeSlots.length"
                  required
                >
                  <option value="">Choose time slot</option>
                  <option v-for="slot in availableTimeSlots" :key="slot" :value="slot">
                    {{ slot }}
                  </option>
                </select>
                <div v-if="errors.appointmentTime" class="invalid-feedback">
                  {{ errors.appointmentTime }}
                </div>
                <div v-if="!availableTimeSlots.length && form.counselorId && form.appointmentDate" class="form-text text-warning">
                  No available time slots for this counselor on the selected date
                </div>
              </div>
            </div>
          </div>

          <!-- Duration -->
          <div class="mb-3">
            <label for="duration" class="form-label">Session Duration</label>
            <select class="form-select" id="duration" v-model="form.duration">
              <option value="50">50 minutes (Standard)</option>
              <option value="30">30 minutes (Brief)</option>
              <option value="90">90 minutes (Extended)</option>
            </select>
          </div>

          <!-- Notes -->
          <div class="mb-3">
            <label for="notes" class="form-label">Additional Notes</label>
            <textarea
              class="form-control"
              id="notes"
              v-model="form.notes"
              rows="3"
              placeholder="Please describe what you'd like to discuss or any specific concerns..."
            ></textarea>
            <div class="form-text">
              This information helps your counselor prepare for the session
            </div>
          </div>

          <!-- Emergency Contact -->
          <div class="mb-3">
            <div class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                id="emergencyContact"
                v-model="form.emergencyContact"
              />
              <label class="form-check-label" for="emergencyContact">
                This is an emergency appointment
              </label>
            </div>
            <div class="form-text">
              Emergency appointments are prioritized and may have different availability
            </div>
          </div>

          <!-- Form Actions -->
          <div class="d-flex justify-content-between">
            <button type="button" class="btn btn-secondary" @click="resetForm">
              <i class="fas fa-undo me-2"></i>
              Reset Form
            </button>
            <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
              <i class="fas fa-calendar-check me-2" :class="{ 'fa-spin': isSubmitting }"></i>
              {{ isSubmitting ? 'Booking...' : 'Book Appointment' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import AppointmentService from '@/services/appointmentService'

export default {
  name: 'AppointmentForm',
  emits: ['appointment-created', 'form-reset'],
  setup(props, { emit }) {
    const isSubmitting = ref(false)
    const counselors = ref([])
    const sessionTypes = ref([])
    const availableTimeSlots = ref([])
    
    const form = ref({
      studentName: '',
      studentEmail: '',
      studentPhone: '',
      studentId: '',
      counselorId: '',
      sessionType: '',
      appointmentDate: '',
      appointmentTime: '',
      duration: '50',
      notes: '',
      emergencyContact: false
    })

    const errors = ref({})

    // Computed properties
    const selectedCounselor = computed(() => {
      return counselors.value.find(c => c.id === parseInt(form.value.counselorId))
    })

    const minDate = computed(() => {
      const today = new Date()
      return today.toISOString().split('T')[0]
    })

    const maxDate = computed(() => {
      const maxDate = new Date()
      maxDate.setDate(maxDate.getDate() + 30) // 30 days in advance
      return maxDate.toISOString().split('T')[0]
    })

    // Methods
    const loadData = () => {
      counselors.value = AppointmentService.getAllCounselors()
      sessionTypes.value = AppointmentService.getSessionTypes()
    }

    const validateStudentName = () => {
      if (!form.value.studentName.trim()) {
        errors.value.studentName = 'Student name is required'
      } else if (form.value.studentName.trim().length < 2) {
        errors.value.studentName = 'Name must be at least 2 characters'
      } else {
        delete errors.value.studentName
      }
    }

    const validateStudentEmail = () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!form.value.studentEmail.trim()) {
        errors.value.studentEmail = 'Email address is required'
      } else if (!emailRegex.test(form.value.studentEmail)) {
        errors.value.studentEmail = 'Please enter a valid email address'
      } else {
        delete errors.value.studentEmail
      }
    }

    const clearError = (field) => {
      delete errors.value[field]
    }

    const onCounselorChange = () => {
      form.value.sessionType = ''
      form.value.appointmentDate = ''
      form.value.appointmentTime = ''
      availableTimeSlots.value = []
    }

    const onDateChange = () => {
      form.value.appointmentTime = ''
      if (form.value.counselorId && form.value.appointmentDate) {
        const selectedDate = new Date(form.value.appointmentDate)
        availableTimeSlots.value = AppointmentService.getAvailableTimeSlots(
          parseInt(form.value.counselorId),
          selectedDate
        )
      }
    }

    const validateForm = () => {
      const newErrors = {}
      
      if (!form.value.studentName.trim()) {
        newErrors.studentName = 'Student name is required'
      }
      
      if (!form.value.studentEmail.trim()) {
        newErrors.studentEmail = 'Email address is required'
      }
      
      if (!form.value.counselorId) {
        newErrors.counselorId = 'Please select a counselor'
      }
      
      if (!form.value.sessionType) {
        newErrors.sessionType = 'Please select a session type'
      }
      
      if (!form.value.appointmentDate) {
        newErrors.appointmentDate = 'Please select an appointment date'
      }
      
      if (!form.value.appointmentTime) {
        newErrors.appointmentTime = 'Please select an appointment time'
      }

      errors.value = newErrors
      return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
      if (!validateForm()) {
        return
      }

      isSubmitting.value = true

      try {
        // Create appointment data
        const appointmentData = {
          studentName: form.value.studentName.trim(),
          studentEmail: form.value.studentEmail.trim(),
          studentPhone: form.value.studentPhone.trim(),
          studentId: form.value.studentId.trim(),
          counselorId: parseInt(form.value.counselorId),
          counselorName: selectedCounselor.value.name,
          sessionType: form.value.sessionType,
          appointmentDate: form.value.appointmentDate,
          appointmentTime: form.value.appointmentTime,
          duration: parseInt(form.value.duration),
          notes: form.value.notes.trim(),
          emergencyContact: form.value.emergencyContact,
          location: selectedCounselor.value.location
        }

        // Calculate start and end times
        const startTime = new Date(`${appointmentData.appointmentDate}T${appointmentData.appointmentTime}:00`)
        const endTime = new Date(startTime)
        endTime.setMinutes(endTime.getMinutes() + appointmentData.duration)

        appointmentData.start = startTime.toISOString()
        appointmentData.end = endTime.toISOString()

        // Create appointment with conflict detection
        const newAppointment = AppointmentService.createAppointment(appointmentData)

        // Emit success event
        emit('appointment-created', newAppointment)

        // Reset form
        resetForm()

        // Show success message
        alert('Appointment booked successfully! You will receive a confirmation email shortly.')

      } catch (error) {
        console.error('Error creating appointment:', error)
        
        // Handle validation errors
        if (error.message.includes('Validation failed:')) {
          const errorMessage = error.message.replace('Validation failed: ', '')
          alert(`Booking failed: ${errorMessage}`)
        } else {
          alert('Failed to book appointment. Please try again.')
        }
      } finally {
        isSubmitting.value = false
      }
    }

    const resetForm = () => {
      form.value = {
        studentName: '',
        studentEmail: '',
        studentPhone: '',
        studentId: '',
        counselorId: '',
        sessionType: '',
        appointmentDate: '',
        appointmentTime: '',
        duration: '50',
        notes: '',
        emergencyContact: false
      }
      errors.value = {}
      availableTimeSlots.value = []
      emit('form-reset')
    }

    onMounted(() => {
      loadData()
    })

    return {
      isSubmitting,
      counselors,
      sessionTypes,
      availableTimeSlots,
      form,
      errors,
      selectedCounselor,
      minDate,
      maxDate,
      validateStudentName,
      validateStudentEmail,
      clearError,
      onCounselorChange,
      onDateChange,
      handleSubmit,
      resetForm
    }
  }
}
</script>

<style scoped>
.appointment-form {
  max-width: 800px;
  margin: 0 auto;
}

.counselor-info {
  margin-top: 15px;
}

.counselor-avatar {
  font-size: 2rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 50%;
  margin: 0 auto;
}

.counselor-details {
  margin-top: 5px;
}

.form-check-input:checked {
  background-color: #dc3545;
  border-color: #dc3545;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
}

.btn-secondary {
  background: #6c757d;
  border: none;
}

.btn-secondary:hover {
  background: #5a6268;
}

.fa-spin {
  animation: fa-spin 1s infinite linear;
}

@keyframes fa-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Responsive design */
@media (max-width: 768px) {
  .appointment-form {
    margin: 0 15px;
  }
  
  .counselor-info .row {
    text-align: center;
  }
  
  .counselor-avatar {
    margin-bottom: 10px;
  }
}
</style>
