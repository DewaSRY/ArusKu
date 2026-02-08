import * as z from "zod"
import { TransactionTypeSchema } from "$types/common";

export const CategoryResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: TransactionTypeSchema,
  icon: z.string().nullable(),
  color: z.string().nullable(),
  isDefault: z.boolean(),
  createdAt: z.string(), // ISO datetime string
  updatedAt: z.string(), // ISO datetime string
});
export type CategoryResponse = z.infer<typeof CategoryResponseSchema>;
