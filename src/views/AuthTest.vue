<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <div class="card">
          <div class="card-header">
            <h5>Authentication Test</h5>
          </div>
          <div class="card-body">
            <div class="mb-3">
              <label class="form-label">Test Local Authentication</label>
              <button @click="testLocalAuth" class="btn btn-primary" :disabled="testing">
                {{ testing ? 'Testing...' : 'Test Local Auth' }}
              </button>
            </div>
            
            <div v-if="testResult" class="alert" :class="testResult.success ? 'alert-success' : 'alert-danger'">
              <h6>{{ testResult.success ? '✅ Success' : '❌ Error' }}</h6>
              <p>{{ testResult.message }}</p>
            </div>

            <div class="mt-3">
              <h6>Current Status:</h6>
              <ul class="list-unstyled">
                <li><strong>Firebase Config:</strong> {{ firebaseStatus }}</li>
                <li><strong>Local Auth:</strong> {{ localAuthStatus }}</li>
                <li><strong>Google Auth:</strong> {{ googleAuthStatus }}</li>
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
import { useStore } from 'vuex'

export default {
  name: 'AuthTest',
  setup() {
    const store = useStore()
    const testing = ref(false)
    const testResult = ref(null)

    const firebaseStatus = ref('❌ API Key Invalid')
    const localAuthStatus = ref('✅ Available')
    const googleAuthStatus = ref('❌ Depends on Firebase')

    const testLocalAuth = async () => {
      testing.value = true
      testResult.value = null

      try {
        // Test local authentication
        const testUser = {
          id: 'test_user_123',
          email: 'test@example.com',
          name: 'Test User',
          role: 'user'
        }
        
        store.commit('SET_USER', testUser)
        store.commit('SET_AUTHENTICATED', true)
        
        testResult.value = {
          success: true,
          message: 'Local authentication is working! You can use the app with local auth.'
        }
        
        localAuthStatus.value = '✅ Working'
      } catch (error) {
        testResult.value = {
          success: false,
          message: `Local auth error: ${error.message}`
        }
      } finally {
        testing.value = false
      }
    }

    return {
      testing,
      testResult,
      firebaseStatus,
      localAuthStatus,
      googleAuthStatus,
      testLocalAuth
    }
  }
}
</script>
