import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged
} from 'firebase/auth'
import { auth, googleProvider } from './config'

/**
 * Firebase Authentication Service
 * Provides various authentication methods
 */
export class FirebaseAuthService {
  
  /**
   * Email and password login
   */
  static async signInWithEmail(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      
      // Check if user is admin based on email or UID
      const user = userCredential.user
      const isAdmin = this.isAdminUser(user)
      
      return {
        success: true,
        user: userCredential.user,
        isAdmin: isAdmin
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Check if user is admin
   * SECURITY: Only admin@youthmentalhealth.com can have admin privileges
   * Regular user registration cannot create admin accounts
   */
  static isAdminUser(user) {
    // Only allow one specific admin email
    const adminEmail = 'admin@youthmentalhealth.com'
    
    // Define admin UIDs (you can add Firebase UIDs here if needed)
    const adminUIDs = [
      // Add Firebase admin UIDs here when you create them
    ]
    
    return user.email === adminEmail || adminUIDs.includes(user.uid)
  }

  /**
   * Email and password registration
   */
  static async signUpWithEmail(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update user display name
      if (displayName) {
        await updateProfile(userCredential.user, {
          displayName: displayName
        })
      }
      
      // Check if user is admin (only admin@youthmentalhealth.com can be admin)
      const user = userCredential.user
      const isAdmin = this.isAdminUser(user)
      
      return {
        success: true,
        user: userCredential.user,
        isAdmin: isAdmin
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Google login
   */
  static async signInWithGoogle() {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      
      // Check if user is admin
      const user = result.user
      const isAdmin = this.isAdminUser(user)
      
      // Try to close popup if possible
      try {
        if (window.opener && !window.opener.closed) {
          window.close()
        }
      } catch (popupError) {
        // Ignore COOP policy errors, this is normal
        console.log('Popup close blocked by COOP policy (this is normal)')
      }
      
      return {
        success: true,
        user: result.user,
        isAdmin: isAdmin
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Sign out
   */
  static async signOut() {
    try {
      await signOut(auth)
      return {
        success: true
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Send password reset email
   */
  static async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email)
      return {
        success: true
      }
    } catch (error) {
      return {
        success: false,
        error: error.message
      }
    }
  }

  /**
   * Listen to authentication state changes
   */
  static onAuthStateChange(callback) {
    return onAuthStateChanged(auth, callback)
  }

  /**
   * Get current user
   */
  static getCurrentUser() {
    return auth.currentUser
  }
}

export default FirebaseAuthService
