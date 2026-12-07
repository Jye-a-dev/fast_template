import { z } from "zod";

const envSchema = z.object({
  VITE_APP_URL: z.url().default("http://localhost:5000"),
  VITE_API_BASE_URL: z.url().default("http://localhost:8000/api"),
  MODE: z.string().default("development"),
  DEV: z.boolean().default(true),
  PROD: z.boolean().default(false),
});

export type AppEnv = z.infer<typeof envSchema>;

function parseEnv(): AppEnv {
  const parsed = envSchema.safeParse(import.meta.env);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  return parsed.data;
}

export const env: Readonly<AppEnv> = Object.freeze(parseEnv());
