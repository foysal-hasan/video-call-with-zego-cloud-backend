import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  JWT_SECRET: z.string().min(8, "JWT_SECRET must be at least 8 characters"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  ZEGO_APP_ID: z.coerce.number().min(1, "ZEGO_APP_ID is required"),
  ZEGO_SERVER_SECRET: z.string().min(1, "ZEGO_SERVER_SECRET is required"),
  ZEGO_TOKEN_EXPIRE_SECONDS: z.coerce.number().default(3600)
});

export const env = envSchema.parse(process.env);
