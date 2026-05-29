import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const auth = {
  login: (data) => API.post('/auth/login', data),
  signup: (data) => API.post('/auth/signup', data),
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  updatePassword: (data) => API.put('/auth/password', data),
}

export const reports = {
  validate: (data) => API.post('/reports/validate', data),
  getAll: () => API.get('/reports'),
  getOne: (id) => API.get(`/reports/${id}`),
  delete: (id) => API.delete(`/reports/${id}`),
}

export const ai = {
  runTool: (data) => API.post('/ai/tool', data),
  chat: (messages) => API.post('/ai/chat', { messages }),
}

export default API
