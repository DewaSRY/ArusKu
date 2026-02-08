import * as z from 'zod'
import {TransactionTypeSchema} from "$types/common"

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
  sortBy: z
    .enum(["transactionDate", "amount", "createdAt", "updatedAt"])
    .optional()
    .default("transactionDate"),
  sortDirection: z.enum(["ASC", "DESC"]).optional().default("DESC"),
});
export type TransactionFilter = z.infer<typeof TransactionFilterSchema>;
