<template>
  <div class="support-email-composer">
    <div class="container-fluid">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="page-header">
            <h2 class="page-title">
              <i class="fas fa-heart me-2"></i>
              Mental Health Support Email
            </h2>
            <p class="page-subtitle">
              Send support emails to friends, family, or counselors, and share mental health resources
            </p>
          </div>
        </div>
      </div>

      <!-- Email Composition Form -->
      <div class="row">
        <div class="col-lg-8">
          <div class="card">
            <div class="card-body">
              <form @submit.prevent="sendSupportEmail">
                <!-- Recipient Selection -->
                <div class="mb-3">
                  <label for="recipientType" class="form-label">
                    <i class="fas fa-user-friends me-1"></i>
                    Send To <span class="text-danger">*</span>
                  </label>
                  <select 
                    class="form-select" 
                    id="recipientType"
                    v-model="emailForm.recipientType"
                    @change="onRecipientTypeChange"
                    required
                  >
                    <option value="">Select recipient type</option>
                    <option value="friend">Friend</option>
                    <option value="family">Family</option>
                    <option value="counselor">Counselor</option>
                    <option value="support_group">Support Group</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <!-- Recipient Email -->
                <div class="mb-3">
                  <label for="recipientEmail" class="form-label">
                    <i class="fas fa-envelope me-1"></i>
                    Recipient Email <span class="text-danger">*</span>
                  </label>
                  <input 
                    type="email" 
                    class="form-control" 
                    id="recipientEmail"
                    v-model="emailForm.recipientEmail"
                    placeholder="Enter recipient email address"
                    required
                  />
                </div>

                <!-- Subject -->
                <div class="mb-3">
                  <label for="subject" class="form-label">
                    <i class="fas fa-tag me-1"></i>
                    Email Subject <span class="text-danger">*</span>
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

                <!-- Message Type Selection -->
                <div class="mb-3">
                  <label class="form-label">
                    <i class="fas fa-comment-heart me-1"></i>
                    Email Type
                  </label>
                  <div class="row">
                    <div class="col-md-6">
                      <div class="form-check">
                        <input 
                          class="form-check-input" 
                          type="radio" 
                          id="messageType1"
                          v-model="emailForm.messageType"
                          value="support"
                        />
                        <label class="form-check-label" for="messageType1">
                          <i class="fas fa-hands-helping me-1"></i>
                          Seeking Support
                        </label>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-check">
                        <input 
                          class="form-check-input" 
                          type="radio" 
                          id="messageType2"
                          v-model="emailForm.messageType"
                          value="share_resource"
                        />
                        <label class="form-check-label" for="messageType2">
                          <i class="fas fa-share-alt me-1"></i>
                          Share Resource
                        </label>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-check">
                        <input 
                          class="form-check-input" 
                          type="radio" 
                          id="messageType3"
                          v-model="emailForm.messageType"
                          value="check_in"
                        />
                        <label class="form-check-label" for="messageType3">
                          <i class="fas fa-heart-pulse me-1"></i>
                          Health Check-in
                        </label>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="form-check">
                        <input 
                          class="form-check-input" 
                          type="radio" 
                          id="messageType4"
                          v-model="emailForm.messageType"
                          value="custom"
                        />
                        <label class="form-check-label" for="messageType4">
                          <i class="fas fa-edit me-1"></i>
                          Custom Content
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Message Content -->
                <div class="mb-3">
                  <label for="message" class="form-label">
                    <i class="fas fa-edit me-1"></i>
                    Email Content <span class="text-danger">*</span>
                  </label>
                  <textarea 
                    class="form-control" 
                    id="message"
                    v-model="emailForm.message"
                    rows="8"
                    placeholder="Enter your email content..."
                    required
                  ></textarea>
                  <div class="form-text">
                    <i class="fas fa-lightbulb me-1"></i>
                    Tip: You can share your feelings, seek advice, or share useful mental health resources
                  </div>
                </div>

                <!-- Attachments (removed) -->
                <div class="mb-3" v-if="false">
                  <label class="form-label">
                    <i class="fas fa-paperclip me-1"></i>
                    Attachments (Optional)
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

                <!-- Privacy Options -->
                <div class="mb-3">
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      id="anonymous"
                      v-model="emailForm.anonymous"
                    />
                    <label class="form-check-label" for="anonymous">
                      <i class="fas fa-user-secret me-1"></i>
                      Send anonymously (hide sender information)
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
                      @click="previewEmail"
                      :disabled="sending"
                    >
                      <i class="fas fa-eye me-1"></i>
                      Preview
                    </button>
                    <button 
                      type="submit" 
                      class="btn btn-primary"
                      :disabled="sending || !isFormValid"
                    >
                      <i class="fas fa-paper-plane me-1" :class="{ 'fa-spin': sending }"></i>
                      {{ sending ? 'Sending...' : 'Send Support Email' }}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="col-lg-4">
          <!-- Quick Templates -->
          <div class="card mb-4">
            <div class="card-header">
              <h6 class="mb-0">
                <i class="fas fa-magic me-2"></i>
                Quick Templates
              </h6>
            </div>
            <div class="card-body">
              <div class="template-list">
                <button 
                  v-for="template in supportTemplates" 
                  :key="template.id"
                  class="btn btn-outline-secondary btn-sm w-100 mb-2"
                  @click="useTemplate(template)"
                >
                  {{ template.name }}
                </button>
              </div>
            </div>
          </div>

          <!-- Mental Health Resources -->
          <div class="card mb-4">
            <div class="card-header">
              <h6 class="mb-0">
                <i class="fas fa-book-medical me-2"></i>
                Mental Health Resources
              </h6>
            </div>
            <div class="card-body">
              <div class="resource-list">
                <div 
                  v-for="resource in mentalHealthResources" 
                  :key="resource.id"
                  class="resource-item"
                >
                  <h6>{{ resource.title }}</h6>
                  <p class="small text-muted">{{ resource.description }}</p>
                  <button 
                    class="btn btn-sm btn-outline-primary"
                    @click="insertResource(resource)"
                  >
                    Insert into Email
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Tips -->
          <div class="card">
            <div class="card-header">
              <h6 class="mb-0">
                <i class="fas fa-lightbulb me-2"></i>
                Sending Tips
              </h6>
            </div>
            <div class="card-body">
              <ul class="tips-list">
                <li>Be genuine and empathetic</li>
                <li>Avoid using professional jargon</li>
                <li>Offer specific ways to help</li>
                <li>Respect their privacy</li>
                <li>Encourage seeking professional help</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Preview Modal -->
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
                  <strong>To:</strong> {{ emailForm.recipientEmail }}
                </div>
                <div class="preview-field">
                  <strong>Subject:</strong> {{ emailForm.subject }}
                </div>
                <div class="preview-field">
                  <strong>Type:</strong> {{ getRecipientTypeName(emailForm.recipientType) }} - {{ getMessageTypeName(emailForm.messageType) }}
                </div>
              </div>
              <div class="preview-body">
                <div v-html="formatPreviewMessage(emailForm.message)"></div>
              </div>
              <div v-if="false && attachments.length > 0" class="preview-attachments">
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
            <button type="button" class="btn btn-primary" @click="sendSupportEmail">Send Email</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import CloudEmailService from '@/services/cloudEmailService'

