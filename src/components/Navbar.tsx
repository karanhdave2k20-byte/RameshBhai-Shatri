"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";
import { LOCALE_LABELS, UI_COPY } from "@/data/translations";
import { BrandLogoMark } from "@/components/CelestialArt";
import type { Locale } from "@/types";

const LOCALES: Locale[] = ["en", "gu", "hi"];

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t(UI_COPY.nav.home) },
    { href: "/about", label: t(UI_COPY.nav.about) },
    { href: "/services", label: t(UI_COPY.nav.services) },
    { href: "/horoscope", label: t(UI_COPY.nav.horoscope) },
    { href: "/blog", label: t(UI_COPY.nav.blog) },
    { href: "/faq", label: t(UI_COPY.nav.faq) },
    { href: "/contact", label: t(UI_COPY.nav.contact) },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#06070B]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-2.5 py-3 min-[360px]:gap-2 min-[360px]:px-3 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="group flex min-w-0 shrink-0 items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#D4AF37] min-[360px]:gap-2.5 sm:gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogoMark className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105 min-[360px]:h-9 min-[360px]:w-9 sm:h-10 sm:w-10" />
          <div className="min-w-0">
            <span className="font-display block whitespace-nowrap text-[13px] font-semibold tracking-wide text-[#F5EFE2] min-[360px]:text-[15px] sm:text-xl">
              {t(SITE_CONFIG.brandName)}
            </span>
            <span className="hidden whitespace-nowrap text-[10px] uppercase tracking-[0.14em] text-[#D4AF37]/90 md:block">
              {t(UI_COPY.brand.tagline)}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "bg-[#D4AF37]/12 text-[#F2D57E]"
                    : "text-[#DFD6C3] hover:bg-white/[0.04] hover:text-[#F2D57E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + Book CTA */}
        <div className="flex shrink-0 items-center gap-1.5 min-[360px]:gap-2 sm:gap-2.5">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-[#D4AF37]/30 bg-[#0D111C] p-0.5"
            role="group"
            aria-label={t(UI_COPY.nav.languageLabel)}
          >
            <Globe className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#D4AF37] xl:block" aria-hidden="true" />
            {LOCALES.map((loc) => {
              const selected = locale === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setLocale(loc)}
                  aria-pressed={selected}
                  className={`cursor-pointer rounded-md px-1 py-1 text-[10px] font-medium transition-all min-[360px]:px-1.5 min-[360px]:text-[11px] sm:px-2 sm:text-xs ${
                    selected
                      ? "bg-[#D4AF37] text-[#06070B] shadow-sm"
                      : "text-[#CFC5B1] hover:text-[#F5EFE2]"
                  }`}
                >
                  <span className="sm:hidden">{LOCALE_LABELS[loc].short}</span>
                  <span className="hidden sm:inline">{LOCALE_LABELS[loc].nativeName}</span>
                </button>
              );
            })}
          </div>

          <Link
            href="/book"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#E4C25E] via-[#D4AF37] to-[#B68D24] px-3.5 py-2 text-sm font-semibold text-[#06070B] shadow-[0_4px_20px_rgba(212,175,55,0.25)] transition-all hover:brightness-105 xl:inline-flex"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.nav.bookNow)}</span>
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t(UI_COPY.nav.menuClose) : t(UI_COPY.nav.menuOpen)}
            className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#0D111C] p-1.5 text-[#F2D57E] min-[360px]:p-2 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D4AF37]/20 bg-[#090C14] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border border-[#D4AF37]/30 bg-[#D4AF37]/12 text-[#F2D57E]"
                      : "text-[#E5DAC3] hover:bg-white/[0.04] hover:text-[#F2D57E]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E4C25E] to-[#B68D24] px-4 py-3 text-sm font-semibold text-[#06070B]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.nav.bookNow)}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
