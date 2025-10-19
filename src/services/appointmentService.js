class AppointmentService {
  constructor() {
    this.counselors = this.generateMockCounselors()
    this.timeSlots = this.generateTimeSlots()
    this.appointments = this.generateMockAppointments()
  }

  // Generate mock counselors data
  generateMockCounselors() {
    return [
      {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialization: "Anxiety & Depression",
        experience: "8 years",
        rating: 4.9,
        avatar: "👩‍⚕️",
        bio: "Specialized in helping young adults with anxiety and depression. Uses CBT and mindfulness techniques.",
        availability: {
          monday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          tuesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          wednesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          thursday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          friday: ["09:00", "10:00", "11:00", "14:00", "15:00"]
        },
        sessionTypes: ["Individual Therapy", "Group Therapy", "Crisis Support"],
        languages: ["English", "Spanish"],
        location: "Room 101, Counseling Center"
      },
      {
        id: 2,
        name: "Dr. Michael Chen",
        specialization: "Academic Stress & Career Counseling",
        experience: "6 years",
        rating: 4.8,
        avatar: "👨‍⚕️",
        bio: "Expert in academic stress management and career guidance for students. Focuses on practical solutions.",
        availability: {
          monday: ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
          tuesday: ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
          wednesday: ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
          thursday: ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"],
          friday: ["10:00", "11:00", "13:00", "14:00", "15:00"]
        },
        sessionTypes: ["Individual Therapy", "Career Counseling", "Study Skills"],
        languages: ["English", "Mandarin"],
        location: "Room 102, Counseling Center"
      },
      {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialization: "Relationship & Family Issues",
        experience: "10 years",
        rating: 4.9,
        avatar: "👩‍⚕️",
        bio: "Specialized in relationship counseling and family therapy. Experienced with LGBTQ+ issues.",
        availability: {
          monday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          tuesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          wednesday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          thursday: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
          friday: ["09:00", "10:00", "11:00", "14:00", "15:00"]
        },
        sessionTypes: ["Individual Therapy", "Couples Therapy", "Family Therapy"],
        languages: ["English", "Spanish"],
        location: "Room 103, Counseling Center"
      },
      {
        id: 4,
        name: "Dr. James Wilson",
        specialization: "Substance Abuse & Addiction",
        experience: "12 years",
        rating: 4.7,
        avatar: "👨‍⚕️",
        bio: "Expert in substance abuse counseling and addiction recovery. Certified in addiction treatment.",
        availability: {
          monday: ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00"],
          tuesday: ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00"],
          wednesday: ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00"],
          thursday: ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00"],
          friday: ["08:00", "09:00", "10:00", "13:00", "14:00"]
        },
        sessionTypes: ["Individual Therapy", "Group Therapy", "Recovery Support"],
        languages: ["English"],
        location: "Room 104, Counseling Center"
      }
    ]
  }

  // Generate time slots
  generateTimeSlots() {
    const slots = []
    for (let hour = 8; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
        slots.push({
          value: timeString,
          label: timeString,
          disabled: false
        })
      }
    }
    return slots
  }

  // Generate mock appointments
  generateMockAppointments() {
    const appointments = []
    const today = new Date()
    
    // Generate appointments for the next 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      
      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) continue
      
      // Generate 2-4 appointments per day
      const appointmentCount = Math.floor(Math.random() * 3) + 2
      
      for (let j = 0; j < appointmentCount; j++) {
        const counselor = this.counselors[Math.floor(Math.random() * this.counselors.length)]
        const dayName = this.getDayName(date.getDay())
        const timeSlots = counselor.availability && counselor.availability[dayName]
        
        if (timeSlots && Array.isArray(timeSlots) && timeSlots.length > 0) {
          const timeSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)]
          const startTime = new Date(date)
          const [hours, minutes] = timeSlot.split(':')
          startTime.setHours(parseInt(hours), parseInt(minutes), 0, 0)
          
          const endTime = new Date(startTime)
          endTime.setMinutes(endTime.getMinutes() + 50) // 50-minute sessions
          
          const sessionTypes = ["Individual Therapy", "Group Therapy", "Crisis Support", "Career Counseling"]
          const sessionType = sessionTypes[Math.floor(Math.random() * sessionTypes.length)]
          
          const statuses = ["confirmed", "pending", "completed", "cancelled"]
          const status = statuses[Math.floor(Math.random() * statuses.length)]
          
          appointments.push({
            id: `apt_${date.getTime()}_${j}`,
            title: `${counselor.name} - ${sessionType}`,
            start: startTime.toISOString(),
            end: endTime.toISOString(),
            counselorId: counselor.id,
            counselorName: counselor.name,
            sessionType: sessionType,
            status: status,
            studentName: `Student ${j + 1}`,
            studentEmail: `student${j + 1}@university.edu`,
            notes: `Session notes for ${sessionType}`,
            location: counselor.location,
            color: this.getStatusColor(status),
            allDay: false,
            extendedProps: {
              counselor: counselor,
              student: {
                name: `Student ${j + 1}`,
                email: `student${j + 1}@university.edu`,
                phone: `(555) 123-${(j + 1).toString().padStart(4, '0')}`,
                studentId: `STU${(j + 1).toString().padStart(6, '0')}`
              }
            }
          })
        }
      }
    }
    
    return appointments
  }

  // Get day name from day number
  getDayName(dayNumber) {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    return days[dayNumber]
  }

  // Get status color
  getStatusColor(status) {
    const colors = {
      confirmed: '#28a745',
      pending: '#ffc107',
      completed: '#17a2b8',
      cancelled: '#dc3545'
    }
    return colors[status] || '#6c757d'
  }

  // Get all appointments
  getAllAppointments() {
    return this.appointments
  }

  // Get appointments by date range
  getAppointmentsByDateRange(startDate, endDate) {
    return this.appointments.filter(apt => {
      const aptDate = new Date(apt.start)
      return aptDate >= startDate && aptDate <= endDate
    })
  }

  // Get appointments by counselor
  getAppointmentsByCounselor(counselorId) {
    return this.appointments.filter(apt => apt.counselorId === counselorId)
  }

  // Get appointments by status
  getAppointmentsByStatus(status) {
    return this.appointments.filter(apt => apt.status === status)
  }

  // Get all counselors
  getAllCounselors() {
    return this.counselors
  }

  // Get counselor by ID
  getCounselorById(id) {
    return this.counselors.find(counselor => counselor.id === id)
  }

  // Get available time slots for a counselor on a specific date
  getAvailableTimeSlots(counselorId, date) {
    const counselor = this.getCounselorById(counselorId)
    if (!counselor) return []

    const dayName = this.getDayName(date.getDay())
    const availableSlots = counselor.availability[dayName] || []
    
    // Filter out already booked slots
    const existingAppointments = this.getAppointmentsByCounselor(counselorId)
    const bookedSlots = existingAppointments
      .filter(apt => {
        const aptDate = new Date(apt.start)
        return aptDate.toDateString() === date.toDateString()
      })
      .map(apt => {
        const startTime = new Date(apt.start)
        return `${startTime.getHours().toString().padStart(2, '0')}:${startTime.getMinutes().toString().padStart(2, '0')}`
      })

    return availableSlots.filter(slot => !bookedSlots.includes(slot))
  }

  // Check for appointment conflicts
  checkAppointmentConflict(appointmentData) {
    const { counselorId, start, end } = appointmentData
    
    // Check if counselor is available during this time
    const counselor = this.getCounselorById(counselorId)
    if (!counselor) {
      return { hasConflict: true, message: 'Counselor not found' }
    }

    const startTime = new Date(start)
    const endTime = new Date(end)
    const dayName = this.getDayName(startTime.getDay())
    
    // Check if counselor works on this day
    if (!counselor.availability[dayName]) {
      return { hasConflict: true, message: 'Counselor is not available on this day' }
    }

    // Check if time is within business hours
    const startHour = startTime.getHours()
    const startMinute = startTime.getMinutes()
    const timeString = `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`
    
    if (!counselor.availability[dayName].includes(timeString)) {
      return { hasConflict: true, message: 'Time slot is not available for this counselor' }
    }

    // Check for overlapping appointments
    const existingAppointments = this.getAppointmentsByCounselor(counselorId)
    const conflict = existingAppointments.find(apt => {
      const aptStart = new Date(apt.start)
      const aptEnd = new Date(apt.end)
      
      // Check if appointments overlap
      return (startTime < aptEnd && endTime > aptStart)
    })

    if (conflict) {
      return { 
        hasConflict: true, 
        message: `Time conflict with existing appointment: ${conflict.title}`,
        conflictingAppointment: conflict
      }
    }

    return { hasConflict: false, message: 'No conflicts detected' }
  }

  // Validate appointment constraints
  validateAppointmentConstraints(appointmentData) {
    const errors = []
    
    // Check required fields
    if (!appointmentData.counselorId) {
      errors.push('Counselor is required')
    }
    
    if (!appointmentData.start || !appointmentData.end) {
      errors.push('Start and end times are required')
    }
    
    if (!appointmentData.studentName) {
      errors.push('Student name is required')
    }
    
    if (!appointmentData.studentEmail) {
      errors.push('Student email is required')
    }

    // Check time constraints
    if (appointmentData.start && appointmentData.end) {
      const startTime = new Date(appointmentData.start)
      const endTime = new Date(appointmentData.end)
      
      if (startTime >= endTime) {
        errors.push('End time must be after start time')
      }
      
      // Check if appointment is in the past
      if (startTime < new Date()) {
        errors.push('Cannot book appointments in the past')
      }
      
      // Check minimum duration (30 minutes)
      const duration = (endTime - startTime) / (1000 * 60) // minutes
      if (duration < 30) {
        errors.push('Minimum appointment duration is 30 minutes')
      }
      
      // Check maximum duration (3 hours)
      if (duration > 180) {
        errors.push('Maximum appointment duration is 3 hours')
      }
    }

    // Check for conflicts
    const conflictCheck = this.checkAppointmentConflict(appointmentData)
    if (conflictCheck.hasConflict) {
      errors.push(conflictCheck.message)
    }

    return {
      isValid: errors.length === 0,
      errors: errors
    }
  }

  // Create new appointment
  createAppointment(appointmentData) {
    // Validate appointment constraints first
    const validation = this.validateAppointmentConstraints(appointmentData)
    if (!validation.isValid) {
      throw new Error(`Validation failed: ${validation.errors.join(', ')}`)
    }

    const newAppointment = {
      id: `apt_${Date.now()}`,
      title: `${appointmentData.counselorName} - ${appointmentData.sessionType}`,
      start: appointmentData.start,
      end: appointmentData.end,
      counselorId: appointmentData.counselorId,
      counselorName: appointmentData.counselorName,
      sessionType: appointmentData.sessionType,
      status: 'pending',
      studentName: appointmentData.studentName,
      studentEmail: appointmentData.studentEmail,
      notes: appointmentData.notes || '',
      location: appointmentData.location,
      color: this.getStatusColor('pending'),
      allDay: false,
      extendedProps: {
        counselor: this.getCounselorById(appointmentData.counselorId),
        student: {
          name: appointmentData.studentName,
          email: appointmentData.studentEmail,
          phone: appointmentData.studentPhone || '',
          studentId: appointmentData.studentId || ''
        },
        sessionType: appointmentData.sessionType,
        notes: appointmentData.notes || '',
        location: appointmentData.location,
        emergency: appointmentData.emergency || false,
        createdAt: new Date().toISOString()
      }
    }

    this.appointments.push(newAppointment)
    return newAppointment
  }

  // Update appointment
  updateAppointment(appointmentId, updates) {
    const index = this.appointments.findIndex(apt => apt.id === appointmentId)
    if (index !== -1) {
      this.appointments[index] = { ...this.appointments[index], ...updates }
      return this.appointments[index]
    }
    return null
  }

  // Cancel appointment
  cancelAppointment(appointmentId, reason = '') {
    return this.updateAppointment(appointmentId, {
      status: 'cancelled',
      notes: reason ? `${this.appointments.find(apt => apt.id === appointmentId)?.notes || ''}\nCancellation reason: ${reason}` : this.appointments.find(apt => apt.id === appointmentId)?.notes || ''
    })
  }

  // Confirm appointment
  confirmAppointment(appointmentId) {
    return this.updateAppointment(appointmentId, { status: 'confirmed' })
  }

  // Complete appointment
  completeAppointment(appointmentId, notes = '') {
    return this.updateAppointment(appointmentId, {
      status: 'completed',
      notes: notes ? `${this.appointments.find(apt => apt.id === appointmentId)?.notes || ''}\nSession notes: ${notes}` : this.appointments.find(apt => apt.id === appointmentId)?.notes || ''
    })
  }

  // Get appointment statistics
  getStatistics() {
    const stats = {
      total: this.appointments.length,
      confirmed: this.getAppointmentsByStatus('confirmed').length,
      pending: this.getAppointmentsByStatus('pending').length,
      completed: this.getAppointmentsByStatus('completed').length,
      cancelled: this.getAppointmentsByStatus('cancelled').length,
      counselors: this.counselors.length
    }

    // Calculate weekly stats
    const today = new Date()
    const weekStart = new Date(today)
    weekStart.setDate(today.getDate() - today.getDay())
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekStart.getDate() + 6)

    stats.thisWeek = this.getAppointmentsByDateRange(weekStart, weekEnd).length

    return stats
  }

  // Search appointments
  searchAppointments(query) {
    const lowercaseQuery = query.toLowerCase()
    return this.appointments.filter(apt => 
      apt.title.toLowerCase().includes(lowercaseQuery) ||
      apt.counselorName.toLowerCase().includes(lowercaseQuery) ||
      apt.studentName.toLowerCase().includes(lowercaseQuery) ||
      apt.sessionType.toLowerCase().includes(lowercaseQuery)
    )
  }

  // Get session types
  getSessionTypes() {
    return [
      "Individual Therapy",
      "Group Therapy", 
      "Crisis Support",
      "Career Counseling",
      "Family Therapy",
      "Couples Therapy",
      "Study Skills",
      "Recovery Support"
    ]
  }
}

export default new AppointmentService()
