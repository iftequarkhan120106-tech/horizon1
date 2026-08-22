import Link from "next/link";
import { siteConfig } from "@/content/site";
import { ArrowUpRight, Compass, Eye } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Horizon Digital — a strategy-led creative digital agency focused on branding, content creation, advertising, and modern web solutions.",
};

export default function AboutPage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. EDITORIAL HEADER */}
      <section className="pt-16 sm:pt-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-3xl space-y-6">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
            About Horizon Digital
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#121312]">
            Strategic Vision & Creative Discipline.
          </h1>
          <p className="text-lg text-[#615E59] leading-relaxed">
            Horizon Digital was built to address a fundamental challenge in modern marketing:
            the gap between creative ambition and strategic execution. We partner with brands to build clear, consistent, and memorable digital experiences.
          </p>
        </div>
      </section>

      {/* 2. MISSION & VISION */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 sm:p-10 space-y-4">
            <div className="w-10 h-10 rounded bg-[#E4ECE8] text-[#0E3B2E] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#121312]">Our Mission</h2>
            <p className="text-sm text-[#615E59] leading-relaxed">
              To empower ambitious brands through clear strategy, editorial creative content, and robust digital solutions that foster meaningful audience engagement and long-term equity.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 sm:p-10 space-y-4">
            <div className="w-10 h-10 rounded bg-[#E4ECE8] text-[#0E3B2E] flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#121312]">Our Vision</h2>
            <p className="text-sm text-[#615E59] leading-relaxed">
              To be the definitive creative partner for brands seeking digital distinction — recognized for strategic clarity, aesthetic excellence, and transparent collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="bg-[#EFECE6] border-y border-[#E5E0D8] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
              Operating Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121312]">
              Our Core Values
            </h2>
            <p className="text-sm text-[#615E59]">
              The foundational beliefs that guide our daily creative choices and client interactions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.values.map((val) => (
              <div
                key={val.title}
                className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-2 h-2 rounded-full bg-[#0E3B2E]" />
                  <h3 className="font-serif text-xl font-semibold text-[#121312]">
                    {val.title}
                  </h3>
                  <p className="text-xs text-[#615E59] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
            Process
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121312]">
            How We Execute
          </h2>
          <p className="text-sm text-[#615E59]">
            A transparent 5-stage framework designed for creative quality and delivery predictability.
          </p>
        </div>

        <div className="space-y-6">
          {siteConfig.ourApproach.map((step) => (
            <div
              key={step.number}
              className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#0E3B2E]/40 transition-colors"
            >
              <div className="flex items-start gap-6">
                <span className="font-serif text-3xl font-bold text-[#0E3B2E] shrink-0">
                  {step.number}
                </span>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-semibold text-[#121312]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#615E59] max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E] shrink-0">
                Phase {step.number}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CTA */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-10 sm:p-14 text-center space-y-6">
          <h2 className="font-serif text-3xl font-bold text-[#121312]">
            Partner with Horizon Digital
          </h2>
          <p className="text-sm text-[#615E59] max-w-xl mx-auto">
            Discuss your brand objectives, campaign scope, or web projects with our strategy team.
          </p>
          <div className="pt-2 inline-block">
            <Link
              href="/contact"
              className="btn-editorial-primary text-xs uppercase tracking-widest font-bold py-4 px-8"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
