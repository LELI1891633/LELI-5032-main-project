<template>
  <div class="email-composition">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h2 class="mb-1">
                <i class="fas fa-envelope me-2"></i>
                Compose Email
              </h2>
              <p class="text-muted mb-0">Send personalized emails with attachments</p>
            </div>
            <div class="btn-group" role="group">
              <button 
                class="btn btn-outline-secondary"
                @click="saveDraft"
                :disabled="sending"
              >
                <i class="fas fa-save me-1"></i>
                Save Draft
              </button>
              <button 
                class="btn btn-outline-primary"
                @click="previewEmail"
                :disabled="sending"
              >
                <i class="fas fa-eye me-1"></i>
                Preview
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Email Composition Form -->
      <div class="row">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-body">
              <form @submit.prevent="sendEmail">
                <!-- Recipients -->
                <div class="mb-3">
                  <label for="recipients" class="form-label">
                    <i class="fas fa-users me-1"></i>
                    Recipients <span class="text-danger">*</span>
                  </label>
                  <div class="input-group">
                    <input 
                      type="text" 
                      class="form-control" 
                      id="recipients"
                      v-model="emailForm.recipients"
                      placeholder="Enter email addresses separated by commas"
                      required
                    />
                    <button 
                      class="btn btn-outline-secondary" 
                      type="button"
                      @click="showRecipientSelector = true"
                    >
                      <i class="fas fa-address-book"></i>
                    </button>
                  </div>
                  <small class="form-text text-muted">
                    Separate multiple email addresses with commas
                  </small>
                </div>

                <!-- CC Recipients -->
                <div class="mb-3">
                  <label for="ccRecipients" class="form-label">
                    <i class="fas fa-copy me-1"></i>
                    CC (Optional)
                  </label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="ccRecipients"
                    v-model="emailForm.ccRecipients"
                    placeholder="Enter CC email addresses"
                  />
                </div>

                <!-- Subject -->
                <div class="mb-3">
                  <label for="subject" class="form-label">
                    <i class="fas fa-tag me-1"></i>
                    Subject <span class="text-danger">*</span>
                  </label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="subject"
                    v-model="emailForm.subject"
                    placeholder="Enter email subject"
                    required
                  />
                </div>

                <!-- Email Body -->
                <div class="mb-3">
                  <label for="body" class="form-label">
                    <i class="fas fa-edit me-1"></i>
                    Message <span class="text-danger">*</span>
                  </label>
                  <div class="email-editor">
                    <div class="editor-toolbar mb-2">
                      <div class="btn-group btn-group-sm" role="group">
                        <button 
                          type="button" 
                          class="btn btn-outline-secondary"
                          @click="formatText('bold')"
                          title="Bold"
                        >
                          <i class="fas fa-bold"></i>
                        </button>
                        <button 
                          type="button" 
                          class="btn btn-outline-secondary"
                          @click="formatText('italic')"
                          title="Italic"
                        >
                          <i class="fas fa-italic"></i>
                        </button>
                        <button 
                          type="button" 
                          class="btn btn-outline-secondary"
                          @click="formatText('underline')"
                          title="Underline"
                        >
                          <i class="fas fa-underline"></i>
                        </button>
                        <div class="btn-group btn-group-sm" role="group">
                          <button 
                            type="button" 
                            class="btn btn-outline-secondary dropdown-toggle"
                            data-bs-toggle="dropdown"
                            title="Font Size"
                          >
                            <i class="fas fa-text-height"></i>
                          </button>
                          <ul class="dropdown-menu">
                            <li><button type="button" class="dropdown-item" @click="formatText('fontSize', '12px')">Small</button></li>
                            <li><button type="button" class="dropdown-item" @click="formatText('fontSize', '14px')">Normal</button></li>
                            <li><button type="button" class="dropdown-item" @click="formatText('fontSize', '18px')">Large</button></li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <textarea 
                      class="form-control email-body" 
                      id="body"
                      v-model="emailForm.body"
                      rows="12"
                      placeholder="Compose your message here..."
                      required
                    ></textarea>
                  </div>
                </div>

                <!-- Attachments -->
                <div class="mb-3">
                  <label class="form-label">
                    <i class="fas fa-paperclip me-1"></i>
                    Attachments
                  </label>
                  <div class="attachment-area">
                    <input 
                      type="file" 
                      class="form-control" 
                      id="attachments"
                      multiple
                      @change="handleFileUpload"
                      accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
                    />
                    <div v-if="attachments.length > 0" class="mt-2">
                      <div 
                        v-for="(file, index) in attachments" 
                        :key="index"
                        class="attachment-item"
                      >
                        <i class="fas fa-file me-2"></i>
                        <span class="file-name">{{ file.name }}</span>
                        <span class="file-size">({{ formatFileSize(file.size) }})</span>
                        <button 
                          type="button" 
                          class="btn btn-sm btn-outline-danger ms-2"
                          @click="removeAttachment(index)"
                        >
                          <i class="fas fa-times"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                  <small class="form-text text-muted">
                    Supported formats: PDF, DOC, DOCX, TXT, JPG, JPEG, PNG, GIF (Max 10MB per file)
                  </small>
                </div>

                <!-- Send Options -->
                <div class="mb-3">
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      id="priority"
                      v-model="emailForm.priority"
                    />
                    <label class="form-check-label" for="priority">
                      <i class="fas fa-exclamation-triangle me-1"></i>
                      High Priority
                    </label>
                  </div>
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      id="readReceipt"
                      v-model="emailForm.readReceipt"
                    />
                    <label class="form-check-label" for="readReceipt">
                      <i class="fas fa-reply me-1"></i>
                      Request Read Receipt
                    </label>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="d-flex justify-content-between">
                  <button 
                    type="button" 
                    class="btn btn-secondary"
                    @click="resetForm"
                    :disabled="sending"
                  >
                    <i class="fas fa-undo me-1"></i>
                    Reset
                  </button>
                  <div>
                    <button 
                      type="button" 
                      class="btn btn-outline-primary me-2"
                      @click="saveDraft"
                      :disabled="sending"
                    >
                      <i class="fas fa-save me-1"></i>
                      Save Draft
                    </button>
                    <button 
                      type="submit" 
                      class="btn btn-primary"
                      :disabled="sending || !isFormValid"
                    >
                      <i class="fas fa-paper-plane me-1" :class="{ 'fa-spin': sending }"></i>
                      {{ sending ? 'Sending...' : 'Send Email' }}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="col-lg-4">
          <!-- Email Templates -->
          <div class="card mb-4">
            <div class="card-header">
              <h6 class="mb-0">
                <i class="fas fa-file-alt me-2"></i>
                Quick Templates
              </h6>
            </div>
            <div class="card-body">
              <div class="template-list">
                <button 
                  v-for="template in emailTemplates" 
                  :key="template.id"
                  class="btn btn-outline-secondary btn-sm w-100 mb-2"
                  @click="useTemplate(template)"
                >
                  {{ template.name }}
                </button>
              </div>
            </div>
          </div>

          <!-- Recent Recipients -->
          <div class="card mb-4">
            <div class="card-header">
              <h6 class="mb-0">
                <i class="fas fa-history me-2"></i>
                Recent Recipients
              </h6>
            </div>
            <div class="card-body">
              <div class="recent-recipients">
                <div 
                  v-for="recipient in recentRecipients" 
                  :key="recipient.email"
                  class="recipient-item"
                >
                  <i class="fas fa-user-circle me-2"></i>
                  <span class="recipient-name">{{ recipient.name }}</span>
                  <small class="text-muted d-block">{{ recipient.email }}</small>
                  <button 
                    class="btn btn-sm btn-outline-primary"
                    @click="addRecipient(recipient.email)"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Email Statistics -->
          <div class="card">
            <div class="card-header">
              <h6 class="mb-0">
                <i class="fas fa-chart-bar me-2"></i>
                Email Stats
              </h6>
            </div>
            <div class="card-body">
              <div class="stats-grid">
                <div class="stat-item">
                  <div class="stat-number">{{ emailStats.sentToday }}</div>
                  <div class="stat-label">Sent Today</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">{{ emailStats.sentThisWeek }}</div>
                  <div class="stat-label">This Week</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">{{ emailStats.drafts }}</div>
                  <div class="stat-label">Drafts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Recipient Selector Modal -->
    <div 
      class="modal fade" 
      id="recipientModal" 
      tabindex="-1" 
      aria-labelledby="recipientModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="recipientModalLabel">
              <i class="fas fa-address-book me-2"></i>
              Select Recipients
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="col-md-6">
                <h6>Users</h6>
                <div class="user-list">
                  <div 
                    v-for="user in availableUsers" 
                    :key="user.id"
                    class="user-item"
                  >
                    <input 
                      type="checkbox" 
                      :id="`user-${user.id}`"
                      :value="user.email"
                      v-model="selectedRecipients"
                    />
                    <label :for="`user-${user.id}`" class="ms-2">
                      <i class="fas fa-user me-1"></i>
                      {{ user.name }} ({{ user.email }})
                    </label>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <h6>Selected Recipients</h6>
                <div class="selected-recipients">
                  <div 
                    v-for="email in selectedRecipients" 
                    :key="email"
                    class="selected-item"
                  >
                    <i class="fas fa-envelope me-1"></i>
                    {{ email }}
                    <button 
                      type="button" 
                      class="btn btn-sm btn-outline-danger ms-2"
                      @click="removeSelectedRecipient(email)"
                    >
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="applySelectedRecipients">Apply</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Email Preview Modal -->
    <div 
      class="modal fade" 
      id="previewModal" 
      tabindex="-1" 
      aria-labelledby="previewModalLabel" 
      aria-hidden="true"
    >
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title" id="previewModalLabel">
              <i class="fas fa-eye me-2"></i>
              Email Preview
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="email-preview">
              <div class="preview-header">
                <div class="preview-field">
                  <strong>To:</strong> {{ emailForm.recipients }}
                </div>
                <div v-if="emailForm.ccRecipients" class="preview-field">
                  <strong>CC:</strong> {{ emailForm.ccRecipients }}
                </div>
                <div class="preview-field">
                  <strong>Subject:</strong> {{ emailForm.subject }}
                </div>
              </div>
              <div class="preview-body">
                <div v-html="formatPreviewBody(emailForm.body)"></div>
              </div>
              <div v-if="attachments.length > 0" class="preview-attachments">
                <strong>Attachments:</strong>
                <ul class="list-unstyled mt-2">
                  <li v-for="file in attachments" :key="file.name">
                    <i class="fas fa-paperclip me-1"></i>
                    {{ file.name }} ({{ formatFileSize(file.size) }})
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            <button type="button" class="btn btn-primary" @click="sendEmail">Send Email</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import CloudEmailService from '@/services/cloudEmailService'

