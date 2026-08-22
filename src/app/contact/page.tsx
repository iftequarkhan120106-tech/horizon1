import { siteConfig } from "@/content/site";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, MessageSquare, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Horizon Digital for strategic marketing, advertising, branding, content creation, and web solutions.",
};

export default function ContactPage() {
  return (
    <div className="space-y-20 pb-24">
      {/* 1. EDITORIAL HEADER */}
      <section className="pt-16 sm:pt-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
            Contact Horizon Digital
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#121312]">
            Get in Touch.
          </h1>
          <p className="text-lg text-[#615E59] leading-relaxed">
            Whether you are launching a new brand, expanding campaign reach, or seeking digital engineering, we are ready to discuss your objectives.
          </p>
        </div>
      </section>

      {/* 2. CONTACT DETAILS & FORM CONTAINER */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Direct Communication Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-bold text-[#121312]">
                Direct Communication
              </h2>
              <p className="text-sm text-[#615E59] leading-relaxed">
                Connect directly with our team through any of the verified channels below.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone Channel */}
              <a
                href={siteConfig.contact.phoneHref}
                className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 flex items-start gap-4 hover:border-[#0E3B2E]/60 hover:bg-[#FCFAF6] transition-all group block"
              >
                <div className="w-10 h-10 rounded bg-[#E4ECE8] text-[#0E3B2E] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-grow space-y-1">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59]">
                    Direct Phone / Call
                  </span>
                  <p className="text-base font-semibold text-[#121312] group-hover:text-[#0E3B2E] transition-colors">
                    {siteConfig.contact.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#615E59]">Click to initiate phone call</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#615E59] group-hover:text-[#0E3B2E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Email Channel */}
              <a
                href={siteConfig.contact.emailHref}
                className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 flex items-start gap-4 hover:border-[#0E3B2E]/60 hover:bg-[#FCFAF6] transition-all group block"
              >
                <div className="w-10 h-10 rounded bg-[#E4ECE8] text-[#0E3B2E] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-grow space-y-1">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59]">
                    Official Email
                  </span>
                  <p className="text-base font-semibold text-[#121312] group-hover:text-[#0E3B2E] transition-colors break-all">
                    {siteConfig.contact.email}
                  </p>
                  <p className="text-xs text-[#615E59]">Click to compose email</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#615E59] group-hover:text-[#0E3B2E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              {/* WhatsApp Channel */}
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 flex items-start gap-4 hover:border-[#0E3B2E]/60 hover:bg-[#FCFAF6] transition-all group block"
              >
                <div className="w-10 h-10 rounded bg-[#E4ECE8] text-[#0E3B2E] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-grow space-y-1">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#615E59]">
                    Instant Messaging
                  </span>
                  <p className="text-base font-semibold text-[#121312] group-hover:text-[#0E3B2E] transition-colors">
                    {siteConfig.contact.whatsappDisplay}
                  </p>
                  <p className="text-xs text-[#615E59]">Direct WhatsApp conversation</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#615E59] group-hover:text-[#0E3B2E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            {/* Social Accounts */}
            <div className="pt-4 space-y-4">
              <h3 className="text-xs uppercase tracking-widest font-semibold text-[#615E59]">
                Verified Social Channels
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={siteConfig.contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FAF8F5] border border-[#E5E0D8] p-4 flex items-center gap-3 hover:border-[#0E3B2E]/60 hover:text-[#0E3B2E] transition-all text-xs font-semibold text-[#121312]"
                >
                  <svg className="w-4 h-4 fill-current text-[#0E3B2E]" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-auto" />
                </a>

                <a
                  href={siteConfig.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FAF8F5] border border-[#E5E0D8] p-4 flex items-center gap-3 hover:border-[#0E3B2E]/60 hover:text-[#0E3B2E] transition-all text-xs font-semibold text-[#121312]"
                >
                  <svg className="w-4 h-4 fill-none stroke-[#0E3B2E] stroke-2 stroke-round stroke-linejoin" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-auto" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Form Component */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
