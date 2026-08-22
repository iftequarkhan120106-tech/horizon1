# Languages & Technology Stack Overview — Horizon Digital

This document provides a simple, beginner-friendly guide to all the programming languages, frameworks, and tools used to build the **Horizon Digital** website.

---

## 🛠️ Summary of Programming & Coding Languages

| Language / Tech | Primary Role | Files Where Used | Why It Was Used |
| :--- | :--- | :--- | :--- |
| **TypeScript** (`.ts`, `.tsx`) | Core Programming & Logic | `src/app/**`, `src/lib/**`, `src/content/**` | Adds safety and type checking on top of JavaScript, catching bugs early. |
| **React (TSX / JSX)** | User Interface Components | `Header.tsx`, `Footer.tsx`, `ContactForm.tsx` | Allows building interactive, reusable UI components easily. |
| **HTML5** | Web Structure & Semantics | All page components (`<header>`, `<main>`, `<footer>`) | Provides structural foundation, screen-reader support, and SEO indexing. |
| **CSS3 & Tailwind CSS** | Styling & Color System | `src/app/globals.css` | Handles colors, typography, spacing, responsive screens, and the dotted paper texture. |
| **SQL (PostgreSQL)** | Database Management | `db/migrations/001_create_inquiries.sql` | Used to store and query contact form inquiry records safely. |
| **JSON** | Configuration & Data | `package.json`, `tsconfig.json` | Defines project dependencies, scripts, and TypeScript settings. |

---

## 🚀 Key Frameworks & Libraries Explained

### 1. Next.js (App Router)
- **Framework Type:** Full-Stack Web Framework (built on top of React & Node.js).
- **What it does:** Powers page routing (`/`, `/about`, `/services`, `/contact`), server-side API routes (`/api/inquiries`), dynamic sitemap/robots generation, and production site speed optimization.

### 2. Zod
- **Type:** Schema Validation Library.
- **What it does:** Validates user form inputs (name, email, phone, message) both on the client side and server side to prevent invalid data or spam.

### 3. PostgreSQL (`pg`)
- **Type:** Relational Database Client.
- **What it does:** Connects the Next.js server to a PostgreSQL database using parameterized SQL queries to securely save client inquiries.

### 4. Lucide React
- **Type:** Icon System.
- **What it does:** Provides clean, accessible icons (phones, mail, arrows, checks) throughout the navigation and services pages.

---

## 📁 Where to Find the Code in Your Project

- **Website Pages:** [`src/app/`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/app)
- **UI Components:** [`src/components/`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/components)
- **Centralized Text & Content:** [`src/content/site.ts`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/content/site.ts)
- **Validation Logic:** [`src/lib/validation.ts`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/lib/validation.ts)
- **Backend API Route:** [`src/app/api/inquiries/route.ts`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/app/api/inquiries/route.ts)
- **Database Script:** [`db/migrations/001_create_inquiries.sql`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/db/migrations/001_create_inquiries.sql)