export default {
  name: 'SupportEmailComposer',
  setup() {
    const store = useStore()
    const sending = ref(false)
    const attachments = ref([])

    // Email form data
    const emailForm = ref({
      recipientType: '',
      recipientEmail: '',
      subject: '',
      messageType: 'support',
      message: '',
      anonymous: false
    })

    // Support email templates
    const supportTemplates = ref([
      {
        id: 1,
        name: 'Seeking Support',
        subject: 'I need your support',
        message: `Dear friend,

I've been going through some challenges lately and would really appreciate your support and advice.

[Describe your situation here]

If you have time, I'd love to chat with you. Your support means a lot to me.

Thank you for understanding.

Best regards,
[Your name]`
      },
      {
        id: 2,
        name: 'Share Resource',
        subject: 'Sharing a useful mental health resource',
        message: `Hello,

I wanted to share a mental health resource that I found very helpful:

[Resource description]

This resource has helped me a lot, and I hope it can help you too. If you have any questions or want to discuss, feel free to reach out.

Best,
[Your name]`
      },
      {
        id: 3,
        name: 'Health Check-in',
        subject: 'Just checking in on you',
        message: `Hello,

How have you been lately? I wanted to check in and see how you're doing.

If you'd like to share, I'm here to listen. Remember, seeking help is a sign of strength.

If you need any support, I'm here for you.

With care,
[Your name]`
      }
    ])

    // Mental health resources
    const mentalHealthResources = ref([
      {
        id: 1,
        title: 'Deep Breathing Exercise',
        description: 'Simple breathing techniques to relieve anxiety',
        content: '\n\n**Deep Breathing Exercise:**\n1. Find a quiet place to sit\n2. Inhale slowly for 4 seconds\n3. Hold your breath for 4 seconds\n4. Exhale slowly for 6 seconds\n5. Repeat several times\n\nThis exercise can help you relax both body and mind.'
      },
      {
        id: 2,
        title: 'Mindfulness Meditation',
        description: 'Basic meditation guidance',
        content: '\n\n**Mindfulness Meditation:**\n1. Focus on the present moment\n2. Observe your thoughts without judgment\n3. Pay attention to your breathing\n4. When your mind wanders, gently return to your breath\n\nJust 5-10 minutes daily can bring positive changes.'
      },
      {
        id: 3,
        title: 'Emotion Journal',
        description: 'Method for recording and tracking emotions',
        content: '\n\n**Emotion Journal:**\n1. Record your emotions daily\n2. Write down what triggered the emotions\n3. Note how you coped with them\n4. Observe emotional patterns\n\nThis helps you better understand and manage your emotions.'
      }
    ])

    // Computed properties
    const isFormValid = computed(() => {
      return emailForm.value.recipientType && 
             emailForm.value.recipientEmail && 
             emailForm.value.subject && 
             emailForm.value.message
    })

    // Methods
    const onRecipientTypeChange = () => {
      // Auto-fill subject based on recipient type
      const subjectMap = {
        'friend': 'Care from a friend',
        'family': 'Family support',
        'counselor': 'Mental health consultation',
        'support_group': 'Support group sharing',
        'other': 'Mental health support'
      }
      
      if (emailForm.value.recipientType && !emailForm.value.subject) {
        emailForm.value.subject = subjectMap[emailForm.value.recipientType] || 'Mental health support'
      }
    }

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

    const useTemplate = (template) => {
      emailForm.value.subject = template.subject
      emailForm.value.message = template.message
    }

    const insertResource = (resource) => {
      emailForm.value.message += resource.content
    }

    const previewEmail = () => {
      const modal = new bootstrap.Modal(document.getElementById('previewModal'))
      modal.show()
    }

    const formatPreviewMessage = (message) => {
      return message.replace(/\n/g, '<br>')
    }

    const getRecipientTypeName = (type) => {
      const typeMap = {
        'friend': 'Friend',
        'family': 'Family',
        'counselor': 'Counselor',
        'support_group': 'Support Group',
        'other': 'Other'
      }
      return typeMap[type] || type
    }

    const getMessageTypeName = (type) => {
      const typeMap = {
        'support': 'Seeking Support',
        'share_resource': 'Share Resource',
        'check_in': 'Health Check-in',
        'custom': 'Custom Content'
      }
      return typeMap[type] || type
    }

    const resetForm = () => {
      emailForm.value = {
        recipientType: '',
        recipientEmail: '',
        subject: '',
        messageType: 'support',
        message: '',
        anonymous: false
      }
      attachments.value = []
    }

    const sendSupportEmail = async () => {
      if (!isFormValid.value) return

      sending.value = true
      try {
        // Prepare email data
        const currentUser = store.getters.currentUser
        const senderName = emailForm.value.anonymous ? 'Anonymous User' : (currentUser?.name || 'User')
        
        const emailData = {
          to: [emailForm.value.recipientEmail],
          cc: [],
          subject: emailForm.value.subject,
          text: emailForm.value.message,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
                <h2 style="margin: 0;">💙 Mental Health Support Email</h2>
                <p style="margin: 10px 0 0 0; opacity: 0.9;">From Youth Mental Health Platform</p>
              </div>
              <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px;">
                <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                  <p style="margin: 0 0 15px 0; color: #666;">From: ${senderName}</p>
                  <p style="margin: 0 0 15px 0; color: #666;">Type: ${getRecipientTypeName(emailForm.value.recipientType)} - ${getMessageTypeName(emailForm.value.messageType)}</p>
                </div>
                <div style="background: white; padding: 20px; border-radius: 8px; line-height: 1.6;">
                  ${emailForm.value.message.replace(/\n/g, '<br>')}
                </div>
                <div style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #2196f3;">
                  <p style="margin: 0; color: #1976d2; font-size: 14px;">
                    <strong>💡 Friendly Reminder:</strong> If you need professional mental health support, please consider contacting a professional counselor or mental health organization.
                  </p>
                </div>
              </div>
            </div>
          `,
          attachments: attachments.value,
          priority: 'normal',
          readReceipt: false
        }

        // Send email using CloudEmailService
        const result = await CloudEmailService.sendSupportEmail(emailData)
        
        if (result.success) {
          alert('Support email sent successfully! 💙')
          resetForm()
        } else {
          alert(`Failed to send: ${result.message}`)
        }
      } catch (error) {
        console.error('Error sending support email:', error)
        alert('An error occurred while sending the email, please try again')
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
      attachments,
      emailForm,
      supportTemplates,
      mentalHealthResources,
      isFormValid,
      onRecipientTypeChange,
      handleFileUpload,
      removeAttachment,
      formatFileSize,
      useTemplate,
      insertResource,
      previewEmail,
      formatPreviewMessage,
      getRecipientTypeName,
      getMessageTypeName,
      resetForm,
      sendSupportEmail
    }
  }
}
</script>

<style scoped>
.support-email-composer {
  min-height: 100vh;
  background: #f8f9fa;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 0;
}

.attachment-area {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border: 2px dashed #dee2e6;
}

.attachment-item {
  display: flex;
  align-items: center;
  padding: 8px;
  background: white;
  border-radius: 4px;
  margin-bottom: 5px;
}

.file-name {
  font-weight: 500;
}

.file-size {
  color: #6c757d;
  font-size: 0.9em;
}

.template-list .btn {
  text-align: left;
}

.resource-item {
  padding: 15px;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  margin-bottom: 10px;
}

.resource-item h6 {
  color: #495057;
  margin-bottom: 5px;
}

.tips-list {
  list-style: none;
  padding: 0;
}

.tips-list li {
  padding: 5px 0;
  color: #6c757d;
}

.tips-list li:before {
  content: "💡 ";
  margin-right: 5px;
}

.email-preview {
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.preview-header {
  background: #f8f9fa;
  padding: 15px;
  border-bottom: 1px solid #dee2e6;
}

.preview-field {
  margin-bottom: 8px;
}

.preview-body {
  padding: 20px;
  line-height: 1.6;
}

.preview-attachments {
  background: #f8f9fa;
  padding: 15px;
  border-top: 1px solid #dee2e6;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 1.5rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .page-header {
    padding: 1.5rem;
  }
}
</style>
