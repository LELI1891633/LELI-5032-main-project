class ChartDataService {
  constructor() {
    this.baseUrl = process.env.NODE_ENV === 'production' 
      ? 'https://a3-5032-leli.web.app/api' 
      : 'http://localhost:3001/api'
  }

  // Get mood trend data for line chart (last 7 days)
  async getMoodTrendData() {
    try {
      const response = await fetch(`${this.baseUrl}/checkins/recent`)
      const data = await response.json()
      
      if (!data.success) {
        throw new Error('Failed to fetch check-in data')
      }

      // Process data for line chart
      const moodData = this.processMoodTrendData(data.data)
      return {
        success: true,
        data: moodData
      }
    } catch (error) {
      console.error('Error fetching mood trend data:', error)
      return {
        success: false,
        error: error.message,
        data: this.getMockMoodTrendData()
      }
    }
  }

  // Process raw check-in data into chart format
  processMoodTrendData(checkins) {
    // Group check-ins by date
    const dailyData = {}
    
    checkins.forEach(checkin => {
      const date = checkin.date
      if (!dailyData[date]) {
        dailyData[date] = {
          date: date,
          moods: [],
          stresses: [],
          energies: [],
          sleeps: []
        }
      }
      
      dailyData[date].moods.push(checkin.mood)
      dailyData[date].stresses.push(checkin.stress)
      dailyData[date].energies.push(checkin.energy)
      dailyData[date].sleeps.push(checkin.sleep)
    })

    // Calculate daily averages
    const processedData = Object.values(dailyData).map(day => ({
      date: day.date,
      averageMood: (day.moods.reduce((sum, mood) => sum + mood, 0) / day.moods.length).toFixed(1),
      averageStress: (day.stresses.reduce((sum, stress) => sum + stress, 0) / day.stresses.length).toFixed(1),
      averageEnergy: (day.energies.reduce((sum, energy) => sum + energy, 0) / day.energies.length).toFixed(1),
      averageSleep: (day.sleeps.reduce((sum, sleep) => sum + sleep, 0) / day.sleeps.length).toFixed(1),
      checkinCount: day.moods.length
    }))

    // Sort by date
    processedData.sort((a, b) => new Date(a.date) - new Date(b.date))

    return {
      labels: processedData.map(d => this.formatDate(d.date)),
      datasets: [
        {
          label: 'Average Mood (1-10)',
          data: processedData.map(d => parseFloat(d.averageMood)),
          borderColor: '#4CAF50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Average Stress (1-10)',
          data: processedData.map(d => parseFloat(d.averageStress)),
          borderColor: '#F44336',
          backgroundColor: 'rgba(244, 67, 54, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Average Energy (1-10)',
          data: processedData.map(d => parseFloat(d.averageEnergy)),
          borderColor: '#FF9800',
          backgroundColor: 'rgba(255, 152, 0, 0.1)',
          tension: 0.4,
          fill: true
        }
      ],
      rawData: processedData
    }
  }

  // Get stress sources data for pie chart
  async getStressSourcesData() {
    try {
      const response = await fetch(`${this.baseUrl}/checkins/recent`)
      const data = await response.json()
      
      if (!data.success) {
        throw new Error('Failed to fetch check-in data')
      }

      // Process data for pie chart
      const stressData = this.processStressSourcesData(data.data)
      return {
        success: true,
        data: stressData
      }
    } catch (error) {
      console.error('Error fetching stress sources data:', error)
      return {
        success: false,
        error: error.message,
        data: this.getMockStressSourcesData()
      }
    }
  }

  // Process check-in data to extract stress sources
  processStressSourcesData(checkins) {
    // Analyze notes and tags to determine stress sources
    const stressSources = {
      'Academic': 0,
      'Work': 0,
      'Relationships': 0,
      'Family': 0,
      'Health': 0,
      'Financial': 0,
      'Social': 0,
      'Other': 0
    }

    checkins.forEach(checkin => {
      const notes = checkin.notes.toLowerCase()
      const tags = checkin.tags || []
      const stressLevel = checkin.stress

      // Only count high stress levels (7+)
      if (stressLevel >= 7) {
        if (notes.includes('study') || notes.includes('exam') || notes.includes('school') || notes.includes('homework')) {
          stressSources['Academic']++
        } else if (notes.includes('work') || notes.includes('job') || notes.includes('career')) {
          stressSources['Work']++
        } else if (notes.includes('relationship') || notes.includes('boyfriend') || notes.includes('girlfriend') || notes.includes('partner')) {
          stressSources['Relationships']++
        } else if (notes.includes('family') || notes.includes('parent') || notes.includes('mother') || notes.includes('father')) {
          stressSources['Family']++
        } else if (notes.includes('health') || notes.includes('sick') || notes.includes('pain')) {
          stressSources['Health']++
        } else if (notes.includes('money') || notes.includes('financial') || notes.includes('bills')) {
          stressSources['Financial']++
        } else if (notes.includes('friend') || notes.includes('social') || notes.includes('lonely')) {
          stressSources['Social']++
        } else {
          stressSources['Other']++
        }
      }
    })

    // Convert to chart format
    const labels = Object.keys(stressSources)
    const data = Object.values(stressSources)
    const colors = [
      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
      '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
    ]

    return {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors,
        borderColor: colors.map(color => color.replace('0.8', '1')),
        borderWidth: 2
      }],
      rawData: stressSources
    }
  }

  // Get activity distribution data for doughnut chart
  async getActivityDistributionData() {
    try {
      const response = await fetch(`${this.baseUrl}/checkins/recent`)
      const data = await response.json()
      
      if (!data.success) {
        throw new Error('Failed to fetch check-in data')
      }

      const activityData = this.processActivityDistributionData(data.data)
      return {
        success: true,
        data: activityData
      }
    } catch (error) {
      console.error('Error fetching activity distribution data:', error)
      return {
        success: false,
        error: error.message,
        data: this.getMockActivityDistributionData()
      }
    }
  }

  // Process activity distribution data
  processActivityDistributionData(checkins) {
    const activities = {}
    
    checkins.forEach(checkin => {
      const activity = checkin.activity
      activities[activity] = (activities[activity] || 0) + 1
    })

    const labels = Object.keys(activities)
    const data = Object.values(activities)
    const colors = [
      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
      '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
    ]

    return {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: colors.slice(0, labels.length).map(color => color.replace('0.8', '1')),
        borderWidth: 2
      }],
      rawData: activities
    }
  }

  // Mock data for fallback
  getMockMoodTrendData() {
    const dates = []
    const moods = []
    const stresses = []
    const energies = []

    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      dates.push(this.formatDate(date.toISOString().split('T')[0]))
      
      // Generate realistic mood data
      moods.push((Math.random() * 3 + 6).toFixed(1)) // 6-9 range
      stresses.push((Math.random() * 4 + 3).toFixed(1)) // 3-7 range
      energies.push((Math.random() * 3 + 5).toFixed(1)) // 5-8 range
    }

    return {
      labels: dates,
      datasets: [
        {
          label: 'Average Mood (1-10)',
          data: moods.map(parseFloat),
          borderColor: '#4CAF50',
          backgroundColor: 'rgba(76, 175, 80, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Average Stress (1-10)',
          data: stresses.map(parseFloat),
          borderColor: '#F44336',
          backgroundColor: 'rgba(244, 67, 54, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Average Energy (1-10)',
          data: energies.map(parseFloat),
          borderColor: '#FF9800',
          backgroundColor: 'rgba(255, 152, 0, 0.1)',
          tension: 0.4,
          fill: true
        }
      ]
    }
  }

  getMockStressSourcesData() {
    return {
      labels: ['Academic', 'Work', 'Relationships', 'Family', 'Health', 'Financial', 'Social', 'Other'],
      datasets: [{
        data: [25, 15, 20, 18, 12, 8, 10, 7],
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
        ],
        borderColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
        ],
        borderWidth: 2
      }]
    }
  }

  getMockActivityDistributionData() {
    return {
      labels: ['Exercise', 'Study', 'Social', 'Work', 'Relaxation', 'Hobby'],
      datasets: [{
        data: [20, 25, 15, 18, 12, 10],
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40'
        ],
        borderColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40'
        ],
        borderWidth: 2
      }]
    }
  }

  // Utility function to format dates
  formatDate(dateString) {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  // Get comprehensive analytics data
  async getAnalyticsData() {
    try {
      const [moodTrend, stressSources, activityDistribution] = await Promise.all([
        this.getMoodTrendData(),
        this.getStressSourcesData(),
        this.getActivityDistributionData()
      ])

      return {
        success: true,
        moodTrend: moodTrend.data,
        stressSources: stressSources.data,
        activityDistribution: activityDistribution.data,
        lastUpdated: new Date().toISOString()
      }
    } catch (error) {
      console.error('Error fetching analytics data:', error)
      return {
        success: false,
        error: error.message
      }
    }
  }
}

export default new ChartDataService()
