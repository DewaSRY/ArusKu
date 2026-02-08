import * as z from 'zod'

export const JwtResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type JwtResponse = z.infer<typeof JwtResponseSchema>;