export default {
  name: 'EmailComposition',
  setup() {
    const sending = ref(false)
    const showRecipientSelector = ref(false)
    const attachments = ref([])
    const selectedRecipients = ref([])

    // Email form data
    const emailForm = ref({
      recipients: '',
      ccRecipients: '',
      subject: '',
      body: '',
      priority: false,
      readReceipt: false
    })

    // Email templates
    const emailTemplates = ref([
      {
        id: 1,
        name: 'Welcome Message',
        subject: 'Welcome to Youth Mental Health Platform',
        body: 'Dear {{name}},\n\nWelcome to our mental health support platform! We\'re excited to have you join our community.\n\nBest regards,\nThe Team'
      },
      {
        id: 2,
        name: 'Appointment Reminder',
        subject: 'Appointment Reminder - {{date}}',
        body: 'Dear {{name}},\n\nThis is a reminder that you have an appointment scheduled for {{date}} at {{time}}.\n\nPlease let us know if you need to reschedule.\n\nBest regards,\nThe Team'
      },
      {
        id: 3,
        name: 'Follow-up',
        subject: 'Follow-up on Your Recent Session',
        body: 'Dear {{name}},\n\nWe hope you\'re doing well after your recent session. Please don\'t hesitate to reach out if you need any support.\n\nBest regards,\nThe Team'
      }
    ])

    // Recent recipients
    const recentRecipients = ref([
      { name: 'John Doe', email: 'john@example.com' },
      { name: 'Jane Smith', email: 'jane@example.com' },
      { name: 'Dr. Brown', email: 'dr.brown@clinic.com' }
    ])

    // Available users
    const availableUsers = ref([
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Dr. Brown', email: 'dr.brown@clinic.com' },
      { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com' }
    ])

    // Email statistics
    const emailStats = ref({
      sentToday: 5,
      sentThisWeek: 23,
      drafts: 3
    })

    // Computed properties
    const isFormValid = computed(() => {
      return emailForm.value.recipients && 
             emailForm.value.subject && 
             emailForm.value.body
    })

    // Methods
    const handleFileUpload = (event) => {
      const files = Array.from(event.target.files)
      files.forEach(file => {
        if (file.size <= 10 * 1024 * 1024) { // 10MB limit
          attachments.value.push(file)
        } else {
          alert(`File ${file.name} is too large. Maximum size is 10MB.`)
        }
      })
    }

    const removeAttachment = (index) => {
      attachments.value.splice(index, 1)
    }

    const formatFileSize = (bytes) => {
      if (bytes === 0) return '0 Bytes'
      const k = 1024
      const sizes = ['Bytes', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    }

    const formatText = (command, value = null) => {
      // Simple text formatting - in a real app, you'd use a rich text editor
      console.log('Format text:', command, value)
    }

    const useTemplate = (template) => {
      emailForm.value.subject = template.subject
      emailForm.value.body = template.body
    }

    const addRecipient = (email) => {
      if (!emailForm.value.recipients.includes(email)) {
        emailForm.value.recipients += (emailForm.value.recipients ? ', ' : '') + email
      }
    }

    const applySelectedRecipients = () => {
      emailForm.value.recipients = selectedRecipients.value.join(', ')
      showRecipientSelector.value = false
      const modal = bootstrap.Modal.getInstance(document.getElementById('recipientModal'))
      modal.hide()
    }

    const removeSelectedRecipient = (email) => {
      const index = selectedRecipients.value.indexOf(email)
      if (index > -1) {
        selectedRecipients.value.splice(index, 1)
      }
    }

    const saveDraft = () => {
      // Save draft functionality
      console.log('Saving draft:', emailForm.value)
      // In a real app, you'd save to localStorage or backend
    }

    const previewEmail = () => {
      const modal = new bootstrap.Modal(document.getElementById('previewModal'))
      modal.show()
    }

    const formatPreviewBody = (body) => {
      return body.replace(/\n/g, '<br>')
    }

    const resetForm = () => {
      emailForm.value = {
        recipients: '',
        ccRecipients: '',
        subject: '',
        body: '',
        priority: false,
        readReceipt: false
      }
      attachments.value = []
    }

    const sendEmail = async () => {
      if (!isFormValid.value) return

      sending.value = true
      try {
        // Prepare email data
        const emailData = {
          to: emailForm.value.recipients.split(',').map(email => email.trim()),
          cc: emailForm.value.ccRecipients ? emailForm.value.ccRecipients.split(',').map(email => email.trim()) : [],
          subject: emailForm.value.subject,
          text: emailForm.value.body,
          html: emailForm.value.body.replace(/\n/g, '<br>'),
          attachments: attachments.value,
          priority: emailForm.value.priority ? 'high' : 'normal',
          readReceipt: emailForm.value.readReceipt
        }

        // Send email using CloudEmailService
        const result = await CloudEmailService.sendCustomEmail(emailData)
        
        if (result.success) {
          alert('Email sent successfully!')
          resetForm()
          // Update statistics
          emailStats.value.sentToday++
          emailStats.value.sentThisWeek++
        } else {
          alert(`Failed to send email: ${result.message}`)
        }
      } catch (error) {
        console.error('Error sending email:', error)
        alert('An error occurred while sending the email')
      } finally {
        sending.value = false
      }
    }

    onMounted(() => {
      // Initialize Bootstrap modals if not already loaded
      if (typeof window !== 'undefined' && !window.bootstrap) {
        const script = document.createElement('script')
        script.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js'
        document.head.appendChild(script)
      }
    })

    return {
      sending,
      showRecipientSelector,
      attachments,
      selectedRecipients,
      emailForm,
      emailTemplates,
      recentRecipients,
      availableUsers,
      emailStats,
      isFormValid,
      handleFileUpload,
      removeAttachment,
      formatFileSize,
      formatText,
      useTemplate,
      addRecipient,
      applySelectedRecipients,
      removeSelectedRecipient,
      saveDraft,
      previewEmail,
      formatPreviewBody,
      resetForm,
      sendEmail
    }
  }
}
</script>

<style scoped>
.email-composition {
  padding: 2rem 0;
  background: #f8f9fa;
  min-height: 100vh;
}

.card {
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.email-body {
  resize: vertical;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
}

.editor-toolbar {
  border: 1px solid #dee2e6;
  border-bottom: none;
  border-radius: 0.375rem 0.375rem 0 0;
  padding: 0.5rem;
  background: #f8f9fa;
}

.attachment-area {
  border: 2px dashed #dee2e6;
  border-radius: 0.375rem;
  padding: 1rem;
  text-align: center;
  transition: border-color 0.15s ease-in-out;
}

.attachment-area:hover {
  border-color: #0d6efd;
}

.attachment-item {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  background: #f8f9fa;
  border-radius: 0.375rem;
  margin-bottom: 0.5rem;
}

.file-name {
  font-weight: 500;
}

.file-size {
  color: #6c757d;
  font-size: 0.875rem;
}

.template-list .btn {
  text-align: left;
}

.recipient-item {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  border-bottom: 1px solid #dee2e6;
}

.recipient-item:last-child {
  border-bottom: none;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #0d6efd;
}

.stat-label {
  font-size: 0.875rem;
  color: #6c757d;
}

.email-preview {
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 1rem;
}

.preview-header {
  border-bottom: 1px solid #dee2e6;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
}

.preview-field {
  margin-bottom: 0.5rem;
}

.preview-body {
  margin-bottom: 1rem;
}

.preview-attachments {
  border-top: 1px solid #dee2e6;
  padding-top: 1rem;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  border-bottom: 1px solid #dee2e6;
}

.user-item:last-child {
  border-bottom: none;
}

.selected-item {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  background: #e7f3ff;
  border-radius: 0.375rem;
  margin-bottom: 0.5rem;
}

.btn-group .btn {
  border-radius: 6px;
  margin-right: 0.5rem;
}

.btn-group .btn:last-child {
  margin-right: 0;
}
</style>
