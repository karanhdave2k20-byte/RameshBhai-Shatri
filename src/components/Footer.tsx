"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_CONFIG } from "@/config/site";
import { UI_COPY } from "@/data/translations";
import { CONFIRMED_SERVICES } from "@/data/services";
import { BrandLogoMark } from "@/components/CelestialArt";

export function Footer() {
  const { t } = useLanguage();
  const featuredServices = CONFIRMED_SERVICES.slice(0, 6);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#05060A] text-[#CFC5B1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandLogoMark className="h-10 w-10 shrink-0" />
              <div>
                <div className="font-display text-xl font-semibold text-[#F5EFE2]">
                  {t(SITE_CONFIG.brandName)}
                </div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#D4AF37]">
                  {t(UI_COPY.brand.tagline)}
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#B8AE9A]">
              {t(UI_COPY.footer.aboutText)}
            </p>
            <p className="mt-4 text-xs tracking-wide text-[#D4AF37]/85">
              {t(UI_COPY.brand.subTagline)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F2D57E]">
              {t(UI_COPY.footer.quickLinks)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.home)}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.about)}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.services)}
                </Link>
              </li>
              <li>
                <Link href="/horoscope" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.horoscope)}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.blog)}
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.bookNow)}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.contact)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Services */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F2D57E]">
              {t(UI_COPY.footer.popularServices)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredServices.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="hover:text-[#F2D57E] transition-colors"
                  >
                    {t(srv.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Ethics */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F2D57E]">
              {t(UI_COPY.footer.legalLinks)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/faq" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.nav.faq)}
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.footer.privacy)}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.footer.terms)}
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#F2D57E] transition-colors">
                  {t(UI_COPY.footer.disclaimer)}
                </Link>
              </li>
            </ul>
            <p className="mt-5 rounded-lg border border-[#D4AF37]/20 bg-[#0C101B] p-3 text-xs leading-relaxed text-[#A69C88]">
              {t(UI_COPY.footer.ethicalNote)}
            </p>
          </div>
        </div>

        <div className="gold-divider my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#8E8574] sm:flex-row">
          <p>
            © {currentYear} {t(UI_COPY.footer.copyright)}
          </p>
          <p>English · ગુજરાતી · हिन्दी</p>
        </div>
      </div>
    </footer>
  );
}
