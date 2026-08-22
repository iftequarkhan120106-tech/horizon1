"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { ArrowUpRight, Phone, Mail, MessageSquare } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#EFECE6] border-t border-[#E5E0D8] pt-16 pb-12 text-[#121312]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-12 border-b border-[#E5E0D8]">
          {/* Brand & Agency Brief */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block focus:outline-none">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#121312]">
                HORIZON DIGITAL
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E3B2E] inline-block ml-1" />
            </Link>
            <p className="text-sm text-[#615E59] leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="btn-editorial-primary text-xs uppercase tracking-wider font-semibold"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#615E59]">
              Navigation
            </h3>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#121312] hover:text-[#0E3B2E] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-[#615E59]">
              Direct Inquiry
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="group flex items-center gap-3 text-[#121312] hover:text-[#0E3B2E] transition-colors"
                >
                  <span className="w-8 h-8 rounded bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#0E3B2E] group-hover:bg-[#0E3B2E] group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="font-medium">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="group flex items-center gap-3 text-[#121312] hover:text-[#0E3B2E] transition-colors"
                >
                  <span className="w-8 h-8 rounded bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#0E3B2E] group-hover:bg-[#0E3B2E] group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="font-medium">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[#121312] hover:text-[#0E3B2E] transition-colors"
                >
                  <span className="w-8 h-8 rounded bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#0E3B2E] group-hover:bg-[#0E3B2E] group-hover:text-white transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </span>
                  <span className="font-medium">{siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
            </ul>

            {/* Social Media Links */}
            <div className="pt-4 space-y-3">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#615E59]">
                Connect
              </h4>
              <div className="flex items-center space-x-3">
                {/* LinkedIn SVG */}
                <a
                  href={siteConfig.contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Horizon Digital LinkedIn Profile"
                  className="w-9 h-9 rounded bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#121312] hover:text-[#0E3B2E] hover:border-[#0E3B2E] transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                {/* Instagram SVG */}
                <a
                  href={siteConfig.contact.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Horizon Digital Instagram Profile"
                  className="w-9 h-9 rounded bg-[#FAF8F5] border border-[#E5E0D8] flex items-center justify-center text-[#121312] hover:text-[#0E3B2E] hover:border-[#0E3B2E] transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2 stroke-round stroke-linejoin" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Bar & Developer Credit */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#615E59] gap-4 border-t border-[#E5E0D8]/40 mt-8">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Horizon Digital. All rights reserved.</p>
            <span className="hidden sm:inline text-[#8C877E]">•</span>
            <p className="tracking-wide">Digital Marketing • Advertising • Creative Strategy</p>
          </div>

          {/* Centralized Developer Credit */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-right text-[11px] text-[#8C877E]">
            <span>{siteConfig.developer.creditText}</span>
            <span className="hidden sm:inline text-[#8C877E]">•</span>
            <span>
              Email:{" "}
              <a
                href={siteConfig.developer.emailHref}
                className="text-[#0E3B2E] hover:underline font-medium"
              >
                {siteConfig.developer.email}
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
