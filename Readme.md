# Acme Admin SaaS Dashboard

Production-ready Next.js 15 admin dashboard with App Router, TypeScript, Tailwind CSS, Framer Motion, Prisma, PostgreSQL, JWT auth, Twilio Verify OTP, and Groq AI chat.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL` to a PostgreSQL connection string and set `JWT_SECRET` to at least 32 random characters.

4. Generate Prisma and migrate:

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run db:seed
```

5. Start development:

```bash
npm run dev
```

Seed login:

- Email: `admin@acme.com`
- Password: `Admin123!`

## Environment Variables

```env
DATABASE_URL=
JWT_SECRET=
NEXT_PUBLIC_APP_URL=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_VERIFY_SERVICE_SID=
GROQ_API_KEY=
```

Twilio variables are optional in local development. If they are empty, the OTP route accepts any 6 digit code so the full flow remains testable.

## Railway PostgreSQL

1. Create a Railway project.
2. Add a PostgreSQL database.
3. Copy the public `DATABASE_URL`.
4. Add it to `.env` locally and to Vercel project environment variables.
5. Run `npm run prisma:migrate -- --name init` against the Railway database.

## Twilio Verify

1. Create a Twilio account.
2. Create a Verify service.
3. Add `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, and `TWILIO_VERIFY_SERVICE_SID` to `.env`.
4. Phone login will send SMS OTP through Twilio Verify, enforce 5 minute expiry, and cap attempts at 3.

## Groq

1. Create a Groq API key.
2. Add `GROQ_API_KEY` to `.env`.
3. The floating assistant uses `llama-3.3-70b-versatile`.

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add all environment variables.
4. Set the build command to `npm run build`.
5. Deploy.

## Authentication Flow

Email login validates with Zod, verifies the bcrypt password, creates a signed JWT with `jose`, and stores it in an HTTP-only cookie. Phone login creates an OTP session, sends a Twilio Verify code, verifies it server-side, creates or finds a user, then issues the same JWT cookie. Middleware protects all dashboard routes and redirects unauthenticated users to `/login`.

## Folder Structure

- `app`: App Router pages, layouts, loading and error boundaries, API routes.
- `components`: Reusable UI primitives and dashboard widgets.
- `hooks`: Client hooks including toast state.
- `lib`: Auth, Prisma, validators, Twilio, mock analytics data, shared utilities.
- `services`: Axios API client.
- `store`: UI state with Zustand.
- `prisma`: Prisma schema and seed script.
- `types`: Shared TypeScript types.
- `styles`: Additional style utilities.
- `middleware`: Middleware re-export folder requested for enterprise structure.
- `utils`: Framework-neutral helper functions.
