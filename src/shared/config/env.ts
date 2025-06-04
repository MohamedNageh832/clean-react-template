import { z } from "zod";

const envSchema = z.object({
  VITE_NODE_ENV: z.enum(["development", "production"]),
});

export const parsedEnv = envSchema.parse(import.meta.env);
