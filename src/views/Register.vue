<template>
  <div class="register-container">
    <div class="register-card">
      <div class="card-header">
        <h2 class="app-title">Youth Mental Health</h2>
        <p class="subtitle">Create your account</p>
      </div>
      
      <div class="card-body">
        <form @submit.prevent="handleRegister">
          <!-- Name Field -->
          <div class="form-group">
            <label for="name" class="form-label">Full Name</label>
            <input
              type="text"
              class="form-control"
              id="name"
              v-model="form.name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <!-- Email Field -->
          <div class="form-group">
            <label for="email" class="form-label">Email</label>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="form.email"
              placeholder="Enter email"
              required
            />
          </div>

          <!-- Password Field -->
          <div class="form-group">
            <label for="password" class="form-label">Password</label>
            <input
              type="password"
              class="form-control"
              id="password"
              v-model="form.password"
              placeholder="Enter password"
              required
            />
            <div class="password-requirements">
              <small class="text-muted">
                Password must be at least 6 characters and contain both uppercase and lowercase letters
              </small>
            </div>
          </div>

          <!-- Confirm Password Field -->
          <div class="form-group">
            <label for="confirmPassword" class="form-label">Confirm Password</label>
            <input
              type="password"
              class="form-control"
              id="confirmPassword"
              v-model="form.confirmPassword"
              placeholder="Confirm password"
              required
            />
          </div>

          <!-- Sign Up Button -->
          <button type="submit" class="btn-signup" :disabled="isLoading">
            {{ isLoading ? 'Creating Account...' : 'Create Account' }}
          </button>

          <!-- Error Message -->
          <div v-if="registerError" class="error-message">
            {{ registerError }}
          </div>

          <!-- Success Message -->
          <div v-if="registerSuccess" class="success-message">
            {{ registerSuccess }}
          </div>
        </form>

        <!-- Google Register -->
        <div class="social-login">
          <button @click="handleGoogleRegister" class="btn-google" :disabled="isLoading">
            <i class="fab fa-google me-2"></i>
            Continue with Google
          </button>
        </div>

        <!-- Login Link -->
        <div class="login-link">
          <p>Already have an account? <router-link to="/login">Sign In</router-link></p>
        </div>
      </div>
      
      <div class="card-footer">
        <p class="disclaimer">Access is restricted to authorized users.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, reactive } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import FirebaseAuthService from '@/firebase/authService'

export default {
  name: 'Register',
  setup() {
    const store = useStore()
    const router = useRouter()
    
    const isLoading = ref(false)
    const registerError = ref('')
    const registerSuccess = ref('')
    
    const form = reactive({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    })

    const validateForm = () => {
      if (form.password !== form.confirmPassword) {
        registerError.value = 'Passwords do not match'
        return false
      }
      if (form.password.length < 6) {
        registerError.value = 'Password must be at least 6 characters'
        return false
      }
      if (!/[a-z]/.test(form.password)) {
        registerError.value = 'Password must contain at least one lowercase letter'
        return false
      }
      if (!/[A-Z]/.test(form.password)) {
        registerError.value = 'Password must contain at least one uppercase letter'
        return false
      }
      return true
    }

    const handleRegister = async () => {
      if (!validateForm()) return
      
      isLoading.value = true
      registerError.value = ''
      registerSuccess.value = ''
      
      try {
        // Try Firebase registration first
        const result = await FirebaseAuthService.signUpWithEmail(form.email, form.password, form.name)
        
        if (result.success) {
          const user = result.user
          const userData = {
            id: user.uid,
            email: user.email,
            name: form.name,
            role: result.isAdmin ? 'admin' : 'user',
            avatar: user.photoURL || null
          }
          
          store.commit('SET_USER', userData)
          
          // Save to sessionStorage for persistence across page refreshes
          sessionStorage.setItem('user', JSON.stringify(userData))
          registerSuccess.value = 'Account created successfully!'
          
          setTimeout(() => {
            // Redirect based on user role
            if (result.isAdmin) {
              router.push('/admin-dashboard')
            } else {
              router.push('/')
            }
          }, 1500)
        } else {
          // Fallback to local registration
          const localResult = await store.dispatch('register', {
            name: form.name,
            email: form.email,
            password: form.password
          })
          
          if (localResult.success) {
            registerSuccess.value = 'Account created successfully!'
            setTimeout(() => {
              router.push('/')
            }, 1500)
          } else {
            registerError.value = localResult.error || 'Registration failed'
          }
        }
      } catch (error) {
        console.error('Registration error:', error)
        registerError.value = 'Registration failed. Please try again.'
      } finally {
        isLoading.value = false
      }
    }

    const handleGoogleRegister = async () => {
      isLoading.value = true
      registerError.value = ''
      registerSuccess.value = ''

      try {
        const result = await FirebaseAuthService.signInWithGoogle()
        
        if (result.success) {
          const user = result.user
          const userData = {
            id: user.uid,
            email: user.email,
            name: user.displayName || user.email.split('@')[0],
            role: 'user',
            avatar: user.photoURL || null
          }
          
          store.commit('SET_USER', userData)
          
          // Save to sessionStorage for persistence across page refreshes
          sessionStorage.setItem('user', JSON.stringify(userData))
          registerSuccess.value = 'Account created successfully!'
          
          setTimeout(() => {
            router.push('/')
          }, 1500)
        } else {
          registerError.value = result.error || 'Google registration failed'
        }
      } catch (error) {
        console.error('Google registration error:', error)
        registerError.value = 'Google registration failed. Please try again.'
      } finally {
        isLoading.value = false
      }
    }

    return {
      form,
      isLoading,
      registerError,
      registerSuccess,
      handleRegister,
      handleGoogleRegister
    }
  }
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  padding: 20px;
}

.register-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  overflow: hidden;
}

.card-header {
  text-align: center;
  padding: 2rem 2rem 1rem;
  background: white;
}

.app-title {
  color: #ff6b6b;
  font-size: 2rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
}

.subtitle {
  color: #666;
  font-size: 0.9rem;
  margin: 0;
}

.card-body {
  padding: 0 2rem 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-control:focus {
  outline: none;
  border-color: #ff6b6b;
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

.btn-signup {
  width: 100%;
  padding: 0.75rem;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-bottom: 1rem;
}

.btn-signup:hover:not(:disabled) {
  background: #218838;
}

.btn-signup:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.social-login {
  margin-bottom: 1rem;
}

.btn-google {
  width: 100%;
  padding: 0.75rem;
  background: white;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-google:hover:not(:disabled) {
  background: #f8f9fa;
  border-color: #ccc;
}

.btn-google:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-link {
  text-align: center;
  margin-bottom: 1rem;
}

.login-link p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.login-link a {
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
}

.login-link a:hover {
  text-decoration: underline;
}

.card-footer {
  padding: 1rem 2rem 2rem;
  text-align: center;
}

.disclaimer {
  margin: 0;
  color: #999;
  font-size: 0.8rem;
}

.error-message {
  background: #f8d7da;
  color: #721c24;
  padding: 0.75rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 0.75rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.password-requirements {
  margin-top: 0.5rem;
}

.password-requirements small {
  color: #6c757d;
  font-size: 0.8rem;
  line-height: 1.3;
}

/* Responsive design */
@media (max-width: 480px) {
  .register-container {
    padding: 10px;
  }
  
  .register-card {
    max-width: 100%;
  }
  
  .card-header,
  .card-body,
  .card-footer {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }
}
</style>