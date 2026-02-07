import { defineStore } from 'pinia'
import type {
  TransactionResponse,
  TransactionRequest,
  TransactionFilter,
  PageResponse,
} from '~/types/schemas'

interface TransactionState {
  transactions: PageResponse<TransactionResponse> | null
  currentTransaction: TransactionResponse | null
  loading: boolean
  error: string | null
  currentFilter: TransactionFilter
}

export const useTransactionStore = defineStore('transaction', {
  state: (): TransactionState => ({
    transactions: null,
    currentTransaction: null,
    loading: false,
    error: null,
    currentFilter: {
      page: 0,
      size: 10,
      sortBy: 'transactionDate',
      sortDirection: 'DESC',
    },
  }),

  getters: {
    transactionsList: (state) => state.transactions?.content || [],
    totalTransactions: (state) => state.transactions?.totalElements || 0,
    totalPages: (state) => state.transactions?.totalPages || 0,
    currentPage: (state) => state.transactions?.number || 0,
    hasNextPage: (state) => !state.transactions?.last,
    hasPreviousPage: (state) => !state.transactions?.first,
    
    // Calculate total income
    totalIncome: (state) => {
      if (!state.transactions?.content) return 0
      return state.transactions.content
        .filter((t) => t.type === 'INCOME')
        .reduce((sum, t) => sum + t.amount, 0)
    },
    
    // Calculate total expense
    totalExpense: (state) => {
      if (!state.transactions?.content) return 0
      return state.transactions.content
        .filter((t) => t.type === 'EXPENSE')
        .reduce((sum, t) => sum + t.amount, 0)
    },
    
    // Calculate balance
    balance: (state) => {
      if (!state.transactions?.content) return 0
      return state.transactions.content.reduce((balance, t) => {
        return t.type === 'INCOME' ? balance + t.amount : balance - t.amount
      }, 0)
    },
  },

  actions: {
    /**
     * Fetch transactions with filters
     */
    async fetchAll(filter?: Partial<TransactionFilter>) {
      this.loading = true
      this.error = null

      // Merge with current filter
      const appliedFilter = { ...this.currentFilter, ...filter }
      this.currentFilter = appliedFilter

      try {
        const transactionApi = useTransactionApi()
        this.transactions = await transactionApi.getAll(appliedFilter)
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to fetch transactions'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Fetch a single transaction by ID
     */
    async fetchById(id: number) {
      this.loading = true
      this.error = null

      try {
        const transactionApi = useTransactionApi()
        this.currentTransaction = await transactionApi.getById(id)
        return this.currentTransaction
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to fetch transaction'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Filter transactions with comprehensive filters
     */
    async filter(filter: Partial<TransactionFilter>) {
      this.loading = true
      this.error = null

      // Merge with current filter
      const appliedFilter = { ...this.currentFilter, ...filter }
      this.currentFilter = appliedFilter

      try {
        const transactionApi = useTransactionApi()
        this.transactions = await transactionApi.filter(appliedFilter)
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to filter transactions'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Create a new transaction
     */
    async create(data: TransactionRequest) {
      this.loading = true
      this.error = null

      try {
        const transactionApi = useTransactionApi()
        const newTransaction = await transactionApi.create(data)
        
        // Refresh transactions list
        await this.fetchAll(this.currentFilter)
        
        return newTransaction
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to create transaction'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Update a transaction
     */
    async update(id: number, data: TransactionRequest) {
      this.loading = true
      this.error = null

      try {
        const transactionApi = useTransactionApi()
        const updatedTransaction = await transactionApi.update(id, data)
        
        // Update in local state
        if (this.transactions?.content) {
          const index = this.transactions.content.findIndex((t) => t.id === id)
          if (index !== -1) {
            this.transactions.content[index] = updatedTransaction
          }
        }
        
        if (this.currentTransaction?.id === id) {
          this.currentTransaction = updatedTransaction
        }
        
        return updatedTransaction
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to update transaction'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Delete a transaction
     */
    async delete(id: number) {
      this.loading = true
      this.error = null

      try {
        const transactionApi = useTransactionApi()
        await transactionApi.delete(id)
        
        // Refresh transactions list
        await this.fetchAll(this.currentFilter)
        
        if (this.currentTransaction?.id === id) {
          this.currentTransaction = null
        }
      } catch (error: any) {
        this.error = error.response?.data?.message || 'Failed to delete transaction'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Go to next page
     */
    async nextPage() {
      if (this.hasNextPage) {
        await this.fetchAll({ page: this.currentPage + 1 })
      }
    },

    /**
     * Go to previous page
     */
    async previousPage() {
      if (this.hasPreviousPage && this.currentPage > 0) {
        await this.fetchAll({ page: this.currentPage - 1 })
      }
    },

    /**
     * Clear current transaction
     */
    clearCurrent() {
      this.currentTransaction = null
    },

    /**
     * Clear error
     */
    clearError() {
      this.error = null
    },

    /**
     * Reset filter to defaults
     */
    resetFilter() {
      this.currentFilter = {
        page: 0,
        size: 10,
        sortBy: 'transactionDate',
        sortDirection: 'DESC',
      }
    },
  },
})
