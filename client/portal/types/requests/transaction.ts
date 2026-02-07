import * as z from "zod";
import { TransactionTypeSchema } from "$types/common";



export const CategoryRequestSchema = z.object({
  name: z.string().min(1, "Category name is required").max(100),
  type: TransactionTypeSchema,
  icon: z.string().max(50).optional(),
  color: z.string().max(20).optional(),
});
export type CategoryRequest = z.infer<typeof CategoryRequestSchema>;

export const TransactionRequestSchema = z.object({
  amount: z.number().positive("Amount must be greater than 0"),
  type: TransactionTypeSchema,
  categoryId: z.number().positive("Category ID is required"),
  description: z.string().optional(),
  transactionDate: z.string().optional(), 
});
export type TransactionRequest = z.infer<typeof TransactionRequestSchema>;
