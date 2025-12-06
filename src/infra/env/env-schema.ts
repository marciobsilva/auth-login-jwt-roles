import z from 'zod'

export const envSchema = z.object({
  SECRET: z.string(),
  DATABASE_URL: z.string(),
  PORT: z.coerce.number().default(3000),
})

export type EnvSchema = z.infer<typeof envSchema>
