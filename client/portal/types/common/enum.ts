import * as z from 'zod'

export const TransactionTypeSchema = z.enum(["INCOME", "EXPENSE"]);
export type TransactionType = z.infer<typeof TransactionTypeSchema>;

export const LocaleTypeSchema = z.enum(["id", "en"])
export type LocaleType = z.infer<typeof LocaleTypeSchema>;
