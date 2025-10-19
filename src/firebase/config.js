import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

// Firebase configuration
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBi8IwZNQP5hJlA3qZqw3m6sslTIisWMpE",
  authDomain: "a3-5032-leli.firebaseapp.com",
  projectId: "a3-5032-leli",
  storageBucket: "a3-5032-leli.firebasestorage.app",
  messagingSenderId: "720773002907",
  appId: "1:720773002907:web:a459cd5a2a2071de45383e"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Auth
export const auth = getAuth(app)

// Configure Google provider only
export const googleProvider = new GoogleAuthProvider()

// Configure Google provider
googleProvider.addScope('email')
googleProvider.addScope('profile')

export default app