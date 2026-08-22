# HORIZON DIGITAL — Complete Production-Ready Full-Stack Web Platform

**Horizon Digital** is a strategy-led creative digital, advertising, and branding agency website with a full PostgreSQL backend, CRM-grade Admin Dashboard (`/admin`), automated SMTP email notifications, responsive mobile/desktop design, and robust security architecture.

---

## 🌟 Key Highlights & Full-Stack Architecture

- **Visual Aesthetic:** Warm Ivory (`#FAF8F5`), Off-White, Soft Beige (`#EFECE6`), Deep Horizon Green (`#0E3B2E`), Deep Charcoal (`#121312`), subtle editorial paper texture, serif & sans typography (`Playfair Display` & `Plus Jakarta Sans`).
- **PostgreSQL Database:** Automatic schema initialization, parameterized queries (`pg`), and migration runner (`scripts/migrate.ts`).
- **Full-Featured Admin Dashboard (`/admin`):**
  - Protected by secure HMAC-SHA256 HTTP-only session cookies.
  - Interactive overview cards: **Total Enquiries**, **New**, **Contacted**, **In Progress**, **Completed**.
  - Search by Name, Email, Phone, Company, Service.
  - Filter by status (`ALL`, `NEW`, `CONTACTED`, `IN_PROGRESS`, `COMPLETED`) and sort by Newest / Oldest.
  - Detail drawer with status transitions (`NEW` → `CONTACTED` → `IN_PROGRESS` → `COMPLETED`), delete safeguard, and 1-tap customer reply (`mailto:`, `tel:`, `WhatsApp`).
- **Automated SMTP Email Notifications:** Instantly sends an editorial HTML + plaintext email notification to the site owner whenever a visitor submits an enquiry.
- **Enterprise Security:** Zod validation, honeypot bot trap, IP-based rate limiting, 10KB payload restrictions, constant-time credential comparison, and security headers.
- **Centralized Developer Credit:**
  - *"Designed & Developed by Iftequar Ahmed Khan"*
  - Email: [`iftequar.khan.dev@gmail.com`](mailto:iftequar.khan.dev@gmail.com) (configured centrally in [`src/content/site.ts`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/content/site.ts)).

---

## 🚀 Quick Start (Local Setup)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy the template to create your `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
# PostgreSQL Connection URL
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/horizon_digital

# Admin Authentication
ADMIN_EMAIL=admin@horizondigital.hq
ADMIN_PASSWORD=HorizonAdmin@2026!
ADMIN_SECRET=horizon-digital-production-secret-admin-session-salt-key-2026

