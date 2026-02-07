import { defineStore } from 'pinia'
import type { JwtResponse, LoginRequest, SignupRequest } from '~/types/schemas'

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  username: string | null
  email: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    accessToken: null,
    refreshToken: null,
    username: null,
    email: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  }),

  getters: {
    isLoggedIn: (state) => state.isAuthenticated && !!state.accessToken,
    userInfo: (state) => ({
      username: state.username,
      email: state.email,
    }),
  },

  actions: {
    /**
     * Login user
     */
    async login(credentials: LoginRequest) {
      this.loading = true
      this.error = null
      
      try {
        const authApi = useAuthApi()
        const response = await authApi.login(credentials)
        
        this.setAuthData(response)
        this.persistTokens(response)
        
        return response
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Login failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Register new user
     */
    async signup(data: SignupRequest) {
      this.loading = true
      this.error = null
      
      try {
        const authApi = useAuthApi()
        return await authApi.signup(data)
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Signup failed'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Refresh access token
     */
    async refreshAccessToken() {
      if (!this.refreshToken) {
        throw new Error('No refresh token available')
      }

      try {
        const authApi = useAuthApi()
        const response = await authApi.refreshToken({ refreshToken: this.refreshToken })
        
        this.setAuthData(response)
        this.persistTokens(response)
        
        return response
      } catch (error) {
        this.logout()
        throw error
      }
    },

    /**
     * Logout user
     */
    async logout() {
      try {
        if (this.isAuthenticated) {
          const authApi = useAuthApi()
          await authApi.logout()
        }
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        this.clearAuthData()
        this.clearPersistedTokens()
      }
    },

    /**
     * Set authentication data
     */
    setAuthData(data: JwtResponse) {
      this.accessToken = data.accessToken
      this.refreshToken = data.refreshToken
      this.username = data.username
      this.email = data.email
      this.isAuthenticated = true
    },

    /**
     * Clear authentication data
     */
    clearAuthData() {
      this.accessToken = null
      this.refreshToken = null
      this.username = null
      this.email = null
      this.isAuthenticated = false
      this.error = null
    },

    /**
     * Persist tokens to localStorage
     */
    persistTokens(data: JwtResponse) {
      if (import.meta.client) {
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        localStorage.setItem('username', data.username)
        localStorage.setItem('email', data.email)
      }
    },

    /**
     * Clear persisted tokens
     */
    clearPersistedTokens() {
      if (import.meta.client) {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('username')
        localStorage.removeItem('email')
      }
    },

    /**
     * Restore auth state from localStorage
     */
    restoreAuthState() {
      if (import.meta.client) {
        const accessToken = localStorage.getItem('accessToken')
        const refreshToken = localStorage.getItem('refreshToken')
        const username = localStorage.getItem('username')
        const email = localStorage.getItem('email')

        if (accessToken && refreshToken && username && email) {
          this.accessToken = accessToken
          this.refreshToken = refreshToken
          this.username = username
          this.email = email
          this.isAuthenticated = true
        }
      }
    },
  },
})
