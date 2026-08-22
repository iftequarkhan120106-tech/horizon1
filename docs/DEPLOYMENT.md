# Deployment & Production Setup Guide — Horizon Digital

## 1. Local Development Setup
1. Clone or open project directory:
   ```bash
   cd C:\Users\HP\.gemini\antigravity\scratch\horizon-digital
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment configuration:
   ```bash
   cp .env.example .env.local
   ```
4. Start local development server:
   ```bash
   npm run dev
   ```
5. Open browser at `http://localhost:3000`.

## 2. Database Migration Setup
1. Provision a PostgreSQL instance (such as Neon, Supabase, AWS RDS, or local Postgres).
2. Configure `DATABASE_URL` in `.env.local`:
   ```env
   DATABASE_URL=postgresql://[user]:[password]@[host]:5432/[dbname]?sslmode=require
   ```
3. Execute SQL migration script against your database:
   ```bash
   psql $DATABASE_URL -f db/migrations/001_create_inquiries.sql
   ```
   *(Or run the SQL contents in your hosting platform SQL editor).*

## 3. Git Configuration & Repository Setup
1. Initialize repository:
   ```bash
   git init
   ```
2. Check status and ensure `.env` and `node_modules` are ignored:
   ```bash
   git status
   ```
3. Stage and commit:
   ```bash
   git add .
   git commit -m "feat: complete production-ready Horizon Digital website"
   ```
4. Push to remote repository (GitHub / GitLab):
   ```bash
   git remote add origin https://github.com/your-org/horizon-digital.git
   git branch -M main
   git push -u origin main
   ```

## 4. Vercel / Cloud Deployment
1. Connect GitHub repository to Vercel (or preferred Next.js host).
2. Set Environment Variables in deployment settings:
   - `DATABASE_URL`: `postgresql://...`
   - `NEXT_PUBLIC_SITE_URL`: `https://horizondigital.hq` (or custom domain)
3. Deploy build. Next.js automatically detects App Router and builds static pages & serverless API routes.

## 5. Custom Domain & DNS Setup
1. In hosting provider settings (e.g. Vercel), add your custom domain.
2. Configure DNS A & CNAME records at your domain registrar:
   - A Record: `@` -> `76.76.21.21` (or host IP)
   - CNAME Record: `www` -> `cname.vercel-dns.com`
3. SSL certificate is provisioned automatically via Let's Encrypt / Vercel SSL.

## 6. Verification Commands
- **Lint Check:** `npm run lint`
- **Run Unit Tests:** `npm test`
- **Production Build:** `npm run build`
