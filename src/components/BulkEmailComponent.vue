<template>
  <div class="bulk-email-component">
    <div class="card">
      <div class="card-header">
        <h5 class="mb-0">
          <i class="fas fa-envelope-open-text me-2"></i>
          Bulk Email Management
        </h5>
      </div>
      <div class="card-body">
        <!-- Email Campaign Form -->
        <form @submit.prevent="handleSubmit" novalidate>
          <!-- Recipient Selection -->
          <div class="mb-4">
            <label class="form-label">
              <i class="fas fa-users me-2"></i>
              Select Recipients <span class="text-danger">*</span>
            </label>
            <div class="recipient-selection">
              <div class="row">
                <div class="col-md-6">
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="radio" 
                      id="recipientGroup" 
                      v-model="recipientType" 
                      value="group"
                    />
                    <label class="form-check-label" for="recipientGroup">
                      Send to User Group
                    </label>
                  </div>
                  <select 
                    v-if="recipientType === 'group'"
                    class="form-select mt-2" 
                    v-model="selectedGroup"
                    @change="onGroupChange"
                    required
                  >
                    <option value="">Select a user group</option>
                    <option v-for="group in userGroups" :key="group.id" :value="group.id">
                      {{ group.name }} ({{ group.userCount }} users)
                    </option>
                  </select>
                </div>
                <div class="col-md-6">
                  <div class="form-check">
                    <input 
                      class="form-check-input" 
                      type="radio" 
                      id="recipientCustom" 
                      v-model="recipientType" 
                      value="custom"
                    />
                    <label class="form-check-label" for="recipientCustom">
                      Custom Recipients
                    </label>
                  </div>
                  <div v-if="recipientType === 'custom'" class="mt-2">
                    <textarea 
                      class="form-control" 
                      v-model="customRecipients"
                      placeholder="Enter email addresses separated by commas"
                      rows="3"
                    ></textarea>
                    <div class="form-text">
                      Separate multiple email addresses with commas
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Template Selection -->
          <div class="mb-4">
            <label for="emailTemplate" class="form-label">
              <i class="fas fa-file-alt me-2"></i>
              Email Template
            </label>
            <select 
              class="form-select" 
              id="emailTemplate"
              v-model="selectedTemplate"
              @change="onTemplateChange"
            >
              <option value="">Choose a template (optional)</option>
              <option v-for="template in emailTemplates" :key="template.id" :value="template.id">
                {{ template.name }} - {{ template.category }}
              </option>
            </select>
            <div v-if="selectedTemplate" class="template-preview mt-2">
              <div class="alert alert-info">
                <h6>Template Preview:</h6>
                <p><strong>Subject:</strong> {{ getTemplatePreview().subject }}</p>
                <div v-html="getTemplatePreview().content"></div>
              </div>
            </div>
          </div>

          <!-- Email Subject -->
          <div class="mb-3">
            <label for="emailSubject" class="form-label">
              <i class="fas fa-tag me-2"></i>
              Email Subject <span class="text-danger">*</span>
            </label>
            <input
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.subject, 'is-valid': !errors.subject && form.subject }"
              id="emailSubject"
              v-model="form.subject"
              @blur="validateSubject"
              @input="clearError('subject')"
              placeholder="Enter email subject"
              required
            />
            <div v-if="errors.subject" class="invalid-feedback">
              {{ errors.subject }}
            </div>
          </div>

          <!-- Email Content -->
          <div class="mb-4">
            <label for="emailContent" class="form-label">
              <i class="fas fa-edit me-2"></i>
              Email Content <span class="text-danger">*</span>
            </label>
            <div class="email-editor">
              <div class="editor-toolbar">
                <button type="button" class="btn btn-sm btn-outline-secondary" @click="insertVariable">
                  <i class="fas fa-code me-1"></i>
                  Insert Variable
                </button>
                <button type="button" class="btn btn-sm btn-outline-secondary" @click="togglePreview">
                  <i class="fas fa-eye me-1"></i>
                  {{ showPreview ? 'Edit' : 'Preview' }}
                </button>
              </div>
              
              <div v-if="!showPreview">
                <textarea
                  class="form-control"
                  :class="{ 'is-invalid': errors.content, 'is-valid': !errors.content && form.content }"
                  id="emailContent"
                  v-model="form.content"
                  @blur="validateContent"
                  @input="clearError('content')"
                  rows="10"
                  placeholder="Enter email content (HTML supported)"
                  required
                ></textarea>
                <div class="form-text">
                  You can use HTML tags and variables like {{userName}}, {{userEmail}}, etc.
                </div>
              </div>
              
              <div v-else class="preview-content">
                <div class="preview-header">
                  <h6>Email Preview</h6>
                </div>
                <div class="preview-body" v-html="processedContent"></div>
              </div>
            </div>
            <div v-if="errors.content" class="invalid-feedback">
              {{ errors.content }}
            </div>
          </div>

          <!-- Template Variables -->
          <div v-if="templateVariables.length > 0" class="mb-4">
            <label class="form-label">
              <i class="fas fa-cogs me-2"></i>
              Template Variables
            </label>
            <div class="variables-grid">
              <div v-for="variable in templateVariables" :key="variable" class="variable-item">
                <label :for="`var_${variable}`" class="form-label">{{ variable }}</label>
                <input
                  type="text"
                  class="form-control form-control-sm"
                  :id="`var_${variable}`"
                  v-model="templateVariableValues[variable]"
                  :placeholder="`Enter value for ${variable}`"
                />
              </div>
            </div>
          </div>

          <!-- Scheduling Options -->
          <div class="mb-4">
            <label class="form-label">
              <i class="fas fa-clock me-2"></i>
              Scheduling Options
            </label>
            <div class="scheduling-options">
              <div class="form-check">
                <input 
                  class="form-check-input" 
                  type="radio" 
                  id="sendNow" 
                  v-model="sendOption" 
                  value="now"
                />
                <label class="form-check-label" for="sendNow">
                  Send Now
                </label>
              </div>
              <div class="form-check">
                <input 
                  class="form-check-input" 
                  type="radio" 
                  id="scheduleLater" 
                  v-model="sendOption" 
                  value="schedule"
                />
                <label class="form-check-label" for="scheduleLater">
                  Schedule for Later
                </label>
              </div>
            </div>
            
            <div v-if="sendOption === 'schedule'" class="mt-2">
              <input
                type="datetime-local"
                class="form-control"
                v-model="scheduledDateTime"
                :min="minDateTime"
              />
            </div>
          </div>

          <!-- Recipient Preview -->
          <div v-if="recipientCount > 0" class="mb-4">
            <div class="alert alert-info">
              <h6>
                <i class="fas fa-info-circle me-2"></i>
                Recipient Summary
              </h6>
              <p class="mb-0">
                <strong>{{ recipientCount }}</strong> recipients will receive this email
                <span v-if="selectedGroup">from group "{{ getSelectedGroupName() }}"</span>
              </p>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="d-flex justify-content-between">
            <button type="button" class="btn btn-secondary" @click="resetForm">
              <i class="fas fa-undo me-2"></i>
              Reset Form
            </button>
            <div>
              <button type="button" class="btn btn-outline-primary me-2" @click="previewEmail">
                <i class="fas fa-eye me-2"></i>
                Preview
              </button>
              <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
                <i class="fas fa-paper-plane me-2" :class="{ 'fa-spin': isSubmitting }"></i>
                {{ isSubmitting ? 'Sending...' : (sendOption === 'schedule' ? 'Schedule Email' : 'Send Email') }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import UserManagementService from '@/services/userManagementService'

export default {
  name: 'BulkEmailComponent',
  emits: ['email-sent', 'email-scheduled', 'form-reset'],
  setup(props, { emit }) {
    const isSubmitting = ref(false)
    const showPreview = ref(false)
    const userGroups = ref([])
    const emailTemplates = ref([])
    const templateVariables = ref([])
    const templateVariableValues = ref({})
    
    const recipientType = ref('group')
    const selectedGroup = ref('')
    const customRecipients = ref('')
    const selectedTemplate = ref('')
    const sendOption = ref('now')
    const scheduledDateTime = ref('')
    
    const form = ref({
      subject: '',
      content: ''
    })

    const errors = ref({})

    // Computed properties
    const recipientCount = computed(() => {
      if (recipientType.value === 'group' && selectedGroup.value) {
        const group = userGroups.value.find(g => g.id === parseInt(selectedGroup.value))
        return group ? group.userCount : 0
      } else if (recipientType.value === 'custom' && customRecipients.value) {
        return customRecipients.value.split(',').filter(email => email.trim()).length
      }
      return 0
    })

    const processedContent = computed(() => {
      if (!form.value.content) return ''
      
      let content = form.value.content
      
      // Replace template variables
      Object.keys(templateVariableValues.value).forEach(key => {
        const regex = new RegExp(`{{${key}}}`, 'g')
        content = content.replace(regex, templateVariableValues.value[key] || `{{${key}}}`)
      })
      
      return content
    })

    const minDateTime = computed(() => {
      const now = new Date()
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
      return now.toISOString().slice(0, 16)
    })

    // Methods
    const loadData = () => {
      userGroups.value = UserManagementService.getAllUserGroups()
      emailTemplates.value = UserManagementService.getAllEmailTemplates()
    }

    const onGroupChange = () => {
      // Update recipient count when group changes
    }

    const onTemplateChange = () => {
      if (selectedTemplate.value) {
        const template = UserManagementService.getEmailTemplateById(selectedTemplate.value)
        if (template) {
          form.value.subject = template.subject
          form.value.content = template.content
          templateVariables.value = template.variables
          
          // Initialize template variable values
          template.variables.forEach(variable => {
            templateVariableValues.value[variable] = ''
          })
        }
      } else {
        templateVariables.value = []
        templateVariableValues.value = {}
      }
    }

    const getTemplatePreview = () => {
      if (!selectedTemplate.value) return { subject: '', content: '' }
      
      const template = UserManagementService.getEmailTemplateById(selectedTemplate.value)
      return template || { subject: '', content: '' }
    }

    const getSelectedGroupName = () => {
      const group = userGroups.value.find(g => g.id === parseInt(selectedGroup.value))
      return group ? group.name : ''
    }

    const insertVariable = () => {
      const variables = ['userName', 'userEmail', 'userRole', 'currentDate', 'currentTime']
      const selectedVariable = prompt('Select a variable to insert:', variables.join(', '))
      
      if (selectedVariable && variables.includes(selectedVariable)) {
        const textarea = document.getElementById('emailContent')
        const start = textarea.selectionStart
        const end = textarea.selectionEnd
        const text = textarea.value
        const before = text.substring(0, start)
        const after = text.substring(end, text.length)
        
        form.value.content = before + `{{${selectedVariable}}}` + after
        
        // Set cursor position after inserted variable
        setTimeout(() => {
          textarea.focus()
          textarea.setSelectionRange(start + selectedVariable.length + 4, start + selectedVariable.length + 4)
        }, 0)
      }
    }

    const togglePreview = () => {
      showPreview.value = !showPreview.value
    }

    const previewEmail = () => {
      if (!validateForm()) {
        alert('Please fix the form errors before previewing')
        return
      }
      
      showPreview.value = true
    }

    const validateSubject = () => {
      if (!form.value.subject.trim()) {
        errors.value.subject = 'Email subject is required'
      } else if (form.value.subject.trim().length < 5) {
        errors.value.subject = 'Subject must be at least 5 characters'
      } else {
        delete errors.value.subject
      }
    }

    const validateContent = () => {
      if (!form.value.content.trim()) {
        errors.value.content = 'Email content is required'
      } else if (form.value.content.trim().length < 10) {
        errors.value.content = 'Content must be at least 10 characters'
      } else {
        delete errors.value.content
      }
    }

    const clearError = (field) => {
      delete errors.value[field]
    }

    const validateForm = () => {
      const newErrors = {}
      
      if (!form.value.subject.trim()) {
        newErrors.subject = 'Email subject is required'
      }
      
      if (!form.value.content.trim()) {
        newErrors.content = 'Email content is required'
      }
      
      if (recipientType.value === 'group' && !selectedGroup.value) {
        newErrors.recipients = 'Please select a user group'
      }
      
      if (recipientType.value === 'custom' && !customRecipients.value.trim()) {
        newErrors.recipients = 'Please enter custom recipients'
      }
      
      if (sendOption.value === 'schedule' && !scheduledDateTime.value) {
        newErrors.schedule = 'Please select a scheduled date and time'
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
        const campaignData = {
          subject: form.value.subject.trim(),
          content: processedContent.value,
          templateId: selectedTemplate.value,
          templateName: selectedTemplate.value ? emailTemplates.value.find(t => t.id === selectedTemplate.value)?.name : 'Custom',
          groupId: recipientType.value === 'group' ? parseInt(selectedGroup.value) : null,
          customRecipients: recipientType.value === 'custom' ? customRecipients.value.split(',').map(email => email.trim()).filter(email => email) : [],
          scheduledAt: sendOption.value === 'schedule' ? scheduledDateTime.value : null,
          variables: templateVariableValues.value
        }

        if (sendOption.value === 'now') {
          const result = await UserManagementService.sendBulkEmail(campaignData)
          emit('email-sent', result)
        } else {
          // Schedule email (would be implemented with a scheduling service)
          emit('email-scheduled', campaignData)
        }

        resetForm()

      } catch (error) {
        console.error('Error sending bulk email:', error)
        alert('Error sending email. Please try again.')
      } finally {
        isSubmitting.value = false
      }
    }

    const resetForm = () => {
      form.value = {
        subject: '',
        content: ''
      }
      errors.value = {}
      recipientType.value = 'group'
      selectedGroup.value = ''
      customRecipients.value = ''
      selectedTemplate.value = ''
      sendOption.value = 'now'
      scheduledDateTime.value = ''
      templateVariables.value = []
      templateVariableValues.value = {}
      showPreview.value = false
      emit('form-reset')
    }

    onMounted(() => {
      loadData()
    })

    return {
      isSubmitting,
      showPreview,
      userGroups,
      emailTemplates,
      templateVariables,
      templateVariableValues,
      recipientType,
      selectedGroup,
      customRecipients,
      selectedTemplate,
      sendOption,
      scheduledDateTime,
      form,
      errors,
      recipientCount,
      processedContent,
      minDateTime,
      onGroupChange,
      onTemplateChange,
      getTemplatePreview,
      getSelectedGroupName,
      insertVariable,
      togglePreview,
      previewEmail,
      validateSubject,
      validateContent,
      clearError,
      handleSubmit,
      resetForm
    }
  }
}
</script>

<style scoped>
.bulk-email-component {
  max-width: 1000px;
  margin: 0 auto;
}

.recipient-selection {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.template-preview {
  max-height: 300px;
  overflow-y: auto;
}

.email-editor {
  border: 1px solid #dee2e6;
  border-radius: 8px;
  overflow: hidden;
}

.editor-toolbar {
  background: #f8f9fa;
  padding: 10px;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  gap: 10px;
}

.preview-content {
  background: white;
  min-height: 200px;
}

.preview-header {
  background: #f8f9fa;
  padding: 10px 15px;
  border-bottom: 1px solid #dee2e6;
}

.preview-body {
  padding: 15px;
}

.variables-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.variable-item {
  background: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #dee2e6;
}

.scheduling-options {
  display: flex;
  gap: 20px;
}

.form-check {
  display: flex;
  align-items: center;
}

.form-check-input {
  margin-right: 8px;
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
  .bulk-email-component {
    margin: 0 15px;
  }
  
  .recipient-selection .row {
    flex-direction: column;
  }
  
  .variables-grid {
    grid-template-columns: 1fr;
  }
  
  .scheduling-options {
    flex-direction: column;
    gap: 10px;
  }
  
  .editor-toolbar {
    flex-wrap: wrap;
  }
}
</style>
