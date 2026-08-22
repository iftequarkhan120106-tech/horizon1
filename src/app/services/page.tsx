import Link from "next/link";
import { siteConfig } from "@/content/site";
import { ArrowUpRight, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Capabilities",
  description:
    "Explore Horizon Digital's core services: Digital Marketing, Social Media Marketing, Advertising, Branding, Content Creation, and Web & Digital Solutions.",
};

export default function ServicesPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. EDITORIAL HEADER */}
      <section className="pt-16 sm:pt-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
            Our Capabilities
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#121312]">
            End-to-End Digital Solutions for Modern Brands.
          </h1>
          <p className="text-lg text-[#615E59] leading-relaxed">
            We offer specialized digital disciplines tailored to establish market presence, engage intent-driven audiences, and deliver reliable brand growth.
          </p>
        </div>
      </section>

      {/* 2. DETAILED SERVICES LIST */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-12">
        {siteConfig.services.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 sm:p-12 hover:border-[#0E3B2E]/50 transition-all duration-300 space-y-8 scroll-mt-28"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E0D8] pb-6">
              <div className="flex items-center gap-4">
                <span className="font-serif text-3xl font-bold text-[#0E3B2E]">
                  {service.number}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#121312]">
                  {service.title}
                </h2>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="btn-editorial-secondary text-xs uppercase tracking-wider font-semibold py-2.5 px-5 self-start sm:self-auto"
              >
                Inquire for {service.title}
              </Link>
            </div>

            <p className="text-base text-[#615E59] leading-relaxed max-w-3xl">
              {service.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {/* Deliverables */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest font-semibold text-[#121312]">
                  Key Deliverables & Scope
                </h3>
                <ul className="space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#615E59]">
                      <CheckCircle className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Strategic Value */}
              <div className="bg-[#FCFAF6] border border-[#E5E0D8]/80 p-6 space-y-3 self-start">
                <h3 className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
                  Strategic Impact
                </h3>
                <p className="text-sm text-[#121312] font-medium leading-relaxed">
                  {service.strategicValue}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 3. CTA */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-[#0E3B2E] text-[#FAF8F5] p-10 sm:p-16 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Need a Custom Digital Package?
          </h2>
          <p className="text-sm text-[#E4ECE8] max-w-xl mx-auto leading-relaxed">
            We combine branding, advertising, content, and web engineering into tailored strategic retainers for ongoing brand growth.
          </p>
          <div className="pt-2 inline-block">
            <Link
              href="/contact"
              className="bg-[#FAF8F5] text-[#0E3B2E] hover:bg-[#EFECE6] px-8 py-4 text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
