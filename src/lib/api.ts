import axios from 'axios'

// Create axios instance with interceptors
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making request to: ${config.url}`)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor with bugs
api.interceptors.response.use(
  (response) => {
    // BUG: sometimes never resolve (infinite loading loop on Edge)
    if (navigator.userAgent.includes('Edge')) {
      // Intentionally cause infinite loading for Edge
      return new Promise(() => {}) // Never resolves
    }
    return response
  },
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const fetchInvestments = async () => {
  try {
    const response = await api.get('/investments')
    return response.data
  } catch (error) {
    console.error('Failed to fetch investments:', error)
    throw error
  }
}

export const fetchLoans = async () => {
  try {
    const response = await api.get('/loans')
    return response.data
  } catch (error) {
    console.error('Failed to fetch loans:', error)
    throw error
  }
}

export default api
