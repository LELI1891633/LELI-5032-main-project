/**
 * Youth Mental Health & Wellbeing Data Generator
 * Generates realistic mock data for mental health tracking
 */

class MentalHealthDataGenerator {
  constructor() {
    this.moodLevels = ['Very Low', 'Low', 'Below Average', 'Average', 'Above Average', 'Good', 'Very Good', 'Excellent', 'Outstanding', 'Perfect']
    this.activities = [
      'Morning Exercise', 'Study Session', 'Social Media', 'Video Games', 'Reading', 'Music',
      'Art & Crafts', 'Cooking', 'Walking', 'Meditation', 'Yoga', 'Sports',
      'Group Study', 'Online Chat', 'Phone Call', 'Movie Watching', 'Sleep'
    ]
    this.activityCategories = ['Sports', 'Study', 'Screen', 'Chat', 'Social', 'Exercise', 'Relaxation', 'Creative']
    this.resourceTypes = ['Hotline', 'Website', 'School', 'Clinic', 'App', 'Book', 'Video', 'Podcast']
    this.resourceCategories = ['Crisis', 'Support', 'Educational', 'Professional', 'Self-Help', 'Community']
    this.eventTypes = ['Workshop', 'Seminar', 'Support Group', 'Activity', 'Lecture', 'Training', 'Social Event']
    this.locations = ['School Library', 'Student Center', 'Online', 'Community Center', 'Park', 'Café', 'Gym']
  }

  // Try load static JSON if available
  tryLoadJson(relativePath) {
    try {
      // Vite will inline JSON imports; fallback to fetch for runtime
      // eslint-disable-next-line global-require
      return require(relativePath)
    } catch (_) {
      return null
    }
  }

