import axios, { type AxiosInstance, type AxiosError, type InternalAxiosRequestConfig } from 'axios'

export const useApiClient = () => {
  const config = useRuntimeConfig()
  const authStore = useAuthStore()

  // Create axios instance
  const apiClient: AxiosInstance = axios.create({
    baseURL: config.public.apiBaseUrl || 'http://localhost:8080',
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 30000,
  })

  // Request interceptor - Add auth token
  apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = authStore.accessToken
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  // Response interceptor - Handle token refresh
  apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

      // If error is 401 and we haven't retried yet
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true

        try {
          // Try to refresh token
          const refreshToken = authStore.refreshToken
          if (refreshToken) {
            await authStore.refreshAccessToken()
            
            // Retry original request with new token
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${authStore.accessToken}`
            }
            return apiClient(originalRequest)
          }
        } catch (refreshError) {
          // Refresh failed, logout user
          authStore.logout()
          navigateTo('/login')
          return Promise.reject(refreshError)
        }
      }

      return Promise.reject(error)
    }
  )

  return apiClient
}
