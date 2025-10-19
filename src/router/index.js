import { createRouter, createWebHistory } from 'vue-router'
import { useStore } from 'vuex'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Admin from '../views/Admin.vue'
import Community from '../views/Reviews.vue'
import Forbidden from '../views/Forbidden.vue'
import ResetPassword from '../views/ResetPassword.vue'
import DataTablesDemo from '../views/DataTablesDemo.vue'
import MentalHealthTracking from '../views/MentalHealthTracking.vue'
import DashboardStats from '../components/DashboardStats.vue'
import CloudFunctionsTest from '../views/CloudFunctionsTest.vue'
import ExportPage from '../views/ExportPage.vue'
import MapView from '../views/MapView.vue'
import AccessibilityTest from '../views/AccessibilityTest.vue'
import AppointmentPage from '../views/AppointmentPage.vue'
import AdminPage from '../views/AdminPage.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import APIAccessPage from '../views/APIAccessPage.vue'
import InteractiveChartsPage from '../views/InteractiveChartsPage.vue'
import FirebaseTest from '../views/FirebaseTest.vue'
import EmailSendingPage from '../views/EmailSendingPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { guest: true }
  },
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: ResetPassword,
    meta: { guest: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin,
    meta: { requiresAuth: true, requiresCounselor: true }
  },
  {
    path: '/admin-dashboard',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, requiresRole: 'admin' }
  },
  {
    path: '/community',
    name: 'Community',
    component: Community,
    meta: { requiresAuth: true }
  },
  {
    path: '/data-tables',
    name: 'DataTablesDemo',
    component: DataTablesDemo,
    meta: { requiresAuth: true }
  },
  {
    path: '/mental-health',
    name: 'MentalHealthTracking',
    component: MentalHealthTracking,
    meta: { requiresAuth: true }
  },
  {
    path: '/dashboard-stats',
    name: 'DashboardStats',
    component: DashboardStats,
    meta: { requiresAuth: true }
  },
  {
    path: '/cloud-functions-test',
    name: 'CloudFunctionsTest',
    component: CloudFunctionsTest,
    meta: { requiresAuth: true }
  },
  {
    path: '/export',
    name: 'ExportPage',
    component: ExportPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/map',
    name: 'MapView',
    component: MapView,
    meta: { requiresAuth: true }
  },
  {
    path: '/accessibility-test',
    name: 'AccessibilityTest',
    component: AccessibilityTest,
    meta: { requiresAuth: true }
  },
  {
    path: '/appointments',
    name: 'AppointmentPage',
    component: AppointmentPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin-page',
    name: 'AdminPage',
    component: AdminPage,
    meta: { requiresAuth: true, requiresRole: 'admin' }
  },
  {
    path: '/api-access',
    name: 'APIAccess',
    component: APIAccessPage,
    meta: { public: true }
  },
  {
    path: '/charts',
    name: 'InteractiveCharts',
    component: InteractiveChartsPage,
    meta: { public: true }
  },
  {
    path: '/firebase-test',
    name: 'FirebaseTest',
    component: FirebaseTest,
    meta: { public: true }
  },
  {
    path: '/email-compose',
    name: 'EmailSending',
    component: EmailSendingPage,
    meta: { requiresAuth: true, requiresRole: 'admin' }
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: Forbidden,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guards for authentication and role-based access
router.beforeEach((to, from, next) => {
  const store = useStore()
  
  // Get fresh authentication state after potential initialization
  const isAuthenticated = store.getters.isAuthenticated
  const isCounselor = store.getters.isCounselor
  const currentUser = store.getters.currentUser

  console.log('Router guard - Route:', to.path)
  console.log('Router guard - Auth state:', { 
    isAuthenticated, 
    currentUser: currentUser?.name,
    role: currentUser?.role 
  })

  // Public routes - allow access without authentication
  if (to.matched.some(record => record.meta.public)) {
    console.log('Public route, allowing access')
    next()
    return
  }

  // Routes that require authentication
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isAuthenticated) {
      console.log('Auth required but not authenticated, redirecting to login')
      // Store the attempted route for redirect after login
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
      return
    }
  }

  // Routes that require specific roles
  if (to.matched.some(record => record.meta.requiresRole)) {
    const requiredRole = to.matched.find(record => record.meta.requiresRole)?.meta.requiresRole
    if (currentUser?.role !== requiredRole) {
      next('/403')
      return
    }
  }

  // Routes that require counselor role (legacy support)
  if (to.matched.some(record => record.meta.requiresCounselor)) {
    if (!isCounselor) {
      next('/403')
      return
    }
  }

  // Guest routes (login/register) - redirect if already authenticated
  if (to.matched.some(record => record.meta.guest)) {
    if (isAuthenticated) {
      // Redirect based on user role
      let redirectPath = '/'
      if (currentUser?.role === 'admin') {
        redirectPath = '/admin-dashboard'
      } else if (currentUser?.role === 'counselor') {
        redirectPath = '/admin'
      }
      next(redirectPath)
      return
    }
  }

  // Prevent access to 403 page if user has proper permissions
  if (to.path === '/403' && isAuthenticated) {
    let redirectPath = '/'
    if (currentUser?.role === 'admin') {
      redirectPath = '/admin-dashboard'
    } else if (isCounselor) {
      redirectPath = '/admin'
    }
    next(redirectPath)
    return
  }

  next()
})

export default router
