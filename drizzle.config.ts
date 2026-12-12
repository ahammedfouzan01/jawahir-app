import { defineConfig } from "drizzle-kit";

// Reads DATABASE_URL from the environment so the same config works locally,
// in CI, and against a hosted Postgres (Neon / Supabase / Vercel Postgres).
// Falls back to the original local development database.
const url =
  process.env.DATABASE_URL ??
  "postgresql://postgres:postgres@127.0.0.1:5432/app_db";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
});
