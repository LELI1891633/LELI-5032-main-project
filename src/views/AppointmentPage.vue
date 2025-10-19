<template>
  <div class="appointment-page">
    <div class="container-fluid">
      <!-- Page Header -->
      <div class="page-header">
        <div class="row align-items-center">
          <div class="col-md-8">
            <h1 class="page-title">
              <i class="fas fa-calendar-check me-3"></i>
              Counseling Appointment System
            </h1>
            <p class="page-subtitle">
              Book and manage counseling appointments with qualified mental health professionals. 
              Schedule your session at a time that works for you.
            </p>
          </div>
          <div class="col-md-4 text-end">
            <div class="stats-cards">
              <div class="stat-card">
                <div class="stat-number">{{ statistics.total }}</div>
                <div class="stat-label">Total Appointments</div>
              </div>
              <div class="stat-card pending">
                <div class="stat-number">{{ statistics.pending }}</div>
                <div class="stat-label">Pending</div>
              </div>
              <div class="stat-card confirmed">
                <div class="stat-number">{{ statistics.confirmed }}</div>
                <div class="stat-label">Confirmed</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions">
        <div class="row">
          <div class="col-12">
            <h5 class="mb-3">
              <i class="fas fa-bolt me-2"></i>
              Quick Actions
            </h5>
            <div class="quick-action-buttons">
              <button class="btn btn-primary" @click="showBookingForm">
                <i class="fas fa-calendar-plus me-2"></i>
                Book New Appointment
              </button>
              <button class="btn btn-success" @click="showTodayAppointments">
                <i class="fas fa-calendar-day me-2"></i>
                Today's Appointments
              </button>
              <button class="btn btn-info" @click="showPendingAppointments">
                <i class="fas fa-clock me-2"></i>
                Pending Approvals
              </button>
              <button class="btn btn-warning" @click="showEmergencyAppointments">
                <i class="fas fa-exclamation-triangle me-2"></i>
                Emergency Slots
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="main-content">
        <AppointmentCalendar />
      </div>

      <!-- Counselor Information -->
      <div class="counselor-info-section">
        <div class="row">
          <div class="col-12">
            <h5 class="mb-3">
              <i class="fas fa-user-md me-2"></i>
              Our Counseling Team
            </h5>
            <div class="row">
              <div v-for="counselor in counselors" :key="counselor.id" class="col-md-6 col-lg-3 mb-4">
                <div class="counselor-card">
                  <div class="counselor-avatar">
                    {{ counselor.avatar }}
                  </div>
                  <div class="counselor-info">
                    <h6 class="counselor-name">{{ counselor.name }}</h6>
                    <p class="counselor-specialization">{{ counselor.specialization }}</p>
                    <div class="counselor-details">
                      <div class="rating">
                        <i class="fas fa-star text-warning"></i>
                        <span>{{ counselor.rating }}</span>
                      </div>
                      <div class="experience">
                        <i class="fas fa-clock text-info"></i>
                        <span>{{ counselor.experience }}</span>
                      </div>
                    </div>
                    <div class="counselor-services">
                      <span 
                        v-for="service in counselor.sessionTypes.slice(0, 2)" 
                        :key="service"
                        class="service-tag"
                      >
                        {{ service }}
                      </span>
                    </div>
                    <button class="btn btn-outline-primary btn-sm w-100 mt-2" @click="bookWithCounselor(counselor)">
                      Book with {{ counselor.name.split(' ')[0] }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Help Section -->
      <div class="help-section">
        <div class="row">
          <div class="col-md-6">
            <div class="help-card">
              <div class="help-icon">
                <i class="fas fa-question-circle"></i>
              </div>
              <div class="help-content">
                <h6>How to Book an Appointment</h6>
                <ol>
                  <li>Click "Book New Appointment" button</li>
                  <li>Fill in your personal information</li>
                  <li>Select a counselor and session type</li>
                  <li>Choose your preferred date and time</li>
                  <li>Add any additional notes</li>
                  <li>Submit your booking request</li>
                </ol>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="help-card">
              <div class="help-icon emergency">
                <i class="fas fa-phone"></i>
              </div>
              <div class="help-content">
                <h6>Need Immediate Help?</h6>
                <p>If you're in crisis, don't wait for an appointment:</p>
                <div class="emergency-contacts">
                  <a href="tel:988" class="btn btn-danger btn-sm me-2">
                    <i class="fas fa-phone me-1"></i>
                    988 Crisis Line
                  </a>
                  <a href="tel:911" class="btn btn-danger btn-sm">
                    <i class="fas fa-phone me-1"></i>
                    911 Emergency
                  </a>
                </div>
                <p class="mt-2 mb-0">
                  <small class="text-muted">
                    Emergency appointments are available for urgent situations
                  </small>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import AppointmentCalendar from '@/components/AppointmentCalendar.vue'
import AppointmentService from '@/services/appointmentService'

export default {
  name: 'AppointmentPage',
  components: {
    AppointmentCalendar
  },
  setup() {
    const statistics = ref({
      total: 0,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
      counselors: 0
    })
    const counselors = ref([])

    const loadData = () => {
      statistics.value = AppointmentService.getStatistics()
      counselors.value = AppointmentService.getAllCounselors()
    }

    const showBookingForm = () => {
      // This would trigger the calendar component to show booking form
      console.log('Show booking form')
    }

    const showTodayAppointments = () => {
      console.log('Show today appointments')
    }

    const showPendingAppointments = () => {
      console.log('Show pending appointments')
    }

    const showEmergencyAppointments = () => {
      console.log('Show emergency appointments')
    }

    const bookWithCounselor = (counselor) => {
      console.log('Book with counselor:', counselor.name)
    }

    onMounted(() => {
      loadData()
    })

    return {
      statistics,
      counselors,
      showBookingForm,
      showTodayAppointments,
      showPendingAppointments,
      showEmergencyAppointments,
      bookWithCounselor
    }
  }
}
</script>

<style scoped>
.appointment-page {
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

.stats-cards {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

.stat-card {
  background: rgba(255, 255, 255, 0.2);
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  min-width: 80px;
}

.stat-card.pending {
  background: rgba(255, 193, 7, 0.3);
  border-color: rgba(255, 193, 7, 0.5);
}

.stat-card.confirmed {
  background: rgba(40, 167, 69, 0.3);
  border-color: rgba(40, 167, 69, 0.5);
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

.quick-actions {
  background: white;
  padding: 30px 0;
  border-bottom: 1px solid #dee2e6;
}

.quick-action-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.quick-action-buttons .btn {
  padding: 12px 20px;
  border-radius: 25px;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.quick-action-buttons .btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.main-content {
  background: white;
  margin: 20px 0;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.counselor-info-section {
  background: white;
  padding: 40px 0;
  margin: 20px 0;
  border-radius: 15px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.counselor-card {
  background: #f8f9fa;
  border-radius: 15px;
  padding: 20px;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.counselor-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.counselor-avatar {
  font-size: 3rem;
  margin-bottom: 15px;
}

.counselor-name {
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
}

.counselor-specialization {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 15px;
}

.counselor-details {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 15px;
}

.rating,
.experience {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.8rem;
  color: #666;
}

.counselor-services {
  margin-bottom: 15px;
}

.service-tag {
  display: inline-block;
  background: #e9ecef;
  color: #495057;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 0.7rem;
  margin: 2px;
}

.help-section {
  background: #f8f9fa;
  padding: 40px 0;
}

.help-card {
  background: white;
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  display: flex;
  align-items: flex-start;
  gap: 20px;
  height: 100%;
}

.help-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #e3f2fd;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2196f3;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.help-icon.emergency {
  background: #ffebee;
  color: #f44336;
}

.help-content h6 {
  color: #333;
  margin-bottom: 15px;
  font-weight: 600;
}

.help-content ol {
  margin: 0;
  padding-left: 20px;
}

.help-content li {
  margin-bottom: 8px;
  color: #666;
}

.help-content p {
  color: #666;
  margin-bottom: 15px;
}

.emergency-contacts {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.emergency-contacts .btn {
  border-radius: 20px;
  font-weight: 600;
}

/* Responsive design */
@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .stats-cards {
    justify-content: center;
    margin-top: 20px;
  }
  
  .stat-card {
    padding: 12px;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .quick-action-buttons {
    justify-content: center;
  }
  
  .quick-action-buttons .btn {
    flex: 1;
    min-width: 150px;
  }
  
  .help-card {
    flex-direction: column;
    text-align: center;
  }
  
  .help-icon {
    align-self: center;
  }
  
  .emergency-contacts {
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .page-header {
    padding: 30px 0;
  }
  
  .page-title {
    font-size: 1.8rem;
  }
  
  .stats-cards {
    flex-direction: column;
    gap: 10px;
  }
  
  .quick-action-buttons {
    flex-direction: column;
  }
  
  .quick-action-buttons .btn {
    width: 100%;
  }
}
</style>
