import type { AxiosInstance } from 'axios'
import {
  LoginRequestSchema,
  SignupRequestSchema,
  RefreshTokenRequestSchema,
  JwtResponseSchema,
  MessageResponseSchema,
  type LoginRequest,
  type SignupRequest,
  type RefreshTokenRequest,
  type JwtResponse,
  type MessageResponse,
} from '~/types/schemas'

export class AuthApi {
  private client: AxiosInstance

  constructor(client: AxiosInstance) {
    this.client = client
  }

  /**
   * Register a new user
   */
  async signup(data: SignupRequest): Promise<MessageResponse> {
    const validated = SignupRequestSchema.parse(data)
    const response = await this.client.post('/api/auth/signup', validated)
    return MessageResponseSchema.parse(response.data)
  }

  /**
   * Login user and get tokens
   */
  async login(data: LoginRequest): Promise<JwtResponse> {
    const validated = LoginRequestSchema.parse(data)
    const response = await this.client.post('/api/auth/login', validated)
    return JwtResponseSchema.parse(response.data)
  }

  /**
   * Refresh access token
   */
  async refreshToken(data: RefreshTokenRequest): Promise<JwtResponse> {
    const validated = RefreshTokenRequestSchema.parse(data)
    const response = await this.client.post('/api/auth/refresh', validated)
    return JwtResponseSchema.parse(response.data)
  }

  /**
   * Logout user
   */
  async logout(): Promise<MessageResponse> {
    const response = await this.client.post('/api/auth/logout')
    return MessageResponseSchema.parse(response.data)
  }
}

export const useAuthApi = () => {
  const client = useApiClient()
  return new AuthApi(client)
}
