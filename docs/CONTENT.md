# Content Management & Brand Configuration — Horizon Digital

All core agency content, contact information, navigation, and services are centralized in:
[`src/content/site.ts`](file:///C:/Users/HP/.gemini/antigravity/scratch/horizon-digital/src/content/site.ts)

Modifying this single configuration file updates the entire website consistently across headers, footers, page sections, contact cards, metadata, and form defaults.

## 1. How to Update Contact Information
Open `src/content/site.ts` and locate the `contact` object:

```typescript
contact: {
  phoneDisplay: "8378964111",
  phoneFormatted: "+91 8378964111",
  phoneHref: "tel:+918378964111",
  email: "darshgkarnani@gmail.com",
  emailHref: "mailto:darshgkarnani@gmail.com",
  whatsappDisplay: "Chat on WhatsApp",
  whatsappHref: "https://wa.me/918378964111?text=...",
  linkedinDisplay: "LinkedIn",
  linkedinHref: "https://www.linkedin.com/in/darsh-karnani/",
  instagramDisplay: "@horizondigital.hq",
  instagramHref: "https://www.instagram.com/horizondigital.hq/",
}
```

## 2. How to Update Services
To modify existing service descriptions or deliverables, edit the `services` array in `src/content/site.ts`:

```typescript
services: [
  {
    id: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    description: "...",
    deliverables: ["Channel Strategy", "SEO", "Analytics"],
    strategicValue: "..."
  },
  // ...
]
```

## 3. How to Update Navigation
To add or remove links from the header and footer:

```typescript
navigation: [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
]
```

## 4. How to Update SEO & Domain
Update `domain` or `description` in `src/content/site.ts` or set the `NEXT_PUBLIC_SITE_URL` environment variable.
