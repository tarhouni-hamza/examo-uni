# Examo

Examo is an Arabic-first, multilingual exam-preparation workspace for university students. It helps students organize subjects, schedule revision, practice active recall and understand their study progress.

> **Status:** MVP foundation / development scaffold. Authentication, subject management, core study algorithms, dashboard, practice interfaces and progress summaries are implemented. File storage, full mock-exam lifecycle, group invitations, AI generation, account export/deletion, and production operational controls still require completion and verification. Do not deploy this repository as a finished production service without closing the items in `PRODUCT_SPEC.md` and `DEPLOYMENT.md`.

## Stack

- Next.js App Router + React + TypeScript
- Tailwind CSS
- Prisma ORM + PostgreSQL
- Auth.js credentials provider + bcrypt password hashing
- Zod validation
- Vitest tests
- Optional OpenAI integration point (not required for core app)

## Requirements

- Node.js 20.9+
- npm 10+
- PostgreSQL 14+

## Local setup

```bash
cp .env.example .env
# Set DATABASE_URL and AUTH_SECRET in .env
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Open http://localhost:3000. The health endpoint is `/api/health`.

Every account starts with its own empty study workspace. Subjects, plans,
flashcards and progress are saved to that account and restored after sign-in.

## Environment variables

| Variable | Required | Purpose |
|---|---:|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` | Yes | Auth.js signing/encryption secret |
| `AUTH_URL` | Local / optional | Auth.js canonical URL where required by hosting setup |
| `GOOGLE_CLIENT_ID` | No | Reserved for optional Google OAuth provider |
| `GOOGLE_CLIENT_SECRET` | No | Reserved for optional Google OAuth provider |
| `OPENAI_API_KEY` | No | Reserved for optional AI study tools; not used by core MVP |
| `BLOB_READ_WRITE_TOKEN` | No | Reserved for private file storage integration |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public canonical URL used for metadata and sitemap |
| `RESEND_API_KEY` | Required for email/password signup | Resend credential for verification codes and owner alerts |
| `RESEND_FROM_EMAIL` | Required for email/password signup | Verified/allowed sender address for verification and account alerts |
| `ACCOUNT_ALERT_EMAIL` | No | Operator inbox for successful sign-in and signup notices |
| `ADMIN_EMAIL` | Yes, for owner dashboard | Email address allowed to view the private `/admin` dashboard |

Never commit real credentials. Server-only secrets must not use `NEXT_PUBLIC_`.

## Database

- `npm run db:push` — synchronize Prisma schema without migration history.
- `npm run db:migrate` — create/apply a development migration.

Use migrations for shared environments. Back up production data before schema changes.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

These checks must be run in an environment with dependencies installed and a valid Prisma environment. The repository's build status is not certified until these commands complete successfully.

## API

- `GET /api/health` — liveness response.
- `GET /api/subjects` — list the authenticated user's subjects.
- `POST /api/subjects` — create a subject (Zod validated).
- `POST /api/study-plan` — generate and save a subject revision plan.
- `POST /api/flashcards/:id/review` — schedule a card after a recall rating.

All implemented private API handlers require an authenticated session and scope database reads to the current user.

## Internationalization

Translation dictionaries live in `lib/i18n.ts`. Arabic, French and English base labels are defined there. The current UI is not yet fully wired to locale routing or end-to-end RTL layout; complete that before describing the app as fully localized.

## PWA

A web app manifest is included. Offline caching, background synchronization and install icons are not yet implemented.

## Security notes

- Passwords are hashed with bcrypt.
- Server-side validation is performed on signup, subject creation and study-plan inputs.
- Private queries and study-plan task updates use authenticated user ownership filters.
- File upload endpoints are intentionally not exposed until private storage, MIME inspection, malware scanning, size limits and authorization are implemented.
- Add distributed rate limiting, email verification, account recovery, audit coverage and security monitoring before production.

## License

Proprietary / all rights reserved unless a separate license is added.
