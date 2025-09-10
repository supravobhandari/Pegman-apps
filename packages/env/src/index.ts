import { z, ZodError } from "zod";

import { config } from "dotenv";
import { expand } from "dotenv-expand";

expand(config());

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    FLSHOP_DATABASE_URL: z.string().url(),
    RESTAURANT_DATABASE_URL: z.string().url(),
    RESTAURANT_PORT: z.coerce.number().default(5000),
    FLSHOP_PORT: z.coerce.number().default(6000),
    RESTAURANT_PGHOST: z.string(),
    RESTAURANT_PGPORT: z.coerce.number(),
    RESTAURANT_PGUSER: z.string(),
    RESTAURANT_PGPASSWORD: z.string(),
    RESTAURANT_PGDATABASE: z.string(),
    RESTAURANT_JWT_SECRET: z.string(),
    RESTAURANT_JWT_EXPIRES_IN: z.string(),
    FLSHOP_PGHOST: z.string(),
    FLSHOP_PGPORT: z.coerce.number(),
    FLSHOP_PGUSER: z.string(),
    FLSHOP_PGPASSWORD: z.string(),
    FLSHOP_PGDATABASE: z.string(),
    FLSHOP_JWT_SECRET: z.string(),
    FLSHOP_JWT_EXPIRES_IN: z.string(),
    REDIS_HOST: z.string(),
    REDIS_PORT: z.coerce.number(),
    REDIS_PASSWORD: z.string(),
    UPLOADTHING_TOKEN: z.string(),
    UPLOADTHING_SECRET: z.string(),
    LOG_LEVEL: z
        .enum(["info", "debug", "warn", "error", "fatal", "trace", "silent"])
        .default("info"),
})

export type env = z.infer<typeof envSchema>;

let env: env;

try {
    env = envSchema.parse(process.env);
} catch (error) {
    if (error instanceof ZodError) {
        console.error("Environment variable validation failed:", error.errors);
        process.exit(1);
    }
    throw error;
}

export default env;
