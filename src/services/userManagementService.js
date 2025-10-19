class UserManagementService {
  constructor() {
    this.users = this.generateMockUsers()
    this.userGroups = this.generateUserGroups()
    this.emailTemplates = this.generateEmailTemplates()
    this.emailHistory = this.generateEmailHistory()
  }

  // Generate mock users data
  generateMockUsers() {
    return [
      {
        id: 1,
        name: "Alice Johnson",
        email: "alice.johnson@university.edu",
        role: "student",
        status: "active",
        joinDate: "2024-01-15",
        lastLogin: "2024-12-15",
        preferences: {
          emailNotifications: true,
          weeklyDigest: true,
          eventReminders: true,
          emergencyAlerts: true
        },
        profile: {
          major: "Psychology",
          year: "Junior",
          interests: ["Mental Health", "Wellness", "Study Groups"]
        }
      },
      {
        id: 2,
        name: "Bob Chen",
        email: "bob.chen@university.edu",
        role: "student",
        status: "active",
        joinDate: "2024-02-20",
        lastLogin: "2024-12-14",
        preferences: {
          emailNotifications: true,
          weeklyDigest: false,
          eventReminders: true,
          emergencyAlerts: true
        },
        profile: {
          major: "Computer Science",
          year: "Senior",
          interests: ["Technology", "Mental Health", "Career Development"]
        }
      },
      {
        id: 3,
        name: "Carol Rodriguez",
        email: "carol.rodriguez@university.edu",
        role: "student",
        status: "active",
        joinDate: "2024-03-10",
        lastLogin: "2024-12-13",
        preferences: {
          emailNotifications: true,
          weeklyDigest: true,
          eventReminders: false,
          emergencyAlerts: true
        },
        profile: {
          major: "Social Work",
          year: "Graduate",
          interests: ["Social Work", "Mental Health", "Community Service"]
        }
      },
      {
        id: 4,
        name: "David Wilson",
        email: "david.wilson@university.edu",
        role: "student",
        status: "inactive",
        joinDate: "2024-01-05",
        lastLogin: "2024-11-20",
        preferences: {
          emailNotifications: false,
          weeklyDigest: false,
          eventReminders: false,
          emergencyAlerts: true
        },
        profile: {
          major: "Business",
          year: "Sophomore",
          interests: ["Business", "Leadership", "Networking"]
        }
      },
      {
        id: 5,
        name: "Emma Davis",
        email: "emma.davis@university.edu",
        role: "student",
        status: "active",
        joinDate: "2024-04-12",
        lastLogin: "2024-12-15",
        preferences: {
          emailNotifications: true,
          weeklyDigest: true,
          eventReminders: true,
          emergencyAlerts: true
        },
        profile: {
          major: "Nursing",
          year: "Junior",
          interests: ["Healthcare", "Mental Health", "Wellness"]
        }
      },
      {
        id: 6,
        name: "Frank Miller",
        email: "frank.miller@university.edu",
        role: "counselor",
        status: "active",
        joinDate: "2023-08-15",
        lastLogin: "2024-12-15",
        preferences: {
          emailNotifications: true,
          weeklyDigest: true,
          eventReminders: true,
          emergencyAlerts: true
        },
        profile: {
          specialization: "Anxiety & Depression",
          experience: "5 years",
          certifications: ["Licensed Counselor", "CBT Certified"]
        }
      },
      {
        id: 7,
        name: "Grace Lee",
        email: "grace.lee@university.edu",
        role: "counselor",
        status: "active",
        joinDate: "2023-09-01",
        lastLogin: "2024-12-14",
        preferences: {
          emailNotifications: true,
          weeklyDigest: true,
          eventReminders: true,
          emergencyAlerts: true
        },
        profile: {
          specialization: "Career Counseling",
          experience: "3 years",
          certifications: ["Career Counselor", "Assessment Specialist"]
        }
      },
      {
        id: 8,
        name: "Henry Brown",
        email: "henry.brown@university.edu",
        role: "admin",
        status: "active",
        joinDate: "2023-06-01",
        lastLogin: "2024-12-15",
        preferences: {
          emailNotifications: true,
          weeklyDigest: true,
          eventReminders: true,
          emergencyAlerts: true
        },
        profile: {
          department: "Student Services",
          role: "System Administrator",
          permissions: ["user_management", "email_bulk", "system_config"]
        }
      }
    ]
  }

  // Generate user groups
  generateUserGroups() {
    return [
      {
        id: 1,
        name: "All Students",
        description: "All registered students",
        criteria: { role: "student" },
        userCount: 5
      },
      {
        id: 2,
        name: "Active Students",
        description: "Students who logged in within the last 30 days",
        criteria: { role: "student", status: "active" },
        userCount: 4
      },
      {
        id: 3,
        name: "Counselors",
        description: "All counseling staff",
        criteria: { role: "counselor" },
        userCount: 2
      },
      {
        id: 4,
        name: "Psychology Majors",
        description: "Students majoring in Psychology",
        criteria: { role: "student", major: "Psychology" },
        userCount: 1
      },
      {
        id: 5,
        name: "Graduate Students",
        description: "Graduate level students",
        criteria: { role: "student", year: "Graduate" },
        userCount: 1
      },
      {
        id: 6,
        name: "Mental Health Interested",
        description: "Students interested in mental health topics",
        criteria: { role: "student", interests: "Mental Health" },
        userCount: 3
      }
    ]
  }

  // Generate email templates
  generateEmailTemplates() {
    return [
      {
        id: 1,
        name: "Welcome Email",
        subject: "Welcome to Youth Mental Health Platform!",
        category: "welcome",
        content: `
          <h2>Welcome to Our Mental Health Community!</h2>
          <p>Dear {{userName}},</p>
          <p>Welcome to the Youth Mental Health Platform! We're excited to have you join our community of students supporting each other's mental health and wellbeing.</p>
          <h3>What you can do:</h3>
          <ul>
            <li>Track your daily mood and activities</li>
            <li>Book counseling appointments</li>
            <li>Access mental health resources</li>
            <li>Connect with peers in a supportive environment</li>
          </ul>
          <p>If you have any questions or need support, don't hesitate to reach out to our counseling team.</p>
          <p>Best regards,<br>The Mental Health Team</p>
        `,
        variables: ["userName", "userEmail"]
      },
      {
        id: 2,
        name: "Event Reminder",
        subject: "Reminder: {{eventName}} - {{eventDate}}",
        category: "event",
        content: `
          <h2>Event Reminder</h2>
          <p>Dear {{userName}},</p>
          <p>This is a friendly reminder about the upcoming event:</p>
          <h3>{{eventName}}</h3>
          <p><strong>Date:</strong> {{eventDate}}</p>
          <p><strong>Time:</strong> {{eventTime}}</p>
          <p><strong>Location:</strong> {{eventLocation}}</p>
          <p><strong>Description:</strong> {{eventDescription}}</p>
          <p>We look forward to seeing you there!</p>
          <p>Best regards,<br>The Event Team</p>
        `,
        variables: ["userName", "eventName", "eventDate", "eventTime", "eventLocation", "eventDescription"]
      },
      {
        id: 3,
        name: "Weekly Digest",
        subject: "Weekly Mental Health Digest - {{weekDate}}",
        category: "digest",
        content: `
          <h2>Weekly Mental Health Digest</h2>
          <p>Dear {{userName}},</p>
          <p>Here's your weekly summary of mental health activities and resources:</p>
          <h3>This Week's Highlights:</h3>
          <ul>
            <li>{{highlight1}}</li>
            <li>{{highlight2}}</li>
            <li>{{highlight3}}</li>
          </ul>
          <h3>Upcoming Events:</h3>
          <p>{{upcomingEvents}}</p>
          <h3>Mental Health Tip:</h3>
          <p>{{weeklyTip}}</p>
          <p>Keep taking care of yourself!</p>
          <p>Best regards,<br>The Mental Health Team</p>
        `,
        variables: ["userName", "weekDate", "highlight1", "highlight2", "highlight3", "upcomingEvents", "weeklyTip"]
      },
      {
        id: 4,
        name: "Emergency Alert",
        subject: "URGENT: {{alertTitle}}",
        category: "emergency",
        content: `
          <h2 style="color: #dc3545;">URGENT ALERT</h2>
          <p>Dear {{userName}},</p>
          <p><strong>{{alertTitle}}</strong></p>
          <p>{{alertMessage}}</p>
          <p><strong>Action Required:</strong> {{actionRequired}}</p>
          <p><strong>Contact:</strong> {{contactInfo}}</p>
          <p style="color: #dc3545;"><strong>If this is a life-threatening emergency, call 911 immediately.</strong></p>
          <p>Best regards,<br>The Emergency Response Team</p>
        `,
        variables: ["userName", "alertTitle", "alertMessage", "actionRequired", "contactInfo"]
      },
      {
        id: 5,
        name: "Appointment Confirmation",
        subject: "Appointment Confirmed - {{appointmentDate}}",
        category: "appointment",
        content: `
          <h2>Appointment Confirmed</h2>
          <p>Dear {{userName}},</p>
          <p>Your counseling appointment has been confirmed:</p>
          <h3>Appointment Details:</h3>
          <p><strong>Date:</strong> {{appointmentDate}}</p>
          <p><strong>Time:</strong> {{appointmentTime}}</p>
          <p><strong>Counselor:</strong> {{counselorName}}</p>
          <p><strong>Session Type:</strong> {{sessionType}}</p>
          <p><strong>Location:</strong> {{location}}</p>
          <p>Please arrive 10 minutes early for your appointment.</p>
          <p>If you need to reschedule or cancel, please contact us at least 24 hours in advance.</p>
          <p>Best regards,<br>The Counseling Team</p>
        `,
        variables: ["userName", "appointmentDate", "appointmentTime", "counselorName", "sessionType", "location"]
      }
    ]
  }

  // Generate email history
  generateEmailHistory() {
    return [
      {
        id: 1,
        subject: "Welcome to Youth Mental Health Platform!",
        recipients: 5,
        sentDate: "2024-12-10T10:00:00Z",
        status: "completed",
        template: "Welcome Email",
        group: "All Students",
        successCount: 5,
        failureCount: 0
      },
      {
        id: 2,
        subject: "Weekly Mental Health Digest - Dec 9, 2024",
        recipients: 4,
        sentDate: "2024-12-09T09:00:00Z",
        status: "completed",
        template: "Weekly Digest",
        group: "Active Students",
        successCount: 4,
        failureCount: 0
      },
      {
        id: 3,
        subject: "Reminder: Mental Health Workshop - Dec 15, 2024",
        recipients: 3,
        sentDate: "2024-12-08T14:00:00Z",
        status: "completed",
        template: "Event Reminder",
        group: "Mental Health Interested",
        successCount: 3,
        failureCount: 0
      },
      {
        id: 4,
        subject: "URGENT: System Maintenance Notice",
        recipients: 8,
        sentDate: "2024-12-07T16:00:00Z",
        status: "completed",
        template: "Emergency Alert",
        group: "All Users",
        successCount: 7,
        failureCount: 1
      }
    ]
  }

  // Get all users
  getAllUsers() {
    return this.users
  }

  // Get users by role
  getUsersByRole(role) {
    return this.users.filter(user => user.role === role)
  }

  // Get users by group
  getUsersByGroup(groupId) {
    const group = this.userGroups.find(g => g.id === groupId)
    if (!group) return []

    return this.users.filter(user => {
      const criteria = group.criteria
      return Object.keys(criteria).every(key => {
        if (key === 'interests') {
          return user.profile.interests.includes(criteria[key])
        }
        return user[key] === criteria[key]
      })
    })
  }

  // Get all user groups
  getAllUserGroups() {
    return this.userGroups
  }

  // Get all email templates
  getAllEmailTemplates() {
    return this.emailTemplates
  }

  // Get email template by ID
  getEmailTemplateById(id) {
    return this.emailTemplates.find(template => template.id === id)
  }

  // Get email history
  getEmailHistory() {
    return this.emailHistory
  }

  // Create new email campaign
  createEmailCampaign(campaignData) {
    const newCampaign = {
      id: Date.now(),
      subject: campaignData.subject,
      content: campaignData.content,
      templateId: campaignData.templateId,
      groupId: campaignData.groupId,
      recipients: campaignData.recipients,
      status: 'draft',
      createdAt: new Date().toISOString(),
      scheduledAt: campaignData.scheduledAt || null,
      variables: campaignData.variables || {}
    }

    return newCampaign
  }

  // Send bulk email
  async sendBulkEmail(campaignData) {
    try {
      // Simulate sending emails
      const recipients = this.getUsersByGroup(campaignData.groupId)
      const successCount = Math.floor(recipients.length * 0.95) // 95% success rate
      const failureCount = recipients.length - successCount

      const emailRecord = {
        id: Date.now(),
        subject: campaignData.subject,
        recipients: recipients.length,
        sentDate: new Date().toISOString(),
        status: 'completed',
        template: campaignData.templateName || 'Custom',
        group: this.userGroups.find(g => g.id === campaignData.groupId)?.name || 'Custom Group',
        successCount,
        failureCount
      }

      this.emailHistory.unshift(emailRecord)
      return emailRecord
    } catch (error) {
      console.error('Error sending bulk email:', error)
      throw error
    }
  }

  // Get user statistics
  getUserStatistics() {
    const stats = {
      total: this.users.length,
      students: this.getUsersByRole('student').length,
      counselors: this.getUsersByRole('counselor').length,
      admins: this.getUsersByRole('admin').length,
      active: this.users.filter(u => u.status === 'active').length,
      inactive: this.users.filter(u => u.status === 'inactive').length
    }

    return stats
  }

  // Search users
  searchUsers(query) {
    const lowercaseQuery = query.toLowerCase()
    return this.users.filter(user => 
      user.name.toLowerCase().includes(lowercaseQuery) ||
      user.email.toLowerCase().includes(lowercaseQuery) ||
      user.profile.major?.toLowerCase().includes(lowercaseQuery) ||
      user.profile.specialization?.toLowerCase().includes(lowercaseQuery)
    )
  }

  // Update user preferences
  updateUserPreferences(userId, preferences) {
    const user = this.users.find(u => u.id === userId)
    if (user) {
      user.preferences = { ...user.preferences, ...preferences }
      return user
    }
    return null
  }

  // Get email template variables
  getTemplateVariables(templateId) {
    const template = this.getEmailTemplateById(templateId)
    return template ? template.variables : []
  }

  // Process template content
  processTemplateContent(templateContent, variables) {
    let processedContent = templateContent
    
    Object.keys(variables).forEach(key => {
      const regex = new RegExp(`{{${key}}}`, 'g')
      processedContent = processedContent.replace(regex, variables[key] || '')
    })

    return processedContent
  }
}

export default new UserManagementService()
