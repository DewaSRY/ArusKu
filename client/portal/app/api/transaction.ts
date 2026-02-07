import type { AxiosInstance } from 'axios'
import {
  TransactionRequestSchema,
  TransactionResponseSchema,
  TransactionFilterSchema,
  MessageResponseSchema,
  PageResponseSchema,
  type TransactionRequest,
  type TransactionResponse,
  type TransactionFilter,
  type MessageResponse,
  type PageResponse,
} from '~/types/schemas'

export class TransactionApi {
  private client: AxiosInstance

  constructor(client: AxiosInstance) {
    this.client = client
  }

  /**
   * Create a new transaction
   */
  async create(data: TransactionRequest): Promise<TransactionResponse> {
    const validated = TransactionRequestSchema.parse(data)
    const response = await this.client.post('/api/transactions', validated)
    return TransactionResponseSchema.parse(response.data)
  }

  /**
   * Get all transactions with filters and pagination
   */
  async getAll(filter: TransactionFilter): Promise<PageResponse<TransactionResponse>> {
    const validated = TransactionFilterSchema.parse(filter)
    const response = await this.client.get('/api/transactions', { params: validated })
    const pageSchema = PageResponseSchema(TransactionResponseSchema)
    return pageSchema.parse(response.data)
  }

  /**
   * Get a transaction by ID
   */
  async getById(id: number): Promise<TransactionResponse> {
    const response = await this.client.get(`/api/transactions/${id}`)
    return TransactionResponseSchema.parse(response.data)
  }

  /**
   * Filter transactions with comprehensive filters
   */
  async filter(filter: TransactionFilter): Promise<PageResponse<TransactionResponse>> {
    const validated = TransactionFilterSchema.parse(filter)
    const response = await this.client.get('/api/transactions/filter', { params: validated })
    const pageSchema = PageResponseSchema(TransactionResponseSchema)
    return pageSchema.parse(response.data)
  }

  /**
   * Update a transaction
   */
  async update(id: number, data: TransactionRequest): Promise<TransactionResponse> {
    const validated = TransactionRequestSchema.parse(data)
    const response = await this.client.put(`/api/transactions/${id}`, validated)
    return TransactionResponseSchema.parse(response.data)
  }

  /**
   * Delete a transaction
   */
  async delete(id: number): Promise<MessageResponse> {
    const response = await this.client.delete(`/api/transactions/${id}`)
    return MessageResponseSchema.parse(response.data)
  }
}

export const useTransactionApi = () => {
  const client = useApiClient()
  return new TransactionApi(client)
}
