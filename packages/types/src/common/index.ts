import { z } from 'zod';

export const commonErrorSchema = z.object({
  error: z.object({
    statusCode: z.number(),
    error: z.string(),
    message: z.string(),
  }),
});
