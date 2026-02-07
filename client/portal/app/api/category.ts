import type { AxiosInstance } from 'axios'
import {
  CategoryRequestSchema,
  CategoryResponseSchema,
  CategoryFilterSchema,
  MessageResponseSchema,
  PageResponseSchema,
  type CategoryRequest,
  type CategoryResponse,
  type CategoryFilter,
  type MessageResponse,
  type PageResponse,
  type TransactionType,
} from '~/types/schemas'

export class CategoryApi {
  private client: AxiosInstance

  constructor(client: AxiosInstance) {
    this.client = client
  }

  /**
   * Create a new category
   */
  async create(data: CategoryRequest): Promise<CategoryResponse> {
    const validated = CategoryRequestSchema.parse(data)
    const response = await this.client.post('/api/categories', validated)
    return CategoryResponseSchema.parse(response.data)
  }

  /**
   * Get all categories for the authenticated user
   */
  async getAll(): Promise<CategoryResponse[]> {
    const response = await this.client.get('/api/categories')
    return response.data.map((item: unknown) => CategoryResponseSchema.parse(item))
  }

  /**
   * Get categories with filters and pagination
   */
  async getFiltered(filter: CategoryFilter): Promise<PageResponse<CategoryResponse>> {
    const validated = CategoryFilterSchema.parse(filter)
    const response = await this.client.get('/api/categories/filter', { params: validated })
    const pageSchema = PageResponseSchema(CategoryResponseSchema)
    return pageSchema.parse(response.data)
  }

  /**
   * Get categories by type (INCOME or EXPENSE)
   */
  async getByType(type: TransactionType): Promise<CategoryResponse[]> {
    const response = await this.client.get(`/api/categories/type/${type}`)
    return response.data.map((item: unknown) => CategoryResponseSchema.parse(item))
  }

  /**
   * Get a category by ID
   */
  async getById(id: number): Promise<CategoryResponse> {
    const response = await this.client.get(`/api/categories/${id}`)
    return CategoryResponseSchema.parse(response.data)
  }

  /**
   * Update a category
   */
  async update(id: number, data: CategoryRequest): Promise<CategoryResponse> {
    const validated = CategoryRequestSchema.parse(data)
    const response = await this.client.put(`/api/categories/${id}`, validated)
    return CategoryResponseSchema.parse(response.data)
  }

  /**
   * Delete a category
   */
  async delete(id: number): Promise<MessageResponse> {
    const response = await this.client.delete(`/api/categories/${id}`)
    return MessageResponseSchema.parse(response.data)
  }
}

export const useCategoryApi = () => {
  const client = useApiClient()
  return new CategoryApi(client)
}
