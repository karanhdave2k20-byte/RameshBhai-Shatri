# Rameshbhai Shastri — Vedic Astrology Consultation Website

Premium Dark Gold multilingual (`English`, `ગુજરાતી`, `हिन्दी`) web application built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Prisma ORM (SQLite)**.

## Features
- **Premium Dark Gold UI**: Midnight black, royal navy, and metallic gold theme with custom SVG 3D-style celestial armillary sphere, cosmic wave backdrop, and 22 custom service emblems.
- **Trilingual Support**: Instant switching and persistent state across `English`, `ગુજરાતી`, and `हिन्दी`.
- **12+ Complete Routes**: Home, About, All 22 Astrology Services, Individual Service Details, Book Appointment, Daily/Weekly/Monthly Horoscope (12 signs with live localized date), Blog & Articles, Contact Us, FAQ, Privacy Policy, Terms & Conditions, Disclaimer, plus `/admin`.
- **Database Persistence (Prisma + SQLite)**: Stores appointment bookings (`Appointment`) and contact enquiries (`ContactEnquiry`) with unique `RBS-*` reference codes and status tracking.
- **WhatsApp Integration**: Centrally configured via `WHATSAPP_NUMBER` in `src/config/site.ts`.
- **SEO & Accessibility**: Per-route metadata, `sitemap.xml`, `robots.txt`, and responsive layouts tested from `320px` to `1920px`.

## Local Development

```bash
npm install
cp .env.example .env
npx prisma db push
npm run dev
```

Open `http://localhost:3000` for the public website and `http://localhost:3000/admin` (unlocked with `ADMIN_ACCESS_KEY` from `.env`).

## Deployment

### Option 1: Vercel (Recommended for Next.js)
1. Push repository to GitHub (`karanhdave2k20-byte/RameshBhai-Shatri`).
2. Import the repository on [Vercel](https://vercel.com/new) (or run `vercel login` then `vercel --prod`).
3. **Database note for serverless Vercel**: Local SQLite (`file:./dev.db`) is ephemeral on serverless functions. Connect a managed PostgreSQL database (Vercel Postgres, Neon, or Supabase), update `provider = "postgresql"` in `prisma/schema.prisma`, and set these Environment Variables in Vercel:
   - `DATABASE_URL` — PostgreSQL connection string
   - `ADMIN_ACCESS_KEY` — Strong admin password (min 8 chars)
   - `NEXT_PUBLIC_SITE_URL` — Your live domain (e.g. `https://rameshbhaishastri.com`)

### Option 2: Docker (Works with SQLite or PostgreSQL)
```bash
docker build -t rameshbhai-shastri .
docker run -p 3000:3000 \
  -e DATABASE_URL="file:/app/prisma/dev.db" \
  -e ADMIN_ACCESS_KEY="YourStrongKey" \
  -v rbs_data:/app/prisma \
  rameshbhai-shastri
```
