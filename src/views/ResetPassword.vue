<template>
  <div class="reset-password-container">
    <div class="reset-password-card-wrapper">
      <div class="reset-password-card">
        <div class="card">
          <div class="card-header">
            <h2 class="text-white mb-0">
              <i class="fas fa-key me-2"></i>
              Reset Password
            </h2>
          </div>
          
          <div class="card-body">
            <div class="form-section">
              <div v-if="!emailSent" class="mb-3">
                <small class="text-muted">
                  <span class="text-danger">*</span> indicates required fields
                </small>
              </div>
              
              <!-- Email Input Form -->
              <form v-if="!emailSent" @submit.prevent="handlePasswordReset" novalidate>
                <div class="mb-4">
                  <label for="email" class="form-label">Email Address <span class="text-danger">*</span></label>
                  <input
                    type="email"
                    class="form-control"
                    :class="{ 'is-invalid': errors.email, 'is-valid': !errors.email && form.email }"
                    id="email"
                    v-model="form.email"
                    @blur="validateEmailField"
                    @input="clearError('email')"
                    placeholder="Enter your email address"
                    required
                  />
                  <div v-if="errors.email" class="invalid-feedback">
                    {{ errors.email }}
                  </div>
                </div>

                <div class="d-grid mb-3">
                  <button
                    type="submit"
                    class="btn btn-primary"
                    :disabled="isLoading || !isFormValid"
                  >
                    <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    {{ isLoading ? 'Sending...' : 'Send Reset Link' }}
                  </button>
                </div>

                <div v-if="resetError" class="alert alert-danger">
                  {{ resetError }}
                </div>
              </form>

              <!-- Success Message -->
              <div v-if="emailSent" class="text-center">
                <div class="mb-4">
                  <i class="fas fa-check-circle text-success" style="font-size: 3rem;"></i>
                </div>
                <h4 class="text-success mb-3">Email Sent Successfully!</h4>
                <p class="mb-4">
                  We've sent a password reset link to <strong>{{ form.email }}</strong>. 
                  Please check your email and click the link to reset your password.
                </p>
                <div class="alert alert-info">
                  <i class="fas fa-info-circle me-2"></i>
                  The reset link will expire in 24 hours for security reasons.
                </div>
                <div class="d-grid gap-2">
                  <button @click="resendEmail" class="btn btn-outline-primary" :disabled="isLoading">
                    <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    Resend Email
                  </button>
                  <router-link to="/login" class="btn btn-secondary">
                    Back to Login
                  </router-link>
                </div>
              </div>
            </div>

            <div class="bottom-section">
              <hr class="my-4" />
              <div class="text-center">
                <p class="mb-2">
                  Remember your password?
                  <router-link to="/login" class="text-decoration-none">
                    Sign In Now
                  </router-link>
                </p>
                <p class="mb-0">
                  Don't have an account?
                  <router-link to="/register" class="text-decoration-none">
                    Create Account
                  </router-link>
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
import { ref, computed, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { validateEmail, preventXSS } from '@/utils/security'
import CloudEmailService from '@/services/cloudEmailService'

export default {
  name: 'ResetPassword',
  setup() {
    const router = useRouter()

    const isLoading = ref(false)
    const resetError = ref('')
    const emailSent = ref(false)

    const form = reactive({
      email: ''
    })

    const errors = reactive({
      email: ''
    })

    const validateEmailField = () => {
      if (!form.email) {
        errors.email = 'Email is required'
      } else if (!validateEmail(form.email)) {
        errors.email = 'Please enter a valid email address'
      } else {
        errors.email = ''
      }
    }

    const clearError = (field) => {
      errors[field] = ''
      resetError.value = ''
    }

    const isFormValid = computed(() => {
      return form.email && !errors.email
    })

    const handlePasswordReset = async () => {
      validateEmailField()

      if (!isFormValid.value) {
        return
      }

      isLoading.value = true
      resetError.value = ''

      try {
        // Generate reset link
        const resetLink = `${window.location.origin}/reset-password?token=${Date.now()}`
        
        // Send password reset email via Cloud Functions
        const result = await CloudEmailService.sendPasswordResetEmail(
          form.email.trim().toLowerCase(),
          resetLink
        )

        if (result.success) {
          emailSent.value = true
          console.log('Password reset email sent successfully')
        } else {
          resetError.value = result.error || 'Failed to send reset email. Please try again.'
        }
      } catch (error) {
        console.error('Password reset error:', error)
        resetError.value = 'An error occurred. Please try again later.'
      } finally {
        isLoading.value = false
      }
    }

    const resendEmail = async () => {
      await handlePasswordReset()
    }

    onMounted(() => {
      // Component mounted
    })

    return {
      form,
      errors,
      isLoading,
      resetError,
      emailSent,
      isFormValid,
      validateEmailField,
      clearError,
      handlePasswordReset,
      resendEmail
    }
  }
}
</script>

<style scoped>
.reset-password-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.reset-password-card-wrapper {
  width: 100%;
  max-width: 500px;
  aspect-ratio: 0.8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.reset-password-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card {
  border: none;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-header {
  border-radius: 20px 20px 0 0 !important;
  background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
  padding: 1.5rem;
  flex-shrink: 0;
}

.card-body {
  padding: 2rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.form-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  overflow-y: auto;
}

.bottom-section {
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .reset-password-container {
    padding: 1rem;
  }
  
  .reset-password-card-wrapper {
    max-width: 100%;
    aspect-ratio: 0.9;
  }
  
  .card-body {
    padding: 1.5rem;
  }
}
</style>

