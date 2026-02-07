import type { TransactionType } from '~/types/schemas'

/**
 * Common category icons mapping
 */
export const CATEGORY_ICONS: Record<string, string> = {
  food: '🍔',
  transport: '🚗',
  shopping: '🛍️',
  bills: '📄',
  entertainment: '🎮',
  health: '🏥',
  education: '📚',
  salary: '💰',
  investment: '📈',
  gift: '🎁',
  other: '📦',
}

/**
 * Default colors for categories
 */
export const CATEGORY_COLORS: Record<TransactionType, string[]> = {
  EXPENSE: [
    '#FF6B6B', // Red
    '#FFA500', // Orange
    '#FFD700', // Gold
    '#FF69B4', // Hot Pink
    '#FF4500', // Orange Red
    '#DC143C', // Crimson
  ],
  INCOME: [
    '#4CAF50', // Green
    '#2196F3', // Blue
    '#00BCD4', // Cyan
    '#009688', // Teal
    '#8BC34A', // Light Green
    '#03A9F4', // Light Blue
  ],
}

/**
 * Transaction type labels
 */
export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  INCOME: 'Income',
  EXPENSE: 'Expense',
}

/**
 * Sort options for categories
 */
export const CATEGORY_SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'type', label: 'Type' },
  { value: 'createdAt', label: 'Created Date' },
  { value: 'updatedAt', label: 'Updated Date' },
]

/**
 * Sort options for transactions
 */
export const TRANSACTION_SORT_OPTIONS = [
  { value: 'transactionDate', label: 'Transaction Date' },
  { value: 'amount', label: 'Amount' },
  { value: 'createdAt', label: 'Created Date' },
  { value: 'updatedAt', label: 'Updated Date' },
]

/**
 * Sort direction options
 */
export const SORT_DIRECTION_OPTIONS = [
  { value: 'ASC', label: 'Ascending' },
  { value: 'DESC', label: 'Descending' },
]

/**
 * Page size options
 */
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100]

/**
 * Default page size
 */
export const DEFAULT_PAGE_SIZE = 10

/**
 * Date range presets
 */
export const DATE_RANGE_PRESETS = [
  { label: 'Today', days: 0 },
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 30 days', days: 30 },
  { label: 'Last 90 days', days: 90 },
  { label: 'This month', custom: 'current-month' },
]
