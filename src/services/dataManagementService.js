class DataManagementService {
  constructor() {
    this.data = {
      users: this.generateUsers(50),
      appointments: this.generateAppointments(30),
      sessions: this.generateSessions(40),
      articles: this.generateArticles(25),
      counselors: this.generateCounselors(10)
    }
  }

  // Simple ID generator - generates sequential numbers instead of UUIDs
  generateId() {
    return Math.floor(Math.random() * 100000) + 1
  }

  // Simple date formatter
  formatDate(date) {
    if (!date) return ''
    const d = new Date(date)
    return d.toISOString().split('T')[0]
  }

  // --- Data Generation Functions ---
  generateUsers(count) {
    const users = []
    const names = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Lisa', 'Tom', 'Amy', 'Chris', 'Emma']
    const surnames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez']
    const roles = ['user', 'counselor']
    const statuses = ['Active', 'Inactive', 'Pending']

    for (let i = 0; i < count; i++) {
      const firstName = names[Math.floor(Math.random() * names.length)]
      const lastName = surnames[Math.floor(Math.random() * surnames.length)]
      users.push({
        id: this.generateId(),
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
        age: Math.floor(Math.random() * 50) + 18,
        role: roles[Math.floor(Math.random() * roles.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        isVerified: Math.random() > 0.3,
        createdAt: this.randomDate(new Date(2020, 0, 1), new Date())
      })
    }
    return users
  }

  generateAppointments(count) {
    const appointments = []
    const services = ['Individual Therapy', 'Group Therapy', 'Family Counseling', 'Crisis Intervention', 'Assessment']
    const statuses = ['Scheduled', 'Completed', 'Cancelled']
    const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']

    for (let i = 0; i < count; i++) {
      appointments.push({
        id: this.generateId(),
        patientName: `Patient ${i + 1}`,
        counselorName: `Counselor ${Math.floor(Math.random() * 5) + 1}`,
        date: this.randomDate(new Date(), new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)),
        time: times[Math.floor(Math.random() * times.length)],
        service: services[Math.floor(Math.random() * services.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        isPaid: Math.random() > 0.4
      })
    }
    return appointments
  }

  generateSessions(count) {
    const sessions = []
    const statuses = ['Pending', 'Completed']
    const durations = [30, 45, 60, 90]

    for (let i = 0; i < count; i++) {
      sessions.push({
        id: this.generateId(),
        patientName: `Patient ${i + 1}`,
        counselorName: `Counselor ${Math.floor(Math.random() * 5) + 1}`,
        date: this.randomDate(new Date(), new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)),
        duration: durations[Math.floor(Math.random() * durations.length)],
        notes: `Session notes for patient ${i + 1}. Discussed progress and treatment plan.`,
        status: statuses[Math.floor(Math.random() * statuses.length)]
      })
    }
    return sessions
  }

  generateArticles(count) {
    const articles = []
    const titles = ['Understanding Anxiety', 'Managing Depression', 'Building Resilience', 'Mindfulness Techniques', 'Stress Management']
    const authors = ['Dr. Smith', 'Dr. Johnson', 'Dr. Williams', 'Dr. Brown', 'Dr. Davis']
    const categories = ['Mental Health', 'Wellness', 'Therapy', 'Self-Help', 'Research']
    const statuses = ['Draft', 'Published']

    for (let i = 0; i < count; i++) {
      articles.push({
        id: this.generateId(),
        title: `${titles[Math.floor(Math.random() * titles.length)]} ${i + 1}`,
        author: authors[Math.floor(Math.random() * authors.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        publishedDate: this.randomDate(new Date(2020, 0, 1), new Date()),
        views: Math.floor(Math.random() * 1000) + 100,
        rating: Math.floor(Math.random() * 5) + 1,
        date: this.randomDate(new Date(2020, 0, 1), new Date()),
        status: statuses[Math.floor(Math.random() * statuses.length)]
      })
    }
    return articles
  }

  generateCounselors(count) {
    const counselors = []
    const names = ['Dr. Smith', 'Dr. Johnson', 'Dr. Williams', 'Dr. Brown', 'Dr. Davis']
    const specialties = ['Anxiety Disorders', 'Depression', 'Trauma Therapy', 'Family Counseling', 'Child Psychology']
    const emails = ['smith@clinic.com', 'johnson@clinic.com', 'williams@clinic.com', 'brown@clinic.com', 'davis@clinic.com']

    for (let i = 0; i < count; i++) {
      counselors.push({
        id: this.generateId(),
        name: names[i] || `Dr. Counselor ${i + 1}`,
        specialization: specialties[Math.floor(Math.random() * specialties.length)],
        rating: Math.floor(Math.random() * 5) + 1,
        available: Math.random() > 0.2,
        experience: Math.floor(Math.random() * 20) + 5,
        email: emails[i] || `counselor${i + 1}@clinic.com`,
        hourlyRate: Math.floor(Math.random() * 100) + 100,
        isActive: Math.random() > 0.2
      })
    }
    return counselors
  }

  // --- CRUD Operations ---
  getAll(type) {
    return this.data[type] || []
  }

  getById(type, id) {
    return this.data[type]?.find(item => item.id === id)
  }

  add(type, newItem) {
    if (!this.data[type]) {
      this.data[type] = []
    }
    const itemWithId = { id: this.generateId(), ...newItem }
    this.data[type].push(itemWithId)
    return itemWithId
  }

  update(type, updatedItem) {
    if (!this.data[type]) return null
    const index = this.data[type].findIndex(item => item.id === updatedItem.id)
    if (index !== -1) {
      this.data[type][index] = { ...this.data[type][index], ...updatedItem }
      return this.data[type][index]
    }
    return null
  }

  delete(type, id) {
    if (!this.data[type]) return false
    const initialLength = this.data[type].length
    this.data[type] = this.data[type].filter(item => item.id !== id)
    return this.data[type].length < initialLength
  }

  // --- Sample Data Generation ---
  generateSampleData(type, count = 50) {
    switch (type) {
      case 'users':
        return this.generateUsers(count)
      case 'appointments':
        return this.generateAppointments(count)
      case 'sessions':
        return this.generateSessions(count)
      case 'articles':
        return this.generateArticles(count)
      case 'counselors':
        return this.generateCounselors(count)
      default:
        return []
    }
  }

  getColumnConfig(type) {
    const configs = {
      users: [
        { key: 'id', label: 'ID', sortable: true },
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email', sortable: true, type: 'email' },
        { key: 'age', label: 'Age', sortable: true, type: 'number' },
        { key: 'role', label: 'Role', sortable: true },
        { key: 'status', label: 'Status', sortable: true },
        { key: 'isVerified', label: 'Verified', sortable: true, type: 'boolean' },
        { key: 'createdAt', label: 'Created', sortable: true, type: 'date' }
      ],
      appointments: [
        { key: 'id', label: 'ID', sortable: true },
        { key: 'patientName', label: 'Patient', sortable: true },
        { key: 'counselorName', label: 'Counselor', sortable: true },
        { key: 'date', label: 'Date', sortable: true, type: 'date' },
        { key: 'time', label: 'Time', sortable: true },
        { key: 'service', label: 'Service', sortable: true },
        { key: 'status', label: 'Status', sortable: true },
        { key: 'isPaid', label: 'Paid', sortable: true, type: 'boolean' }
      ],
      sessions: [
        { key: 'id', label: 'ID', sortable: true },
        { key: 'patientName', label: 'Patient', sortable: true },
        { key: 'counselorName', label: 'Counselor', sortable: true },
        { key: 'date', label: 'Date', sortable: true, type: 'date' },
        { key: 'duration', label: 'Duration', sortable: true, type: 'number' },
        { key: 'notes', label: 'Notes', sortable: false },
        { key: 'status', label: 'Status', sortable: true }
      ],
      articles: [
        { key: 'id', label: 'ID', sortable: true },
        { key: 'title', label: 'Title', sortable: true },
        { key: 'category', label: 'Category', sortable: true },
        { key: 'author', label: 'Author', sortable: true },
        { key: 'views', label: 'Views', sortable: true, type: 'number' },
        { key: 'rating', label: 'Rating', sortable: true, type: 'number' },
        { key: 'date', label: 'Date', sortable: true, type: 'date' },
        { key: 'status', label: 'Status', sortable: true }
      ],
      counselors: [
        { key: 'id', label: 'ID', sortable: true },
        { key: 'name', label: 'Name', sortable: true },
        { key: 'specialization', label: 'Specialization', sortable: true },
        { key: 'rating', label: 'Rating', sortable: true, type: 'number' },
        { key: 'available', label: 'Available', sortable: true, type: 'boolean' },
        { key: 'experience', label: 'Experience', sortable: true, type: 'number' },
        { key: 'email', label: 'Email', sortable: true },
        { key: 'hourlyRate', label: 'Hourly Rate', sortable: true, type: 'number' },
        { key: 'isActive', label: 'Active', sortable: true, type: 'boolean' }
      ]
    }
    return configs[type] || []
  }

  deleteItem(dataArray, id) {
    const index = dataArray.findIndex(item => item.id === id)
    if (index !== -1) {
      dataArray.splice(index, 1)
      return true
    }
    return false
  }

  // --- Utility Functions ---
  formatDateTime(date) {
    if (!date) return ''
    const d = new Date(date)
    return d.toISOString().slice(0, 16).replace('T', ' ')
  }

  formatCurrency(amount) {
    return `$${amount.toFixed(2)}`
  }

  randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  }
}

export default new DataManagementService()
