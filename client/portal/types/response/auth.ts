import * as z from 'zod'


export const JwtResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  username: z.string(),
  email: z.string(),
  tokenType: z.string().optional().default("Bearer"),
});
export type JwtResponse = z.infer<typeof JwtResponseSchema>;

