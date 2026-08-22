# Security & Data Protection Policy — Horizon Digital

## 1. Environment Variables & Secrets Management
- All sensitive credentials (such as `DATABASE_URL` and API secrets) must strictly reside in `.env.local` or environment secret vaults.
- Secrets are NEVER hardcoded into source code, client bundles, or public repositories.
- Git ignores `.env`, `.env.local`, and all `.env.*.local` files automatically.
- Only non-sensitive variables prefixed with `NEXT_PUBLIC_` are exposed to the client.

## 2. Server-Side Request Validation
- The endpoint `POST /api/inquiries` utilizes `Zod` schema validation to sanitize and validate all input fields.
- Input fields enforce strict string length boundaries (e.g., Name <= 100, Message <= 2000).
- Regex verification ensures email and phone inputs conform to RFC standards.

## 3. Anti-Spam & Bot Prevention (Honeypot)
- The contact form contains an invisible honeypot field (`website`) hidden via CSS and `tabIndex={-1}`.
- Spambots that auto-populate hidden input fields trigger a silent rejection or immediate 400 error, preventing unauthorized database insertions.

## 4. Rate Limiting Architecture
- API routes utilize an IP-based rate limiter (5 requests per 60 seconds).
- **Single-Node / Local Dev:** Uses in-memory tracking via Map.
- **Distributed Production:** In multi-instance serverless deployments (such as Vercel, AWS Lambda, or Kubernetes clusters), deploy a distributed store such as Redis or Upstash (`@upstash/ratelimit`) to enforce rate limits across instances.

## 5. Database Protection & SQL Injection Prevention
- Database interactions use the Node PostgreSQL (`pg`) library with parameterized SQL statements (`$1`, `$2`, etc.).
- Direct string concatenation or raw interpolation of user input is strictly prohibited.
- Connection pools enforce SSL encryption in production (`ssl: { rejectUnauthorized: false }`).

## 6. Production Security Headers
The application enforces standard production HTTP headers configured in `next.config.ts`:
- `X-Frame-Options: DENY` (Prevents clickjacking)
- `X-Content-Type-Options: nosniff` (Prevents MIME-type sniffing)
- `Referrer-Policy: strict-origin-when-cross-origin` (Protects referrer data)
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` (Disables unused browser hardware APIs)
- `Strict-Transport-Security` (Forces HTTPS connections)
