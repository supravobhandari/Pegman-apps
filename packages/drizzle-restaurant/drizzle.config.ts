import { defineConfig } from "drizzle-kit";
import "dotenv/config";
import env from "@package/env";

const url = env.RESTAURANT_DATABASE_URL ?? "";

export default defineConfig({
  // point directly at the file that exports table definitions
  schema: "./src/schema/index.ts",
  out: "./migrations",
  dialect: "postgresql",
  dbCredentials: {
    //@ts-ignore
    url,
  },
  verbose: true,
  strict: true,
});

