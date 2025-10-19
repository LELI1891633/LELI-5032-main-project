<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h5>Firebase Connection Test</h5>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <label class="form-label">Test Firebase Auth</label>
              <button @click="testFirebaseAuth" class="btn btn-primary" :disabled="testing">
                {{ testing ? 'Testing...' : 'Test Firebase Auth' }}
              </button>
            </div>
            
            <div v-if="testResult" class="alert" :class="testResult.success ? 'alert-success' : 'alert-danger'">
              <h6>{{ testResult.success ? '✅ Success' : '❌ Error' }}</h6>
              <p>{{ testResult.message }}</p>
              <details v-if="testResult.details">
                <summary>Details</summary>
                <pre>{{ testResult.details }}</pre>
              </details>
            </div>

            <div class="mt-3">
              <h6>Firebase Config:</h6>
              <ul class="list-unstyled">
                <li><strong>Project ID:</strong> {{ firebaseConfig.projectId }}</li>
                <li><strong>Auth Domain:</strong> {{ firebaseConfig.authDomain }}</li>
                <li><strong>API Key:</strong> {{ firebaseConfig.apiKey.substring(0, 10) }}...</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { auth } from '@/firebase/config'
import { signInAnonymously } from 'firebase/auth'

export default {
  name: 'FirebaseTest',
  setup() {
    const testing = ref(false)
    const testResult = ref(null)

    const firebaseConfig = {
      projectId: 'a3-5032-leli',
      authDomain: 'a3-5032-leli.firebaseapp.com',
      apiKey: 'AIzaSyBi8IwZNQP5hJ1A3qZqw3m6ss1TIisWMpE'
    }

    const testFirebaseAuth = async () => {
      testing.value = true
      testResult.value = null

      try {
        // Test Firebase Auth connection
        const result = await signInAnonymously(auth)
        
        testResult.value = {
          success: true,
          message: 'Firebase Auth is working correctly!',
          details: {
            uid: result.user.uid,
            isAnonymous: result.user.isAnonymous,
            authDomain: auth.config.authDomain
          }
        }
      } catch (error) {
        testResult.value = {
          success: false,
          message: `Firebase Auth Error: ${error.message}`,
          details: {
            code: error.code,
            message: error.message,
            stack: error.stack
          }
        }
      } finally {
        testing.value = false
      }
    }

    return {
      testing,
      testResult,
      firebaseConfig,
      testFirebaseAuth
    }
  }
}
</script>