# SMTP Email Notification (Optional in local development)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Public URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEVELOPER_EMAIL=iftequar.khan.dev@gmail.com
```

### 3. Run Database Migrations
```bash
npm run db:migrate
```

### 4. Run Unit Tests & Linting
```bash
npm test
npm run lint
```

### 5. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ PostgreSQL Database Setup & Schema

### Database Table: `inquiries`
```sql
CREATE TABLE IF NOT EXISTS inquiries (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  company VARCHAR(100),
  service VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'IN_PROGRESS', 'COMPLETED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_email ON inquiries(email);
CREATE INDEX IF NOT EXISTS idx_inquiries_phone ON inquiries(phone);
```

To run the migration against any PostgreSQL instance:
```bash
npm run db:migrate
```

---

## 🔐 Admin Dashboard & Authentication Guide

1. **Access the Login Screen:**
   Navigate to [http://localhost:3000/admin/login](http://localhost:3000/admin/login).
2. **Default Development Credentials:**
   - **Email:** `admin@horizondigital.hq` (or value of `ADMIN_EMAIL`)
   - **Password:** `HorizonAdmin@2026!` (or value of `ADMIN_PASSWORD`)
3. **Session Security:**
   - Authenticated sessions use an HTTP-only, secure, same-site cookie (`horizon_admin_session`) signed with HMAC-SHA256 using `ADMIN_SECRET`.
4. **CRM Operations in `/admin`:**
   - **Metrics:** Click any metric card (**Total**, **New**, **Contacted**, **In Progress**, **Completed**) to instantly filter the list.
   - **Search:** Search across client names, emails, phone numbers, companies, or services.
   - **View & Reply:** Click **View** on any enquiry to inspect the full project scope, compose direct emails (`mailto:`), initiate phone calls (`tel:`), or launch WhatsApp.
   - **Status Transitions:** Change status between `NEW` → `CONTACTED` → `IN_PROGRESS` → `COMPLETED`.
   - **Delete:** Safely delete an enquiry with confirmation safeguard.

---

## 📧 Email Notification Setup

Whenever a visitor submits the contact form, an email notification is automatically dispatched to the website owner (`ADMIN_EMAIL`).

### Using Gmail SMTP:
1. Enable 2-Factor Authentication on your Google account.
2. Generate an **App Password** (Google Account -> Security -> 2-Step Verification -> App passwords).
3. Set the following in `.env.local` or your production hosting dashboard:
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=yourname@gmail.com
   EMAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx
   ADMIN_EMAIL=yourname@gmail.com
   ```

> [!NOTE]
> If SMTP credentials are omitted during offline development, the enquiry will remain **safely saved in PostgreSQL**, and the server will log a safe notice without disrupting the user experience.

---

## 📱 Mobile Device Testing Over Local Wi-Fi

To test the website and admin dashboard on your physical mobile phone:
1. Connect your smartphone to the same Wi-Fi network as your computer.
2. Start the dev server: `npm run dev`.
3. Note your computer's local IP (e.g. `192.168.x.x`).
4. Open Safari or Chrome on your phone and navigate to:
   ```
   http://192.168.208.1:3000
   ```
   *(Replace with your computer's actual Wi-Fi IPv4 address)*

---

## 🌐 Production Deployment Guide

### Step 1: Database (PostgreSQL Cloud)
1. Create a serverless PostgreSQL database on **Neon** ([neon.tech](https://neon.tech)), **Supabase** ([supabase.com](https://supabase.com)), or **Render** ([render.com](https://render.com)).
2. Copy your connection URI:
   ```
   postgresql://user:password@ep-host.region.aws.neon.tech/neondb?sslmode=require
   ```

### Step 2: Next.js Platform (Vercel / Railway / Node.js)
1. Push your repository to GitHub / GitLab.
2. Import project into **Vercel** or **Railway**.
3. Add Production Environment Variables in the project settings:
   - `DATABASE_URL` = *(Your Cloud PostgreSQL URI)*
   - `ADMIN_EMAIL` = *(Your secure admin email)*
   - `ADMIN_PASSWORD` = *(Your strong admin password)*
   - `ADMIN_SECRET` = *(Random 32+ character secret key)*
   - `EMAIL_HOST` = `smtp.gmail.com`
   - `EMAIL_PORT` = `587`
   - `EMAIL_USER` = *(Your SMTP email)*
   - `EMAIL_PASSWORD` = *(Your SMTP App Password)*
   - `NEXT_PUBLIC_SITE_URL` = `https://your-custom-domain.com`
   - `NEXT_PUBLIC_DEVELOPER_EMAIL` = `iftequar.khan.dev@gmail.com`
4. Deploy the application.
5. Run migrations by triggering `npm run db:migrate` or let the automatic schema initialization run on first request.

---

## 📋 Project Directory Structure

```
horizon-digital/
├── db/
│   └── migrations/
│       └── 001_create_inquiries.sql     # Database schema & indexes
├── scripts/
│   └── migrate.ts                       # Standalone migration script
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── login/page.tsx           # Secure Admin Login Screen
│   │   │   └── page.tsx                 # CRM Admin Dashboard
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── login/route.ts   # POST admin login
│   │   │   │   │   ├── logout/route.ts  # POST admin logout
│   │   │   │   │   └── me/route.ts      # GET verify admin session
│   │   │   │   └── inquiries/
│   │   │   │       ├── route.ts         # GET filtered enquiries & stats
│   │   │   │       └── [id]/route.ts    # GET, PATCH status, DELETE enquiry
│   │   │   └── inquiries/
│   │   │       └── route.ts             # POST public contact form enquiry
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── services/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── ContactForm.tsx              # Validated enquiry form
│   │   ├── Footer.tsx                   # Footer with Developer Credit
│   │   └── Header.tsx                   # Responsive header & drawer
│   ├── content/
│   │   └── site.ts                      # Centralized site & developer config
│   └── lib/
│       ├── auth.ts                      # HMAC-SHA256 session auth
│       ├── db.ts                        # PostgreSQL connection & queries
│       ├── email.ts                     # SMTP email notification dispatch
│       ├── rate-limit.ts                # In-memory IP rate limiter
│       ├── validation.ts                # Zod enquiry schemas
│       └── __tests__/
│           └── inquiry.test.ts          # Automated unit test suite
├── .env.example
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

---

## 👨‍💻 Developer Information

- **Designed & Developed by:** Iftequar Ahmed Khan
- **Email:** [`iftequar.khan.dev@gmail.com`](mailto:iftequar.khan.dev@gmail.com)
- **Centralized Config Location:** [`src/content/site.ts`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/content/site.ts)