  // Generate random number between min and max
  randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
  }

  // Generate random date
  randomDate(start, end) {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  }

  // Generate mood check-ins data
  generateMoodCheckins(count = 30) {
    const staticData = this.tryLoadJson('../data/mood_checkins.json')
    if (staticData && Array.isArray(staticData) && staticData.length > 0) {
      return staticData
    }
    const checkins = []
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // 30 days ago
    
    for (let i = 0; i < count; i++) {
      const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000)
      const mood = this.randomNumber(1, 10)
      const sleep = this.randomNumber(4, 12)
      const energy = Math.max(1, mood - this.randomNumber(0, 3))
      const stress = Math.min(10, mood + this.randomNumber(0, 4))
      
      checkins.push({
        id: i + 1,
        date: date.toISOString().split('T')[0],
        mood: mood,
        sleep: sleep,
        energy: energy,
        stress: stress,
        note: this.generateMoodNote(mood, sleep, energy, stress)
      })
    }
    return checkins
  }

  // Generate mood note based on data
  generateMoodNote(mood, sleep, energy, stress) {
    const notes = []
    
    if (mood >= 8) notes.push('Feeling great today!')
    else if (mood <= 3) notes.push('Having a tough day')
    
    if (sleep >= 8) notes.push('Well rested')
    else if (sleep <= 5) notes.push('Need more sleep')
    
    if (stress >= 8) notes.push('Feeling stressed')
    else if (stress <= 3) notes.push('Feeling relaxed')
    
    return notes.length > 0 ? notes.join('. ') : 'Normal day'
  }

  // Generate daily activities data
  generateDailyActivities(count = 50) {
    const staticData = this.tryLoadJson('../data/daily_activities.json')
    if (staticData && Array.isArray(staticData) && staticData.length > 0) {
      return staticData
    }
    const activities = []
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    
    for (let i = 0; i < count; i++) {
      const activity = this.activities[Math.floor(Math.random() * this.activities.length)]
      const category = this.activityCategories[Math.floor(Math.random() * this.activityCategories.length)]
      const duration = this.randomNumber(15, 180)
      const withFriends = Math.random() > 0.6
      const moodImpact = this.randomNumber(1, 10)
      
      activities.push({
        id: i + 1,
        date: this.randomDate(startDate, new Date()).toISOString().split('T')[0],
        activity: activity,
        category: category,
        duration: duration,
        with_friends: withFriends,
        mood_impact: moodImpact,
        notes: this.generateActivityNote(activity, moodImpact, withFriends)
      })
    }
    return activities
  }

  // Generate activity note
  generateActivityNote(activity, moodImpact, withFriends) {
    const notes = []
    
    if (moodImpact >= 8) notes.push('Very positive impact')
    else if (moodImpact <= 3) notes.push('Negative impact')
    
    if (withFriends) notes.push('Enjoyed with friends')
    
    if (activity.includes('Exercise') || activity.includes('Sports')) {
      notes.push('Good for physical health')
    }
    
    return notes.length > 0 ? notes.join('. ') : 'Regular activity'
  }

  // Generate helpful resources data
  generateHelpfulResources(count = 20) {
    const staticData = this.tryLoadJson('../data/helpful_resources.json')
    if (staticData && Array.isArray(staticData) && staticData.length > 0) {
      return staticData
    }
    const resources = []
    const resourceNames = [
      'Crisis Text Line', 'National Suicide Prevention Lifeline', 'Mindfulness App',
      'School Counseling Center', 'Peer Support Group', 'Mental Health First Aid',
      'Calm App', 'Headspace', 'Student Wellness Center', 'Online Therapy Platform',
      'Mental Health Hotline', 'Campus Support Services', 'Meditation Guide',
      'Stress Management Workshop', 'Anxiety Support Group', 'Depression Resources',
      'Sleep Hygiene Guide', 'Study Stress Relief', 'Social Skills Training',
      'Emotional Regulation Tools'
    ]
    
    for (let i = 0; i < count; i++) {
      const name = resourceNames[i] || `Resource ${i + 1}`
      const type = this.resourceTypes[Math.floor(Math.random() * this.resourceTypes.length)]
      const category = this.resourceCategories[Math.floor(Math.random() * this.resourceCategories.length)]
      const availability = ['24/7', 'Business hours', 'Appointment only', 'Online only'][Math.floor(Math.random() * 4)]
      const rating = this.randomNumber(3, 5)
      
      resources.push({
        id: i + 1,
        name: name,
        type: type,
        category: category,
        contact: this.generateContact(type),
        availability: availability,
        rating: rating,
        description: this.generateResourceDescription(name, type, category)
      })
    }
    return resources
  }

  // Generate contact information
  generateContact(type) {
    switch (type) {
      case 'Hotline':
        return `1-800-${this.randomNumber(100, 999)}-${this.randomNumber(1000, 9999)}`
      case 'Website':
        return `www.${type.toLowerCase()}.com`
      case 'School':
        return 'counseling@school.edu'
      case 'App':
        return 'Available on App Store'
      default:
        return 'Contact via website'
    }
  }

  // Generate resource description
  generateResourceDescription(name, type, category) {
    const descriptions = {
      'Crisis': 'Immediate support for mental health crises',
      'Support': 'Ongoing emotional support and guidance',
      'Educational': 'Learning resources about mental health',
      'Professional': 'Professional mental health services',
      'Self-Help': 'Tools and techniques for self-care',
      'Community': 'Community-based support and activities'
    }
    return descriptions[category] || 'Mental health support resource'
  }

  // Generate events data
  generateEvents(count = 15) {
    const staticData = this.tryLoadJson('../data/events.json')
    if (staticData && Array.isArray(staticData) && staticData.length > 0) {
      return staticData
    }
    const events = []
    const eventTitles = [
      'Stress Management Workshop', 'Mindfulness Meditation Session', 'Peer Support Group',
      'Mental Health Awareness Seminar', 'Study Skills & Stress Relief', 'Sleep Hygiene Workshop',
      'Anxiety Management Training', 'Depression Support Group', 'Social Skills Building',
      'Emotional Regulation Workshop', 'Crisis Intervention Training', 'Wellness Fair',
      'Mental Health First Aid Course', 'Resilience Building Session', 'Self-Care Workshop'
    ]
    
    const startDate = new Date()
    startDate.setDate(startDate.getDate() + 1) // Start from tomorrow
    
    for (let i = 0; i < count; i++) {
      const title = eventTitles[i] || `Mental Health Event ${i + 1}`
      const type = this.eventTypes[Math.floor(Math.random() * this.eventTypes.length)]
      const location = this.locations[Math.floor(Math.random() * this.locations.length)]
      const cost = Math.random() > 0.7 ? this.randomNumber(10, 50) : 0
      const duration = this.randomNumber(60, 180)
      const capacity = this.randomNumber(10, 50)
      
      events.push({
        id: i + 1,
        date: this.randomDate(startDate, new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0],
        title: title,
        type: type,
        location: location,
        cost: cost,
        duration: duration,
        capacity: capacity,
        description: this.generateEventDescription(title, type)
      })
    }
    return events
  }

  // Generate event description
  generateEventDescription(title, type) {
    const descriptions = {
      'Workshop': 'Interactive session with hands-on activities',
      'Seminar': 'Educational presentation with Q&A',
      'Support Group': 'Peer-led support and sharing session',
      'Activity': 'Engaging group activity for wellness',
      'Lecture': 'Informative presentation on mental health topics',
      'Training': 'Skill-building session for mental health',
      'Social Event': 'Social gathering focused on mental wellness'
    }
    return descriptions[type] || 'Mental health and wellness event'
  }

  // Get statistics
  generateStatistics() {
    return {
      totalCheckins: this.randomNumber(50, 100),
      averageMood: this.randomNumber(6, 8),
      totalActivities: this.randomNumber(100, 200),
      resourcesAvailable: this.randomNumber(15, 25),
      upcomingEvents: this.randomNumber(5, 15),
      activeUsers: this.randomNumber(20, 50)
    }
  }

  // Filter functions
  getHighMoodDays(checkins, minMood = 7) {
    return checkins.filter(checkin => checkin.mood >= minMood)
  }

  getLowMoodDays(checkins, maxMood = 4) {
    return checkins.filter(checkin => checkin.mood <= maxMood)
  }

  getActivitiesByCategory(activities, category) {
    return activities.filter(activity => activity.category === category)
  }

  getResourcesByType(resources, type) {
    return resources.filter(resource => resource.type === type)
  }

  getUpcomingEvents(events, days = 7) {
    const futureDate = new Date()
    futureDate.setDate(futureDate.getDate() + days)
    return events.filter(event => new Date(event.date) <= futureDate)
  }
}

export default new MentalHealthDataGenerator()
