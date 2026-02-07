import { z } from 'zod'

// ========== Enums ==========
export const TransactionTypeSchema = z.enum(['INCOME', 'EXPENSE'])
export type TransactionType = z.infer<typeof TransactionTypeSchema>

// ========== Request Schemas ==========

// Auth Requests
export const LoginRequestSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})
export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const SignupRequestSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(50),
  email: z.string().email('Invalid email address').max(100),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100),
})
export type SignupRequest = z.infer<typeof SignupRequestSchema>

export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
})
export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>

// Category Request
export const CategoryRequestSchema = z.object({
  name: z.string().min(1, 'Category name is required').max(100),
  type: TransactionTypeSchema,
  icon: z.string().max(50).optional(),
  color: z.string().max(20).optional(),
})
export type CategoryRequest = z.infer<typeof CategoryRequestSchema>

// Transaction Request
export const TransactionRequestSchema = z.object({
  amount: z.number().positive('Amount must be greater than 0'),
  type: TransactionTypeSchema,
  categoryId: z.number().positive('Category ID is required'),
  description: z.string().optional(),
  transactionDate: z.string().optional(), // ISO date string
})
export type TransactionRequest = z.infer<typeof TransactionRequestSchema>

// ========== Response Schemas ==========

// Auth Responses
export const JwtResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  username: z.string(),
  email: z.string(),
  tokenType: z.string().optional().default('Bearer'),
})
export type JwtResponse = z.infer<typeof JwtResponseSchema>

export const MessageResponseSchema = z.object({
  message: z.string(),
})
export type MessageResponse = z.infer<typeof MessageResponseSchema>

// Category Response
export const CategoryResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: TransactionTypeSchema,
  icon: z.string().nullable(),
  color: z.string().nullable(),
  isDefault: z.boolean(),
  createdAt: z.string(), // ISO datetime string
  updatedAt: z.string(), // ISO datetime string
})
export type CategoryResponse = z.infer<typeof CategoryResponseSchema>

// Transaction Response
export const TransactionResponseSchema = z.object({
  id: z.number(),
  amount: z.number(),
  type: TransactionTypeSchema,
  category: CategoryResponseSchema,
  description: z.string().nullable(),
  transactionDate: z.string(), // ISO date string
  createdAt: z.string(), // ISO datetime string
  updatedAt: z.string(), // ISO datetime string
})
export type TransactionResponse = z.infer<typeof TransactionResponseSchema>

// ========== Filter Schemas ==========

export const CategoryFilterSchema = z.object({
  type: TransactionTypeSchema.optional(),
  name: z.string().optional(),
  isDefault: z.boolean().optional(),
  page: z.number().int().min(0).optional().default(0),
  size: z.number().int().min(1).max(100).optional().default(10),
  sortBy: z.enum(['name', 'type', 'createdAt', 'updatedAt']).optional().default('createdAt'),
  sortDirection: z.enum(['ASC', 'DESC']).optional().default('DESC'),
})
export type CategoryFilter = z.infer<typeof CategoryFilterSchema>

export const TransactionFilterSchema = z.object({
  type: TransactionTypeSchema.optional(),
  categoryId: z.number().optional(),
  startDate: z.string().optional(), // ISO date string
  endDate: z.string().optional(), // ISO date string
  minAmount: z.number().optional(),
  maxAmount: z.number().optional(),
  description: z.string().optional(),
  page: z.number().int().min(0).optional().default(0),
  size: z.number().int().min(1).max(100).optional().default(10),
  sortBy: z.enum(['transactionDate', 'amount', 'createdAt', 'updatedAt']).optional().default('transactionDate'),
  sortDirection: z.enum(['ASC', 'DESC']).optional().default('DESC'),
})
export type TransactionFilter = z.infer<typeof TransactionFilterSchema>

// ========== Pagination Response ==========

export const PageResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    content: z.array(itemSchema),
    totalElements: z.number(),
    totalPages: z.number(),
    size: z.number(),
    number: z.number(),
    first: z.boolean(),
    last: z.boolean(),
    empty: z.boolean(),
  })

export type PageResponse<T> = {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
  empty: boolean
}

// Test Endpoint Response
export const TestPublicResponseSchema = z.object({
  message: z.string(),
})
export type TestPublicResponse = z.infer<typeof TestPublicResponseSchema>

export const TestUserResponseSchema = z.object({
  message: z.string(),
  username: z.string(),
  email: z.string(),
})
export type TestUserResponse = z.infer<typeof TestUserResponseSchema>
