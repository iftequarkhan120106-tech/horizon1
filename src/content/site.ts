export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  strategicValue: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

function getBaseUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://horizondigital.hq");

  if (!url) return "https://horizondigital.hq";
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return `https://${url}`;
}

export const siteConfig = {
  companyName: "Horizon Digital",
  tagline: "Ideas That Move Brands Forward.",
  description:
    "Horizon Digital helps brands build stronger digital presence through strategy, creative content, advertising and digital solutions.",
  domain: getBaseUrl(),

  contact: {
    phoneDisplay: "8378964111",
    phoneFormatted: "+91 8378964111",
    phoneHref: "tel:+918378964111",
    email: "darshgkarnani@gmail.com",
    emailHref: "mailto:darshgkarnani@gmail.com",
    whatsappDisplay: "Chat on WhatsApp",
    whatsappHref:
      "https://wa.me/918378964111?text=Hello%20Horizon%20Digital%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    linkedinDisplay: "LinkedIn",
    linkedinHref: "https://www.linkedin.com/in/darsh-karnani/",
    instagramDisplay: "@horizondigital.hq",
    instagramHref: "https://www.instagram.com/horizondigital.hq/",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],

  services: [
    {
      id: "digital-marketing",
      number: "01",
      title: "Digital Marketing",
      description:
        "Data-informed digital marketing campaigns designed to expand brand reach, drive qualified audience acquisition, and maximize conversion efficiency across omni-channel touchpoints.",
      deliverables: [
        "Comprehensive Channel Strategy",
        "Performance Marketing & Funnel Optimization",
        "SEO & Organic Search Visibility",
        "Analytics & Measurement Architecture",
      ],
      strategicValue:
        "Transforms fragmented marketing initiatives into a synchronized, revenue-aligned digital engine.",
    },
    {
      id: "social-media-marketing",
      number: "02",
      title: "Social Media Marketing",
      description:
        "Strategic channel management and narrative creation that turns passive social feeds into active brand communities and meaningful commercial dialogues.",
      deliverables: [
        "Social Platform Architecture",
        "Editorial Content Calendars",
        "Community & Audience Engagement",
        "Paid Social Campaign Management",
      ],
      strategicValue:
        "Establishes a consistent, authoritative brand voice where your target market actively spends time.",
    },
    {
      id: "advertising",
      number: "03",
      title: "Advertising",
      description:
        "High-impact creative advertising campaigns across digital platforms that capture intent, articulate value, and inspire definitive audience action.",
      deliverables: [
        "Creative Campaign Development",
        "Targeting & Placement Strategy",
        "Ad Creative Production & Copywriting",
        "A/B Testing & Creative Iteration",
      ],
      strategicValue:
        "Cuts through digital noise with compelling messaging that drives measurable interest and growth.",
    },
    {
      id: "branding",
      number: "04",
      title: "Branding",
      description:
        "Cohesive identity systems, strategic positioning, and visual guidelines that define brand distinctiveness and foster long-term market trust.",
      deliverables: [
        "Brand Strategy & Positioning",
        "Visual Identity Systems",
        "Typography & Color Guidelines",
        "Brand Voice & Messaging Framework",
      ],
      strategicValue:
        "Elevates visual perception and creates lasting clarity across every customer interaction.",
    },
    {
      id: "content-creation",
      number: "05",
      title: "Content Creation",
      description:
        "Editorial-grade visual, written, and multimedia content crafted to communicate brand narrative, engage target audiences, and build enduring equity.",
      deliverables: [
        "Editorial Copywriting & Storytelling",
        "Visual Asset Design & Art Direction",
        "Short-Form & Long-Form Video Assets",
        "Content Production Workflows",
      ],
      strategicValue:
        "Fueling all brand communications with high-caliber assets that reflect quality and intention.",
    },
    {
      id: "web-digital-solutions",
      number: "06",
      title: "Web & Digital Solutions",
      description:
        "Custom, responsive, and performance-optimized web experiences designed to serve as the definitive digital flagship for modern brands.",
      deliverables: [
        "Flagship Website Architecture",
        "Responsive UX/UI Interface Design",
        "Performance & Accessibility Engineering",
        "Custom API & Systems Integration",
      ],
      strategicValue:
        "Delivers frictionless user journeys that convert interest into direct client action.",
    },
  ] as ServiceItem[],

  whyChooseUs: [
    {
      title: "Creative Strategy",
      description:
        "We blend analytical rigor with creative insight, ensuring every campaign and design decision serves a clear business purpose.",
    },
    {
      title: "Digital-First Thinking",
      description:
        "Built for modern digital ecosystems, our solutions adapt dynamically across channels, platforms, and user touchpoints.",
    },
    {
      title: "Purpose-Driven Content",
      description:
        "We avoid superficial noise, focusing instead on meaningful narratives and editorial quality that resonate with modern audiences.",
    },
    {
      title: "Client-Focused Execution",
      description:
        "Direct collaboration, transparent communication, and meticulous craftsmanship from initial discovery to final delivery.",
    },
  ] as WhyChooseUsItem[],

  ourApproach: [
    {
      number: "01",
      title: "Discover",
      description:
        "We analyze your brand context, business goals, target audience, and market landscape to identify strategic opportunities.",
    },
    {
      number: "02",
      title: "Strategize",
      description:
        "We develop a tailored roadmap defining narrative positioning, channel strategy, creative direction, and success metrics.",
    },
    {
      number: "03",
      title: "Create",
      description:
        "Our team crafts high-caliber creative assets, digital interfaces, and campaign copy aligned with editorial standards.",
    },
    {
      number: "04",
      title: "Launch",
      description:
        "We execute multi-channel rollouts with precision engineering, structured tracking, and real-time operational monitoring.",
    },
    {
      number: "05",
      title: "Grow",
      description:
        "Post-launch evaluation, iterative refine ment, and ongoing strategic support to sustain long-term digital momentum.",
    },
  ] as ApproachStep[],

  values: [
    {
      title: "Craftsmanship",
      description:
        "We believe quality is non-negotiable. Every layout, copy line, and interaction is refined with meticulous care.",
    },
    {
      title: "Clarity",
      description:
        "Transparent strategy and honest communication. We eliminate fluff to focus on what genuinely drives progress.",
    },
    {
      title: "Adaptability",
      description:
        "Digital landscapes evolve continuously. We craft agile systems that keep brands relevant and responsive.",
    },
    {
      title: "Partnership",
      description:
        "We work as an extension of your leadership team, invested directly in long-term collaborative growth.",
    },
  ],

  developer: {
    name: "Iftequar Ahmed Khan",
    creditText: "Designed & Developed by Iftequar Ahmed Khan",
    email: process.env.NEXT_PUBLIC_DEVELOPER_EMAIL || "iftequar.khan.dev@gmail.com",
    get emailHref() {
      return `mailto:${this.email}`;
    },
  },
};
