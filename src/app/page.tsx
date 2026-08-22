import Link from "next/link";
import { siteConfig } from "@/content/site";
import { ArrowUpRight, CheckCircle, Sparkles, Compass, Target, Layers } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. HERO SECTION */}
      <section className="pt-16 sm:pt-24 lg:pt-32 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#E4ECE8] border border-[#0E3B2E]/20 text-[#0E3B2E] text-xs font-semibold uppercase tracking-widest rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Creative Digital & Strategy Agency
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#121312] leading-[1.08]">
            Ideas That Move Brands Forward.
          </h1>

          <p className="text-lg sm:text-xl text-[#615E59] font-normal leading-relaxed max-w-2xl">
            {siteConfig.description}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href="/services"
              className="btn-editorial-primary group text-xs uppercase tracking-wider font-semibold py-4 px-8 text-center"
            >
              Explore Services
              <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link
              href="/contact"
              className="btn-editorial-secondary text-xs uppercase tracking-wider font-semibold py-4 px-8 text-center"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Subtle Editorial Metrics/Highlights */}
        <div className="mt-20 pt-10 border-t border-[#E5E0D8] grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#615E59] font-semibold block mb-1">
              Core Discipline
            </span>
            <span className="font-serif text-lg text-[#121312]">Brand Strategy</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#615E59] font-semibold block mb-1">
              Creative Execution
            </span>
            <span className="font-serif text-lg text-[#121312]">Content & Identity</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#615E59] font-semibold block mb-1">
              Growth Engine
            </span>
            <span className="font-serif text-lg text-[#121312]">Digital Advertising</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-widest text-[#615E59] font-semibold block mb-1">
              Flagship Web
            </span>
            <span className="font-serif text-lg text-[#121312]">Digital Engineering</span>
          </div>
        </div>
      </section>

      {/* 2. SERVICES PREVIEW SECTION */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
              Capabilities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121312] mt-2">
              Our Core Services
            </h2>
          </div>
          <Link
            href="/services"
            className="text-xs uppercase tracking-wider font-semibold text-[#121312] hover:text-[#0E3B2E] transition-colors flex items-center gap-1.5 group"
          >
            View All Services
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.services.map((service) => (
            <div
              key={service.id}
              className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 transition-all duration-300 hover:border-[#0E3B2E]/40 hover:bg-[#FCFAF6] hover:-translate-y-1 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold text-[#0E3B2E]">
                    {service.number}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#0E3B2E]/20 group-hover:bg-[#0E3B2E] transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#121312] group-hover:text-[#0E3B2E] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#615E59] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#E5E0D8]/60 flex items-center justify-between text-xs text-[#121312] font-medium">
                <span>Learn Details</span>
                <span className="text-[#0E3B2E] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT INTRODUCTION */}
      <section className="bg-[#EFECE6] border-y border-[#E5E0D8] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
              About Horizon Digital
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121312] leading-tight">
              Crafting Brand Stories with Strategic Vision & Editorial Precision.
            </h2>
            <p className="text-sm text-[#615E59] leading-relaxed">
              We operate at the intersection of creative storytelling and performance marketing.
              By establishing strategic clarity before visual execution, we turn complex market challenges into clear competitive advantages.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="btn-editorial-secondary text-xs uppercase tracking-wider font-semibold py-3.5 px-6"
              >
                Read Our Story
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 space-y-3">
              <Compass className="w-6 h-6 text-[#0E3B2E]" />
              <h3 className="font-serif text-lg font-semibold text-[#121312]">
                Strategic Clarity
              </h3>
              <p className="text-xs text-[#615E59] leading-relaxed">
                Every asset and campaign is grounded in deep market understanding and clear business objectives.
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 space-y-3">
              <Target className="w-6 h-6 text-[#0E3B2E]" />
              <h3 className="font-serif text-lg font-semibold text-[#121312]">
                Targeted Impact
              </h3>
              <p className="text-xs text-[#615E59] leading-relaxed">
                We craft communications that reach and engage the right audience with calculated precision.
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 space-y-3">
              <Layers className="w-6 h-6 text-[#0E3B2E]" />
              <h3 className="font-serif text-lg font-semibold text-[#121312]">
                Editorial Quality
              </h3>
              <p className="text-xs text-[#615E59] leading-relaxed">
                High aesthetic standards, refined typography, and thoughtful messaging in every brand touchpoint.
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 space-y-3">
              <Sparkles className="w-6 h-6 text-[#0E3B2E]" />
              <h3 className="font-serif text-lg font-semibold text-[#121312]">
                End-to-End Execution
              </h3>
              <p className="text-xs text-[#615E59] leading-relaxed">
                From brand discovery to web deployment, we manage the entire lifecycle with dedicated care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
            Our Distinction
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121312]">
            Why Choose Horizon Digital
          </h2>
          <p className="text-sm text-[#615E59]">
            Qualitative principles that define our client partnerships and operational culture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteConfig.whyChooseUs.map((item) => (
            <div
              key={item.title}
              className="bg-[#FAF8F5] border border-[#E5E0D8] p-8 flex items-start gap-4"
            >
              <div className="w-8 h-8 rounded bg-[#E4ECE8] text-[#0E3B2E] flex items-center justify-center shrink-0 mt-1">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-semibold text-[#121312]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#615E59] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OUR APPROACH */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#0E3B2E]">
            Methodology
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#121312]">
            Our Structured Approach
          </h2>
          <p className="text-sm text-[#615E59]">
            A five-stage process built to deliver consistency, quality, and measurable outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {siteConfig.ourApproach.map((step) => (
            <div
              key={step.number}
              className="bg-[#FAF8F5] border border-[#E5E0D8] p-6 flex flex-col justify-between space-y-6"
            >
              <span className="font-serif text-3xl font-bold text-[#0E3B2E]">
                {step.number}
              </span>
              <div className="space-y-2">
                <h3 className="font-serif text-lg font-semibold text-[#121312]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#615E59] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FINAL CTA BANNER */}
      <section className="px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-[#0E3B2E] text-[#FAF8F5] p-10 sm:p-16 lg:p-20 text-center space-y-8 rounded-xs shadow-md">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#E4ECE8] font-semibold">
              Start a Conversation
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
              Ready to Elevate Your Digital Presence?
            </h2>
            <p className="text-sm sm:text-base text-[#E4ECE8]/90 font-light leading-relaxed">
              Partner with Horizon Digital to build strategy-led campaigns, distinctive visual identity, and performance digital solutions.
            </p>
          </div>

          <div className="pt-4 inline-block">
            <Link
              href="/contact"
              className="bg-[#FAF8F5] text-[#0E3B2E] hover:bg-[#EFECE6] px-8 py-4 text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2 rounded-xs transition-colors"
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
