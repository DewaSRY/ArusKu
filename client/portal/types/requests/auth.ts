import * as z from "zod";

export const LoginRequestSchema = z.object({
  email: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const SignupRequestSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters").max(50),
  email: z.string().email("Invalid email address").max(100),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
});
export type SignupRequest = z.infer<typeof SignupRequestSchema>;

export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string().min(1, "Refresh token is required"),
});
export type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>;

export const SignupRequestFormSchema = SignupRequestSchema.merge(
  z.object({
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  }),
).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type SignupRequestForm = z.infer<typeof SignupRequestFormSchema>;