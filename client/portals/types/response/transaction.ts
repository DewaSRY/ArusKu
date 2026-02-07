import * as z from "zod"

import {TransactionTypeSchema} from "$types/common"
import { CategoryResponseSchema } from "./category";


export const TransactionResponseSchema = z.object({
  id: z.number(),
  amount: z.number(),
  type: TransactionTypeSchema,
  category: CategoryResponseSchema,
  description: z.string().nullable(),
  transactionDate: z.string(), // ISO date string
  createdAt: z.string(), // ISO datetime string
  updatedAt: z.string(), // ISO datetime string
});
export type TransactionResponse = z.infer<typeof TransactionResponseSchema>;
