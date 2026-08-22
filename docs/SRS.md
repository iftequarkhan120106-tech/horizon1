# System Requirements Specification (SRS) — Horizon Digital

## 1. Purpose & Scope
This document defines the formal software requirements specification for the Horizon Digital website. Horizon Digital is a premium Digital Marketing, Advertising, and Creative Strategy agency. The application serves as the flagship digital touchpoint for clients, corporate inquiries, campaign leads, and prospective strategic partners.

## 2. Objectives & User Persona
- **Primary Audience:** Executive leadership, brand managers, CMOs, and marketing directors seeking agency partnerships.
- **Core Goal:** Demonstrate creative excellence, communicate service disciplines, establish trust, and convert visitor interest into direct inquiries.
- **Brand Tone:** Editorial, creative, authoritative, modern, luxury agency, trustworthy.

## 3. Functional Requirements

### 3.1 Global Navigation & Header
- Permanent header containing the Horizon Digital brand wordmark.
- Connected links to `/`, `/about`, `/services`, `/contact`.
- Action CTA button: "Get in Touch" pointing to `/contact`.
- Accessible mobile drawer with keyboard navigation support.
- Zero instances of "Let's Talk".

### 3.2 Page Requirements
- **Home (`/`):** Hero headline ("Ideas That Move Brands Forward."), agency narrative, 6 core service previews (01-06), 4 qualitative distinction pillars, 5-stage methodology overview, final CTA banner.
- **About (`/about`):** Agency story, Mission statement, Vision statement, 4 core values (Craftsmanship, Clarity, Adaptability, Partnership), 5-stage approach breakdown, CTA banner.
- **Services (`/services`):** Detailed breakdown of all 6 core services (Digital Marketing, Social Media Marketing, Advertising, Branding, Content Creation, Web & Digital Solutions), including key deliverables and strategic value statements.
- **Contact (`/contact`):** Direct phone link (`tel:+918378964111`), email link (`mailto:darshgkarnani@gmail.com`), WhatsApp link (`https://wa.me/918378964111`), LinkedIn profile, Instagram account, and interactive contact form.

### 3.3 Backend API Requirements
- Endpoint: `POST /api/inquiries`
- Validates request payload against Zod schema (`inquirySchema`).
- Enforces request body size limits (< 10 KB).
- Evaluates honeypot field (`website`) to filter automated spam bots.
- Enforces IP-based rate limiting (5 attempts/min per IP).
- Inserts validated records into PostgreSQL database (`inquiries` table).
- Returns 503 response if `DATABASE_URL` is unconfigured without breaking static site navigation.

## 4. Non-Functional Requirements

### 4.1 Visual Design & Brand Token System
- Color Palette: Warm Ivory (`#FAF8F5`), Off-White, Soft Beige (`#EFECE6`), Light Cream (`#FCFAF6`), Deep Charcoal (`#121312`), Deep Horizon Green (`#0E3B2E`).
- Color Distribution: 75% Ivory/Cream, 15% Black/Charcoal, 10% Deep Green.
- Dotted Paper Texture: Lightweight CSS radial-gradient dots overlay.
- Typography: Google Fonts `Playfair Display` (Serif Display) and `Plus Jakarta Sans` (Sans Body).

### 4.2 Accessibility & Responsiveness
- Full responsive support from 320px to 1440px+ without horizontal overflow.
- Accessible ARIA labels, semantic HTML5 tags (`header`, `nav`, `main`, `footer`, `section`), visible focus outlines (`focus-visible`).
- Color contrast compliant with WCAG 2.1 Level AA standards.

### 4.3 Security & SEO
- Production security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`).
- Automated OpenGraph, Twitter card metadata, dynamic `sitemap.xml`, and `robots.txt`.
