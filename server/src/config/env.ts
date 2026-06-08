import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CLIENT_ORIGIN: z.string().url().default("http://localhost:5173"),
  WEATHERAPI_KEY: z.string().min(1, "WEATHERAPI_KEY is required"),
  WEATHERAPI_BASE_URL: z.string().url().default("https://api.weatherapi.com/v1"),
  CACHE_TTL_SECONDS: z.coerce.number().int().positive().default(600),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(900000),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(120)
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ");
  throw new Error(`Invalid environment configuration: ${details}`);
}

export const env = {
  nodeEnv: parsed.data.NODE_ENV,
  port: parsed.data.PORT,
  clientOrigin: parsed.data.CLIENT_ORIGIN,
  allowedOrigins: Array.from(
    new Set([
      parsed.data.CLIENT_ORIGIN,
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5174"
    ])
  ),
  weatherApiKey: parsed.data.WEATHERAPI_KEY,
  weatherApiBaseUrl: parsed.data.WEATHERAPI_BASE_URL,
  cacheTtlSeconds: parsed.data.CACHE_TTL_SECONDS,
  rateLimitWindowMs: parsed.data.RATE_LIMIT_WINDOW_MS,
  rateLimitMax: parsed.data.RATE_LIMIT_MAX
};
