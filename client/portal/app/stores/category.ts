import { defineStore } from 'pinia'
import type {
  CategoryResponse,
  CategoryRequest,
  CategoryFilter,
  PageResponse,
  TransactionType,
} from '~/types/schemas'

interface CategoryState {
  categories: CategoryResponse[]
  currentCategory: CategoryResponse | null
  pagedCategories: PageResponse<CategoryResponse> | null
  loading: boolean
  error: string | null
}

export const useCategoryStore = defineStore('category', {
  state: (): CategoryState => ({
    categories: [],
    currentCategory: null,
    pagedCategories: null,
    loading: false,
    error: null,
  }),

  getters: {
    incomeCategories: (state) => state.categories.filter((c) => c.type === 'INCOME'),
    expenseCategories: (state) => state.categories.filter((c) => c.type === 'EXPENSE'),
    defaultCategories: (state) => state.categories.filter((c) => c.isDefault),
    customCategories: (state) => state.categories.filter((c) => !c.isDefault),
    getCategoryById: (state) => (id: number) => state.categories.find((c) => c.id === id),
  },

  actions: {
    /**
     * Fetch all categories
     */
    async fetchAll() {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        this.categories = await categoryApi.getAll()
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to fetch categories'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch categories with filters
     */
    async fetchFiltered(filter: CategoryFilter) {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        this.pagedCategories = await categoryApi.getFiltered(filter)
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to fetch filtered categories'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch categories by type
     */
    async fetchByType(type: TransactionType) {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        const categories = await categoryApi.getByType(type)
        
        // Update the main categories list with fetched items
        this.categories = this.categories.filter((c) => c.type !== type).concat(categories)
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to fetch categories by type'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch a single category by ID
     */
    async fetchById(id: number) {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        this.currentCategory = await categoryApi.getById(id)
        return this.currentCategory
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to fetch category'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Create a new category
     */
    async create(data: CategoryRequest) {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        const newCategory = await categoryApi.create(data)
        
        // Add to local state
        this.categories.push(newCategory)
        
        return newCategory
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to create category'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Update a category
     */
    async update(id: number, data: CategoryRequest) {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        const updatedCategory = await categoryApi.update(id, data)
        
        // Update in local state
        const index = this.categories.findIndex((c) => c.id === id)
        if (index !== -1) {
          this.categories[index] = updatedCategory
        }
        
        if (this.currentCategory?.id === id) {
          this.currentCategory = updatedCategory
        }
        
        return updatedCategory
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to update category'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Delete a category
     */
    async delete(id: number) {
      this.loading = true
      this.error = null

      try {
        const categoryApi = useCategoryApi()
        await categoryApi.delete(id)
        
        // Remove from local state
        this.categories = this.categories.filter((c) => c.id !== id)
        
        if (this.currentCategory?.id === id) {
          this.currentCategory = null
        }
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to delete category'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Clear current category
     */
    clearCurrent() {
      this.currentCategory = null
    },

    /**
     * Clear error
     */
    clearError() {
      this.error = null
    },
  },
})
