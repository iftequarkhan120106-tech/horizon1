"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5E0D8] shadow-xs"
          : "bg-[#FAF8F5] border-b border-[#E5E0D8]/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          href="/"
          onClick={handleNavClick}
          className="group flex items-center gap-2 text-[#121312] focus:outline-none"
          aria-label="Horizon Digital Home"
        >
          <span className="font-serif text-2xl font-bold tracking-tight group-hover:text-[#0E3B2E] transition-colors">
            HORIZON DIGITAL
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#0E3B2E] inline-block mb-1" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
          {siteConfig.navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                  isActive
                    ? "text-[#0E3B2E] font-semibold"
                    : "text-[#615E59] hover:text-[#121312]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#0E3B2E] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/contact"
            className="btn-editorial-primary group text-xs uppercase tracking-wider font-semibold"
          >
            Get in Touch
            <ArrowUpRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#121312] hover:text-[#0E3B2E] focus:outline-none focus:ring-2 focus:ring-[#0E3B2E] rounded"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? "Close main menu" : "Open main menu"}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-0 top-20 z-40 bg-[#FAF8F5] border-t border-[#E5E0D8] px-6 py-8 flex flex-col justify-between overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <nav className="flex flex-col space-y-6" aria-label="Mobile Navigation">
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-2xl font-serif tracking-tight py-2 border-b border-[#E5E0D8]/40 flex items-center justify-between ${
                    isActive
                      ? "text-[#0E3B2E] font-semibold"
                      : "text-[#121312] hover:text-[#0E3B2E]"
                  }`}
                >
                  {item.label}
                  <span className="text-sm font-sans text-[#615E59]">→</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 border-t border-[#E5E0D8] flex flex-col space-y-6">
            <Link
              href="/contact"
              onClick={handleNavClick}
              className="btn-editorial-primary w-full text-center py-4 text-sm uppercase tracking-wider font-semibold"
            >
              Start a Project
            </Link>

            <div className="space-y-2 text-xs text-[#615E59]">
              <p>Direct Inquiries:</p>
              <a
                href={siteConfig.contact.phoneHref}
                className="block text-sm text-[#121312] hover:text-[#0E3B2E] font-medium"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="block text-sm text-[#121312] hover:text-[#0E3B2E] font-medium"
              >
                {siteConfig.contact.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
