<template>
  <div class="login-container">
    <div class="login-card">
      <div class="card-header">
        <h2 class="app-title">Youth Mental Health</h2>
        <p class="subtitle">Please sign in to continue</p>
      </div>
      
      <div class="card-body">
        <form @submit.prevent="handleLogin">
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
          </div>

          <!-- Sign In Button -->
          <button type="submit" class="btn-signin" :disabled="isLoading">
            {{ isLoading ? 'Signing In...' : 'Sign In' }}
          </button>

          <!-- Error Message -->
          <div v-if="loginError" class="error-message">
            {{ loginError }}
          </div>
        </form>

        <!-- Google Login -->
        <div class="social-login">
          <button @click="handleGoogleLogin" class="btn-google" :disabled="isLoading">
            <i class="fab fa-google me-2"></i>
            Continue with Google
          </button>
        </div>

               <!-- Register Link -->
               <div class="register-link">
                 <p>Don't have an account? <router-link to="/register">Create Account</router-link></p>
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
  name: 'Login',
  setup() {
    const store = useStore()
    const router = useRouter()
    
    const isLoading = ref(false)
    const loginError = ref('')
    
    const form = reactive({
      email: '',
      password: ''
    })

    const handleLogin = async () => {
      isLoading.value = true
      loginError.value = ''
      
      try {
        // Try Firebase authentication first
        const result = await FirebaseAuthService.signInWithEmail(form.email, form.password)
        
        if (result.success) {
          const user = result.user
          const userData = {
            id: user.uid,
            email: user.email,
            name: user.displayName || user.email.split('@')[0],
            role: result.isAdmin ? 'admin' : 'user',
            avatar: user.photoURL || null
          }
          
          store.commit('SET_USER', userData)
          
          // Save to sessionStorage for persistence across page refreshes
          sessionStorage.setItem('user', JSON.stringify(userData))
          
          // Redirect based on user role
          if (result.isAdmin) {
            router.push('/admin-dashboard')
          } else {
            router.push('/')
          }
        } else {
          // Fallback to local authentication
          const localResult = await store.dispatch('login', {
            email: form.email,
            password: form.password
          })
          
          if (localResult.success) {
            router.push('/')
          } else {
            loginError.value = 'Account or password error, please try again.'
          }
        }
      } catch (error) {
        console.error('Login error:', error)
        loginError.value = 'Account or password error, please try again.'
      } finally {
        isLoading.value = false
      }
    }

    const handleGoogleLogin = async () => {
      isLoading.value = true
      loginError.value = ''

      try {
        const result = await FirebaseAuthService.signInWithGoogle()
        
        if (result.success) {
          const user = result.user
          const userData = {
            id: user.uid,
            email: user.email,
            name: user.displayName || user.email.split('@')[0],
            role: result.isAdmin ? 'admin' : 'user',
            avatar: user.photoURL || null
          }
          
          store.commit('SET_USER', userData)
          
          // Save to sessionStorage for persistence across page refreshes
          sessionStorage.setItem('user', JSON.stringify(userData))
          
          // Redirect based on user role
          if (result.isAdmin) {
            router.push('/admin-dashboard')
          } else {
            router.push('/')
          }
        } else {
          loginError.value = 'Account or password error, please try again.'
        }
      } catch (error) {
        console.error('Google login error:', error)
        loginError.value = 'Account or password error, please try again.'
      } finally {
        isLoading.value = false
      }
    }

    return {
      form,
      isLoading,
      loginError,
      handleLogin,
      handleGoogleLogin
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
  padding: 20px;
}

.login-card {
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

.btn-signin {
  width: 100%;
  padding: 0.75rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-bottom: 1rem;
}

.btn-signin:hover:not(:disabled) {
  background: #0056b3;
}

.btn-signin:disabled {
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

.register-link {
  text-align: center;
  margin-bottom: 1rem;
}

.register-link p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.register-link a {
  color: #007bff;
  text-decoration: none;
  font-weight: 500;
}

.register-link a:hover {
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

/* Responsive design */
@media (max-width: 480px) {
  .login-container {
    padding: 10px;
  }
  
  .login-card {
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