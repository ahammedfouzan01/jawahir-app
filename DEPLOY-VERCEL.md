# Deploying JAWAHIR to Vercel

**Verified in this pass:** `npx next build` completes with no errors (run against a placeholder
`DATABASE_URL`), and `npx tsc --noEmit` is clean. All 40 routes compile. I have not deployed this
to a real Vercel account, so the account-side steps below are the part that is unproven.

## What you need first

1. The project in a GitHub repo.
2. A hosted Postgres database. Vercel Postgres, Neon or Supabase all work. You want the
   **pooled** connection string, and it must end with `?sslmode=require`.
3. Nothing else for a first deploy. No Vercel-specific config file is required - the
   framework is detected automatically.

## Steps

1. Push the project to GitHub.
2. In Vercel: **Add New -> Project**, import the repo. Framework preset: Next.js. Leave the
   build and output settings alone.
3. **Settings -> Environment Variables**: add `DATABASE_URL` for Production, Preview and
   Development. Paste the hosted connection string.
4. **Deploy.** The build will succeed, but every page will error on load until the database
   has a schema. That is expected at this point.
5. Create the schema and seed the content, from your own machine, pointing at the hosted
   database:

   ```bash
   export DATABASE_URL="postgresql://...?sslmode=require"

   npx drizzle-kit push

   ADMIN_BOOTSTRAP_NAME="Fest Coordinator" \
   ADMIN_BOOTSTRAP_EMAIL="you@example.com" \
   ADMIN_BOOTSTRAP_PASSWORD="at-least-8-chars" \
   npx tsx src/db/seed.ts
   ```

   Delete `drizzle.config.json` before you do this. The new `drizzle.config.ts` reads
   `DATABASE_URL` from the environment; the old `.json` hardcodes localhost and cannot read env
   vars at all, so `push` would silently target the wrong database.

6. Reload the site. `/login` will no longer offer first-time setup, and you sign in with the
   username `ADMIN` or the email you seeded, plus that password.

## Two things that will not work on Vercel yet

### 1. File uploads

`src/lib/uploads.ts` writes to `storage/uploads` on the local disk. On Vercel the filesystem
is read-only, so every upload fails with `EROFS`. And even if it were writable, Vercel caps
request bodies at 4.5 MB on Hobby (the app allows 40 MB), so a scanned syllabus PDF cannot be
posted through a function at all.

This needs object storage - Vercel Blob, S3 or Cloudflare R2 - with the upload path writing
there and `/api/files/[id]` streaming or redirecting from it. Until that is done: do not upload
through the admin UI, and put any static assets in `public/` instead.

### 2. Long PDF ingestion

The admin PDF/OCR ingest route sets no `maxDuration`, so it inherits the plan default (10s on
Hobby, 60s on Pro). A 95-page scan will time out mid-request. Either add
`export const maxDuration = 300` to that route on a Pro plan, or move ingestion to a background
job.

## Environment variables

See `.env.example`. Only `DATABASE_URL` is required. The AI tutor keys are optional - without
them the tutor degrades, but the rest of the platform runs normally.
