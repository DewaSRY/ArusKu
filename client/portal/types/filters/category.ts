import * as z from "zod"

import {TransactionTypeSchema} from "$types/common"

export const CategoryFilterSchema = z.object({
  type: TransactionTypeSchema.optional(),
  name: z.string().optional(),
  isDefault: z.boolean().optional(),
  page: z.number().int().min(0).optional().default(0),
  size: z.number().int().min(1).max(100).optional().default(10),
  sortBy: z
    .enum(["name", "type", "createdAt", "updatedAt"])
    .optional()
    .default("createdAt"),
  sortDirection: z.enum(["ASC", "DESC"]).optional().default("DESC"),
});
export type CategoryFilter = z.infer<typeof CategoryFilterSchema>;
