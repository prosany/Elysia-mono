import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.string().default('7500'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
});

export function validateEnv() {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error(
      'Environment variable validation failed:',
      result.error.format(),
    );
    throw new Error('Invalid environment variables');
  }

  return result.data;
}

export type Env = z.infer<typeof envSchema>;

export const env = validateEnv();
