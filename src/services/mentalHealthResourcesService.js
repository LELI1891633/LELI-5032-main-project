class MentalHealthResourcesService {
  constructor() {
    this.resources = this.generateMentalHealthResources()
  }

  // Generate mock mental health resources data
  generateMentalHealthResources() {
    return [
      // Counseling Centers
      {
        id: 1,
        name: "Youth Counseling Center",
        type: "Counseling Center",
        category: "counseling",
        address: "123 Main Street, Downtown",
        coordinates: [144.9631, -37.8136], // Melbourne CBD
        phone: "(555) 123-4567",
        email: "info@youthcounseling.org",
        website: "https://youthcounseling.org",
        hours: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM",
        services: ["Individual Therapy", "Group Therapy", "Crisis Support"],
        rating: 4.8,
        description: "Professional counseling services for youth aged 13-25",
        isEmergency: false,
        languages: ["English", "Spanish"],
        insurance: ["Medicaid", "Private Insurance", "Sliding Scale"]
      },
      {
        id: 2,
        name: "Campus Mental Health Services",
        type: "University Counseling",
        category: "counseling",
        address: "456 University Ave, Campus",
        coordinates: [144.9614, -37.7996], // Melbourne University area
        phone: "(555) 234-5678",
        email: "counseling@university.edu",
        website: "https://university.edu/counseling",
        hours: "Mon-Fri: 8AM-8PM",
        services: ["Academic Counseling", "Stress Management", "Peer Support"],
        rating: 4.6,
        description: "Free counseling services for university students",
        isEmergency: false,
        languages: ["English"],
        insurance: ["Free for Students"]
      },
      {
        id: 3,
        name: "Community Mental Health Clinic",
        type: "Community Clinic",
        category: "counseling",
        address: "789 Community Blvd, Midtown",
        coordinates: [144.9742, -37.8206], // South Melbourne
        phone: "(555) 345-6789",
        email: "clinic@communityhealth.org",
        website: "https://communityhealth.org",
        hours: "Mon-Fri: 9AM-5PM",
        services: ["Family Therapy", "Substance Abuse", "Psychiatric Services"],
        rating: 4.4,
        description: "Comprehensive mental health services for the community",
        isEmergency: false,
        languages: ["English", "Spanish", "Mandarin"],
        insurance: ["Medicaid", "Medicare", "Private Insurance"]
      },

      // Crisis Support
      {
        id: 4,
        name: "Crisis Hotline Center",
        type: "Crisis Support",
        category: "crisis",
        address: "321 Crisis Lane, Emergency District",
        coordinates: [144.9631, -37.8136], // Melbourne CBD
        phone: "(555) 911-HELP",
        email: "crisis@hotline.org",
        website: "https://crisishotline.org",
        hours: "24/7",
        services: ["Crisis Intervention", "Suicide Prevention", "Emergency Support"],
        rating: 4.9,
        description: "24/7 crisis intervention and suicide prevention services",
        isEmergency: true,
        languages: ["English", "Spanish", "Multiple Languages"],
        insurance: ["Free Service"]
      },
      {
        id: 5,
        name: "Youth Emergency Mental Health",
        type: "Emergency Services",
        category: "crisis",
        address: "654 Emergency Way, Hospital District",
        coordinates: [144.9781, -37.8067], // Carlton
        phone: "(555) 999-HELP",
        email: "emergency@youthmentalhealth.org",
        website: "https://youthmentalhealth.org",
        hours: "24/7",
        services: ["Emergency Assessment", "Crisis Stabilization", "Hospital Referrals"],
        rating: 4.7,
        description: "Emergency mental health services for youth in crisis",
        isEmergency: true,
        languages: ["English", "Spanish"],
        insurance: ["Emergency Services", "Medicaid"]
      },

      // Support Groups
      {
        id: 6,
        name: "Anxiety Support Group",
        type: "Support Group",
        category: "support",
        address: "987 Support Street, Community Center",
        coordinates: [144.9631, -37.8136], // Melbourne CBD
        phone: "(555) 456-7890",
        email: "anxiety@supportgroups.org",
        website: "https://supportgroups.org/anxiety",
        hours: "Tue & Thu: 7PM-8:30PM",
        services: ["Peer Support", "Group Therapy", "Coping Strategies"],
        rating: 4.5,
        description: "Weekly support group for young adults dealing with anxiety",
        isEmergency: false,
        languages: ["English"],
        insurance: ["Free", "Donation Based"]
      },
      {
        id: 7,
        name: "Depression Recovery Group",
        type: "Support Group",
        category: "support",
        address: "147 Recovery Road, Wellness Center",
        coordinates: [144.9742, -37.8206], // South Melbourne
        phone: "(555) 567-8901",
        email: "depression@recovery.org",
        website: "https://recovery.org/depression",
        hours: "Mon & Wed: 6PM-7:30PM",
        services: ["Peer Support", "Recovery Planning", "Social Activities"],
        rating: 4.6,
        description: "Support group for young adults recovering from depression",
        isEmergency: false,
        languages: ["English"],
        insurance: ["Free", "Donation Based"]
      },

      // Online Resources
      {
        id: 8,
        name: "Digital Mental Health Platform",
        type: "Online Platform",
        category: "online",
        address: "Virtual - Online Service",
        coordinates: [144.9631, -37.8136], // Melbourne CBD
        phone: "(555) 678-9012",
        email: "support@digitalmentalhealth.org",
        website: "https://digitalmentalhealth.org",
        hours: "24/7 Online",
        services: ["Online Counseling", "Self-Help Tools", "Mobile App"],
        rating: 4.3,
        description: "Comprehensive digital mental health platform for youth",
        isEmergency: false,
        languages: ["English", "Spanish"],
        insurance: ["Subscription Based", "Free Tier Available"]
      },

      // Wellness Centers
      {
        id: 9,
        name: "Mindfulness & Wellness Center",
        type: "Wellness Center",
        category: "wellness",
        address: "258 Wellness Way, Peace District",
        coordinates: [144.9742, -37.8206], // South Melbourne
        phone: "(555) 789-0123",
        email: "wellness@mindfulness.org",
        website: "https://mindfulness.org",
        hours: "Mon-Sun: 6AM-10PM",
        services: ["Meditation Classes", "Yoga", "Stress Reduction", "Mindfulness Training"],
        rating: 4.7,
        description: "Holistic wellness center focusing on mindfulness and stress reduction",
        isEmergency: false,
        languages: ["English", "Spanish"],
        insurance: ["Private Pay", "Some Insurance Accepted"]
      },
      {
        id: 10,
        name: "Art Therapy Studio",
        type: "Creative Therapy",
        category: "wellness",
        address: "369 Creative Lane, Arts District",
        coordinates: [144.9631, -37.8136], // Melbourne CBD
        phone: "(555) 890-1234",
        email: "art@therapy.org",
        website: "https://arttherapy.org",
        hours: "Mon-Sat: 10AM-8PM",
        services: ["Art Therapy", "Creative Expression", "Group Workshops"],
        rating: 4.8,
        description: "Creative therapy center using art as a healing medium",
        isEmergency: false,
        languages: ["English"],
        insurance: ["Private Pay", "Sliding Scale"]
      }
    ]
  }

  // Get all resources
  getAllResources() {
    return this.resources
  }

  // Get resources by category
  getResourcesByCategory(category) {
    return this.resources.filter(resource => resource.category === category)
  }

  // Get emergency resources
  getEmergencyResources() {
    return this.resources.filter(resource => resource.isEmergency)
  }

  // Search resources by name or service
  searchResources(query) {
    const lowercaseQuery = query.toLowerCase()
    return this.resources.filter(resource => 
      resource.name.toLowerCase().includes(lowercaseQuery) ||
      resource.services.some(service => service.toLowerCase().includes(lowercaseQuery)) ||
      resource.description.toLowerCase().includes(lowercaseQuery)
    )
  }

  // Get resources near a location (within radius)
  getResourcesNearLocation(lat, lng, radiusKm = 5) {
    return this.resources.filter(resource => {
      const distance = this.calculateDistance(lat, lng, resource.coordinates[0], resource.coordinates[1])
      return distance <= radiusKm
    })
  }

  // Calculate distance between two coordinates (Haversine formula)
  calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371 // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1)
    const dLng = this.toRadians(lng2 - lng1)
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  toRadians(degrees) {
    return degrees * (Math.PI / 180)
  }

  // Get resource categories
  getCategories() {
    return [
      { id: 'all', name: 'All Resources', icon: 'fas fa-map-marker-alt' },
      { id: 'counseling', name: 'Counseling Centers', icon: 'fas fa-user-md' },
      { id: 'crisis', name: 'Crisis Support', icon: 'fas fa-exclamation-triangle' },
      { id: 'support', name: 'Support Groups', icon: 'fas fa-users' },
      { id: 'wellness', name: 'Wellness Centers', icon: 'fas fa-leaf' },
      { id: 'online', name: 'Online Resources', icon: 'fas fa-laptop' }
    ]
  }

  // Get resource by ID
  getResourceById(id) {
    return this.resources.find(resource => resource.id === id)
  }

  // Get statistics
  getStatistics() {
    const stats = {
      total: this.resources.length,
      byCategory: {},
      emergency: this.getEmergencyResources().length,
      averageRating: 0
    }

    // Count by category
    this.resources.forEach(resource => {
      if (!stats.byCategory[resource.category]) {
        stats.byCategory[resource.category] = 0
      }
      stats.byCategory[resource.category]++
    })

    // Calculate average rating
    const totalRating = this.resources.reduce((sum, resource) => sum + resource.rating, 0)
    stats.averageRating = (totalRating / this.resources.length).toFixed(1)

    return stats
  }
}

export default new MentalHealthResourcesService()
