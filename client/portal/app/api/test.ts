import type { AxiosInstance } from 'axios'
import {
  TestPublicResponseSchema,
  TestUserResponseSchema,
  type TestPublicResponse,
  type TestUserResponse,
} from '~/types/schemas'

export class TestApi {
  private client: AxiosInstance

  constructor(client: AxiosInstance) {
    this.client = client
  }

  /**
   * Test public endpoint (no auth required)
   */
  async publicEndpoint(): Promise<TestPublicResponse> {
    const response = await this.client.get('/api/test/public')
    return TestPublicResponseSchema.parse(response.data)
  }

  /**
   * Test protected endpoint (auth required)
   */
  async userEndpoint(): Promise<TestUserResponse> {
    const response = await this.client.get('/api/test/user')
    return TestUserResponseSchema.parse(response.data)
  }
}

export const useTestApi = () => {
  const client = useApiClient()
  return new TestApi(client)
}
