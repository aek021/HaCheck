# CyberShield Nepal - Vercel Deployment Guide

## 🚨 Critical Fixes Applied

The authentication system has been completely fixed for Vercel production. Here's what was wrong and what was fixed:

### Root Causes Identified

1. **SQLite database on Vercel** (CRITICAL) - Vercel's serverless environment is ephemeral and read-only. SQLite files cannot persist. **Fixed**: Created dual-schema setup - SQLite for local dev, PostgreSQL for production.

2. **No middleware.ts** - Protected routes had no server-side protection. **Fixed**: Added `middleware.ts` with proper route protection.

3. **Missing Google OAuth env vars** - `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` were not configured. **Fixed**: Added to `.env.example` with instructions.

4. **NEXTAUTH_URL pointing to localhost** - Production needs the deployed URL. **Fixed**: Updated `.env.example` with production instructions.

5. **No seed data in production** - Admin and Demo users don't exist in production DB. **Fixed**: Updated `prisma/seed.ts` with idempotent seeding.

6. **In-memory rate limiting on serverless** - Won't work across function instances. **Fixed**: Removed from register route.

7. **Missing NextAuth adapter models** - `Account`, `Session`, `VerificationToken` models were missing for Google OAuth. **Fixed**: Added to Prisma schema.

---

## 📋 Dual Database Setup

The project now uses **two Prisma schemas**:

| Schema | Database | Use Case |
|--------|----------|----------|
| `prisma/schema.sqlite.prisma` | SQLite (`dev.db`) | Local development |
| `prisma/schema.prisma` | PostgreSQL | Vercel production |

### Local Development
```bash
# Setup local database
npm run db:local

# Run dev server
npm run dev
```

### Production (Vercel)
```bash
# Setup production database
npm run db:prod
```

---

## 📋 Step-by-Step Deployment

### Step 1: Set Up PostgreSQL Database

Create a free PostgreSQL database using **Supabase** (recommended):

1. Go to https://supabase.com and sign up
2. Create a new project
3. Go to **Project Settings → Database → Connection string**
4. Copy the connection string (use the "Transaction" pooler for serverless)
5. It should look like: `postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres`

### Step 2: Configure Vercel Environment Variables

In **Vercel → Project → Settings → Environment Variables**, add:

```
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres
NEXTAUTH_URL=https://[YOUR-VERCEL-DOMAIN].vercel.app
NEXTAUTH_SECRET=[GENERATE-A-STRONG-SECRET]
GOOGLE_CLIENT_ID=[YOUR-GOOGLE-CLIENT-ID]
GOOGLE_CLIENT_SECRET=[YOUR-GOOGLE-CLIENT-SECRET]
NEXT_PUBLIC_APP_URL=https://[YOUR-VERCEL-DOMAIN].vercel.app
```

Generate a strong secret:
```bash
openssl rand -base64 32
```

### Step 3: Set Up Google OAuth

1. Go to https://console.cloud.google.com/apis/credentials
2. Create a new OAuth 2.0 Client ID
3. Application type: **Web application**
4. **Authorized JavaScript origins**:
   - `https://[YOUR-VERCEL-DOMAIN].vercel.app`
   - `http://localhost:3000` (for local dev)
5. **Authorized redirect URIs**:
   - `https://[YOUR-VERCEL-DOMAIN].vercel.app/api/auth/callback/google`
   - `http://localhost:3000/api/auth/callback/google` (for local dev)
6. Copy the Client ID and Client Secret to Vercel env vars

### Step 4: Run Database Migration

After setting up the database, run the migration:

```bash
# From your local machine
npx prisma migrate deploy --schema prisma/schema.prisma
```

Or use Vercel's build command (already configured in `vercel.json`).

### Step 5: Seed the Database

Seed the admin and demo users:

```bash
# From your local machine
npx tsx prisma/seed.ts
```

### Step 6: Deploy to Vercel

```bash
# Push to GitHub
git add .
git commit -m "Fix authentication for Vercel production"
git push origin main

# Or deploy directly
vercel --prod
```

---

## 🔑 Test Credentials

| Account | Email | Password | Role |
|---------|-------|----------|------|
| Admin | `admin@cybershieldnepal.com` | `Admin@CyberShield2026` | ADMIN |
| Demo | `demo@cybershieldnepal.com` | `Demo@User2026` | USER |

---

## 🧪 Testing Checklist

### Admin Login
- [ ] Navigate to `/auth/signin`
- [ ] Enter admin credentials
- [ ] Click "Sign In"
- [ ] Verify redirect to `/dashboard`
- [ ] Refresh page - session persists
- [ ] Access `/admin` - admin panel loads
- [ ] Click "Sign Out" - returns to home

### Demo Login
- [ ] Navigate to `/auth/signin`
- [ ] Click "Try Demo Login" button
- [ ] Verify redirect to `/dashboard`
- [ ] Refresh page - session persists
- [ ] Access protected routes

### Google Login
- [ ] Navigate to `/auth/signin`
- [ ] Click "Continue with Google"
- [ ] Complete Google OAuth flow
- [ ] Verify redirect to `/dashboard`
- [ ] Refresh page - session persists
- [ ] Click "Sign Out"

### API Endpoints
- [ ] `GET /api/auth/providers` - returns providers list
- [ ] `GET /api/auth/session` - returns session or null
- [ ] `GET /api/auth/csrf` - returns CSRF token
- [ ] `POST /api/auth/signin` - authenticates user
- [ ] `POST /api/auth/signout` - signs out user

---

## 🔍 Troubleshooting

### "Authentication Error" on Vercel
1. Check Vercel logs: **Vercel → Project → Deployments → Latest → Logs**
2. Verify `DATABASE_URL` is set correctly (PostgreSQL URL, not SQLite)
3. Verify `NEXTAUTH_SECRET` is set
4. Verify `NEXTAUTH_URL` matches your Vercel domain
5. Check if database migration was applied

### Google Login Fails
1. Verify `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set
2. Verify redirect URI matches exactly: `https://[DOMAIN]/api/auth/callback/google`
3. Check Google Cloud Console for the correct domain

### Database Connection Errors
1. Check if Supabase/Neon database is active
2. Verify connection string format
3. Try using the transaction pooler URL
4. Check if IP restrictions are enabled

### Local Development Database Errors
1. Run `npm run db:local` to set up SQLite
2. Verify `.env` has `DATABASE_URL="file:./dev.db"`
3. Run `npm run dev` to start the dev server

---

## 📁 Files Modified

| File | Change |
|------|--------|
| `prisma/schema.prisma` | PostgreSQL schema for production |
| `prisma/schema.sqlite.prisma` | **NEW** - SQLite schema for local dev |
| `lib/auth.ts` | Added logging, Google OAuth fix, redirect callback |
| `middleware.ts` | **NEW** - Route protection |
| `prisma/seed.ts` | Idempotent seeding for production |
| `prisma/migrations/` | **NEW** - PostgreSQL migration |
| `components/auth/signin-form.tsx` | Added demo login button, better error handling |
| `app/auth/error/page.tsx` | Better error messages |
| `app/api/auth/register/route.ts` | Removed in-memory rate limiting |
| `lib/prisma.ts` | Serverless compatibility |
| `next.config.mjs` | Serverless external packages |
| `vercel.json` | Build configuration |
| `package.json` | Added tsx, dual-schema scripts |
| `.env.example` | Production environment variables |