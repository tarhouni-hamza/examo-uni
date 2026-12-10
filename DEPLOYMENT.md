# Deploy Examo to Vercel

This guide prepares the current MVP for a private beta. It is not a
production security certification. Review the launch blockers in
[`PRODUCT_SPEC.md`](./PRODUCT_SPEC.md) before opening the app to the public.

## 1. Create the production database

Create a managed PostgreSQL database with your provider (for example, Neon or
Supabase). Use its TLS connection string. Keep a separate database for Preview
and Production so preview data cannot overwrite real user data.

## 2. Apply the schema

This repository includes an initial Prisma migration. From a trusted terminal,
set `DATABASE_URL` to the target database and run:

```bash
npm ci
npm run db:deploy
```

Do this once for each database before the first deployment. For future schema
changes, create and review a migration locally with `npm run db:migrate`, commit
the generated `prisma/migrations` files, then apply them with `npm run db:deploy`.
Do not use `prisma db push` for deployed databases. This project no longer
includes a demonstration seed command; create test accounts through signup.

## 3. Connect the source to Vercel

Push this project directory to a private GitHub repository, then import that
repository in Vercel. Vercel should detect the Next.js framework automatically.
Use the repository root containing `package.json` and `prisma/schema.prisma` as
the project root. Keep the default install and build commands; the build script
generates Prisma Client before running `next build`.

## 4. Set environment variables

Set these in Vercel for Preview and Production, using the matching database for
each environment:

| Variable              | Value                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`        | TLS-enabled pooled connection string for that environment's PostgreSQL database                                     |
| `AUTH_SECRET`         | A unique, high-entropy secret; generate a different value from local development                                    |
| `NEXT_PUBLIC_APP_URL` | The canonical HTTPS URL for that deployment (use the Vercel preview URL for Preview and your domain for Production) |
| `RESEND_API_KEY`      | Secret key from Resend; required for email/password signup confirmation and owner alerts                              |
| `RESEND_FROM_EMAIL`   | Sender address allowed by your Resend account; verify your sending domain for production delivery                    |
| `ACCOUNT_ALERT_EMAIL` | Inbox that receives new-account and successful-login alerts                                                           |
| `ADMIN_EMAIL`         | Exact owner account email allowed to open the private `/admin` dashboard                                                   |

Do not copy `.env` to Vercel or commit it to Git. Do not set `OPENAI_API_KEY`
or storage tokens unless the corresponding feature is intentionally configured.
Auth.js can use Vercel's deployment URL; only set
`AUTH_URL` if your hosting configuration requires it.

Email/password signup sends a six-digit verification code through Resend before
creating the account. Codes expire after 10 minutes, allow five attempts, and
are limited to three sends per hour per address. Google signup uses Google's
verified email instead. `RESEND_API_KEY` and `RESEND_FROM_EMAIL` must be set for
email/password signups to work. Account alerts send a user's name, email address,
event type, and event time to `ACCOUNT_ALERT_EMAIL` when that recipient is set.
Create the API key in your Resend account and use a sender address permitted by
that account. For local development, use the ignored `.env` file; in Vercel,
add them to the environments where you want email to work. Resend's
[Node.js email guide](https://resend.com/nodejs) documents API setup; its
[sender domain guidance](https://resend.com/changelog/official-n8n-node-for-resend)
explains how to send from a verified domain.

The private `/admin` dashboard is restricted to the account whose email matches
`ADMIN_EMAIL` (case-insensitive). It shows registration counts, successful
sign-ins, active accounts over 30 days, and recent accounts. Successful sign-in
timestamps are recorded in `AuditLog`; database write failures are logged and
do not block authentication. Set `ADMIN_EMAIL` in each Vercel environment where
you want owner access.

After adding a migration, apply it to the target database with
`npm run db:deploy` from a trusted terminal before the deployment uses the new
schema. The email confirmation flow requires the `SignupVerification` table.

For migrations, run `npm run db:deploy` from a trusted terminal using the
provider's direct (non-pooled) PostgreSQL connection string as `DATABASE_URL`.
For Vercel runtime, use the provider's pooled connection string. Follow the
provider's Prisma guidance for pool mode and connection limits; do not copy a
pool suffix or limit from another provider.

## 5. Deploy a preview and verify

Deploy a Preview first, then check:

- `https://YOUR_PREVIEW_URL/api/health` returns `{"status":"ok",...}`.
- A database connectivity or missing-schema problem returns HTTP 503 from the
  health endpoint, with a safe status and no connection details.
- Signup, login, and sign-out work over HTTPS.
- A new account starts with empty, user-owned study records and sees no sample tasks; a returning account sees its saved subjects, plans, flashcards, and progress.
- The browser has no uncaught errors, and `/icon.svg` loads successfully.
- Preview and Production are connected to separate databases.

After preview review, assign the Production domain and confirm `NEXT_PUBLIC_APP_URL`
and `DATABASE_URL` are set to the Production values before deploying.

## Before inviting more than a small preview group

This is still an MVP. Full quiz and mock-exam results are not persisted, Arabic
RTL needs end-to-end review, and account recovery, rate limiting, private file
storage, backups, monitoring, export/deletion, and legal review are not complete.

## Database capacity for 100 users

PostgreSQL can store 100 accounts easily. That number alone does not describe
traffic capacity: 100 registered accounts differ from 100 simultaneous active
users. Vercel can run multiple serverless instances, and each instance can open
database connections. Use a managed PostgreSQL plan with a pooler, set the
runtime connection string and connection cap according to that provider's
Prisma/Vercel instructions, and monitor active connections, CPU, memory, and
query latency. Keep the migration connection direct and the runtime connection
pooled where the provider recommends it.

This repository has not been load-tested at 100 concurrent users. Before
promising that traffic level, run a controlled load test against a staging
deployment with a staging database sized like production. Add distributed
signup/API rate limiting and alerting before sharing publicly; this app does not
currently implement those controls.
