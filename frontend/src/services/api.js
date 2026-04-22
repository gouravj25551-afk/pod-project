import axios from 'axios'

// Detect if running on mobile and use appropriate API URL
const getAPIBase = () => {
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    // Mobile access - use same host with port 4000
    return `http://${window.location.hostname}:4000/api`
  }
  return 'http://localhost:4000/api'
}

const API_BASE = getAPIBase()

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
})

export const routeService = {
  searchRoutes: async (source, destination, departureTime) => {
    try {
      const response = await api.get('/routes/search', {
        params: { source, destination, departureTime }
      })
      return response.data
    } catch (error) {
      console.error('Error searching routes:', error)
      throw error
    }
  },

  getRouteDetails: async (routeId) => {
    try {
      const response = await api.get(`/routes/${routeId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching route details:', error)
      throw error
    }
  },

  getLiveTracking: async (routeId) => {
    try {
      const response = await api.get(`/tracking/${routeId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching live tracking:', error)
      throw error
    }
  },

  getReliabilityIndex: async (routeId) => {
    try {
      const response = await api.get(`/routes/${routeId}/reliability`)
      return response.data
    } catch (error) {
      console.error('Error fetching reliability index:', error)
      throw error
    }
  },

  getStressIndex: async (routeId) => {
    try {
      const response = await api.get(`/routes/${routeId}/stress`)
      return response.data
    } catch (error) {
      console.error('Error fetching stress index:', error)
      throw error
    }
  }
}

export const paymentService = {
  processPayment: async (amount, paymentMethod) => {
    try {
      const response = await api.post('/payments/process', {
        amount,
        paymentMethod
      })
      return response.data
    } catch (error) {
      console.error('Error processing payment:', error)
      throw error
    }
  },

  topupWallet: async (amount) => {
    try {
      const response = await api.post('/wallet/topup', { amount })
      return response.data
    } catch (error) {
      console.error('Error topping up wallet:', error)
      throw error
    }
  }
}

export const userService = {
  getUserProfile: async () => {
    try {
      const response = await api.get('/users/profile')
      return response.data
    } catch (error) {
      console.error('Error fetching user profile:', error)
      throw error
    }
  },

  updateUserProfile: async (profileData) => {
    try {
      const response = await api.put('/users/profile', profileData)
      return response.data
    } catch (error) {
      console.error('Error updating profile:', error)
      throw error
    }
  }
}

export default api
