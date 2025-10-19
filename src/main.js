import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './assets/accessibility.css'
import './assets/main.css'

const app = createApp(App)

app.use(router)
app.use(store)

// Initialize authentication state from sessionStorage BEFORE mounting
// This ensures auth state is available when router guards run
console.log('Starting app initialization...')
store.dispatch('initializeAuth').then(() => {
  console.log('Auth initialization completed, mounting app...')
  app.mount('#app')
  console.log('App mounted successfully')
}).catch((error) => {
  console.error('Auth initialization failed:', error)
  // Still mount the app even if auth initialization fails
  console.log('Mounting app despite auth initialization failure...')
  app.mount('#app')
})