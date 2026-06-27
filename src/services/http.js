import axios from 'axios'
import { parseApiError } from '../utils/errorParser'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})

http.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(parseApiError(error))
)

export default http
