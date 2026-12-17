"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  Compass,
  BookOpen,
  Star,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { CONFIRMED_SERVICES } from "@/data/services";
import { ZODIAC_SIGNS } from "@/data/horoscopes";
import { FAQ_ITEMS } from "@/data/faq";
import { VERIFIED_TESTIMONIALS } from "@/config/testimonials";
import { HeroCelestialMandala, HeroCosmicWaves } from "@/components/CelestialArt";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";

export function HomePageClient() {
  const { locale, t } = useLanguage();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const featuredServices = CONFIRMED_SERVICES.filter((s) => s.featured).slice(0, 6);
  const previewFaq = FAQ_ITEMS.slice(0, 4);

  return (
    <div className="celestial-backdrop">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/25 bg-[#06070B]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,30,66,0.55),transparent_60%)]"
          aria-hidden="true"
        />
        <HeroCosmicWaves />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F2D57E]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_COPY.hero.badge)}</span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-[#F5EFE2] sm:text-5xl lg:text-6xl">
              <span className="text-gold-gradient">{t(UI_COPY.hero.heading)}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D4CBB8] sm:text-lg">
              {t(UI_COPY.hero.supporting)}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] via-[#D4AF37] to-[#B08720] px-6 py-3.5 text-sm font-semibold text-[#06070B] shadow-[0_8px_28px_rgba(212,175,55,0.28)] transition-all hover:brightness-105"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.hero.ctaBook)}</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#0D1324]/70 px-6 py-3.5 text-sm font-medium text-[#F5EFE2] transition-all hover:border-[#D4AF37] hover:bg-[#121B33]"
              >
                <span>{t(UI_COPY.hero.ctaServices)}</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              </Link>

              <WhatsAppActionButton variant="subtle" />
            </div>

            {/* Subtle Trust Pillars */}
            <ul className="mt-10 grid grid-cols-1 gap-3 border-t border-[#D4AF37]/15 pt-7 sm:grid-cols-3">
              {UI_COPY.hero.pillars[locale].map((pillar, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#BEB49F]">
                  <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3D Celestial Armillary Sphere Artwork */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="relative flex w-full max-w-[460px] items-center justify-center">
              <HeroCelestialMandala className="h-auto w-full drop-shadow-[0_0_55px_rgba(212,175,55,0.16)]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT INTRODUCTION */}
      <section className="border-b border-[#D4AF37]/15 bg-[#090D18] py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="gold-card relative overflow-hidden rounded-2xl p-8 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#06070B] shadow-[0_0_30px_rgba(212,175,55,0.14)]">
                <Compass className="h-10 w-10 text-[#D4AF37]" aria-hidden="true" />
              </div>
              <p className="font-display mt-5 text-2xl font-semibold text-[#F5EFE2]">
                {locale === "gu" ? "રમેશભાઈ શાસ્ત્રી" : locale === "hi" ? "रमेशभाई शास्त्री" : "Rameshbhai Shastri"}
              </p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                {t(UI_COPY.brand.tagline)}
              </p>
              <div className="gold-divider my-6" />
              <p className="text-sm leading-relaxed text-[#BEB49F]">
                {t(UI_COPY.brand.subTagline)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow={t(UI_COPY.home.aboutEyebrow)}
              title={t(UI_COPY.home.aboutTitle)}
            />
            <p className="mt-5 text-base leading-relaxed text-[#D4CBB8]">
              {t(UI_COPY.home.aboutBody1)}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#BFB5A1]">
              {t(UI_COPY.home.aboutBody2)}
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2D57E] hover:underline"
              >
                <span>{t(UI_COPY.home.learnMoreAbout)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED ASTROLOGY SERVICES */}
      <section className="border-b border-[#D4AF37]/15 bg-[#06070B] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.servicesEyebrow)}
            title={t(UI_COPY.home.servicesTitle)}
            subtitle={t(UI_COPY.home.servicesSubtitle)}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#0D1324]/70 px-6 py-3 text-sm font-semibold text-[#F2D57E] transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              <span>{t(UI_COPY.home.viewAllServices)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE RAMESHBHAI SHASTRI */}
      <section className="border-b border-[#D4AF37]/15 bg-[#0B1120] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.whyEyebrow)}
            title={t(UI_COPY.home.whyTitle)}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {UI_COPY.home.whyItems.map((item, idx) => (
              <div key={idx} className="gold-card rounded-2xl p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#070A12] text-[#D4AF37]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F5EFE2]">
                  {t(item.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#BFB5A1]">
                  {t(item.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONSULTATION PROCESS */}
      <section className="border-b border-[#D4AF37]/15 bg-[#06070B] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.processEyebrow)}
            title={t(UI_COPY.home.processTitle)}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {UI_COPY.home.processSteps.map((step) => (
              <div key={step.step} className="gold-card relative rounded-2xl p-7">
                <span className="font-display text-4xl font-semibold text-[#D4AF37]/45">
                  {step.step}
                </span>
                <h3 className="font-display mt-3 text-2xl font-semibold text-[#F5EFE2]">
                  {t(step.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C2B8A3]">
                  {t(step.desc)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ASTROLOGY KNOWLEDGE SECTION */}
      <section className="border-b border-[#D4AF37]/15 bg-[#0A0E19] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.knowledgeEyebrow)}
            title={t(UI_COPY.home.knowledgeTitle)}
            subtitle={t(UI_COPY.home.knowledgeSubtitle)}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {UI_COPY.home.knowledgePillars.map((pillar, idx) => (
              <div key={idx} className="gold-card rounded-2xl p-6">
                <BookOpen className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                <h3 className="font-display mt-4 text-xl font-semibold text-[#F2D57E]">
                  {t(pillar.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C2B8A3]">
                  {t(pillar.desc)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2D57E] hover:underline"
            >
              <span>{t(UI_COPY.home.exploreArticles)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. HOROSCOPE PREVIEW */}
      <section className="border-b border-[#D4AF37]/15 bg-[#06070B] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.horoscopeEyebrow)}
            title={t(UI_COPY.home.horoscopeTitle)}
          />

          <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-[#A69C88]">
            {t(UI_COPY.horoscope.demoDisclaimer)}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {ZODIAC_SIGNS.map((sign) => (
              <Link
                key={sign.slug}
                href={`/horoscope/${sign.slug}`}
                className="gold-card group flex flex-col items-center rounded-xl p-4 text-center"
              >
                <span className="text-2xl text-[#D4AF37] transition-transform group-hover:scale-110" aria-hidden="true">
                  {sign.symbol}
                </span>
                <span className="font-display mt-2 text-lg font-semibold text-[#F5EFE2] group-hover:text-[#F2D57E]">
                  {t(sign.name)}
                </span>
                <span className="mt-0.5 text-[11px] text-[#A69C88]">{t(sign.dateRange)}</span>
              </Link>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              href="/horoscope"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-5 py-2.5 text-sm font-medium text-[#F2D57E] hover:bg-[#D4AF37]/10"
            >
              <span>{t(UI_COPY.home.viewAllHoroscopes)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. GENUINE CUSTOMER TESTIMONIALS (HONEST / NON-FABRICATED) */}
      <section className="border-b border-[#D4AF37]/15 bg-[#0A0E19] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.testimonialsEyebrow)}
            title={t(UI_COPY.home.testimonialsTitle)}
          />

          {VERIFIED_TESTIMONIALS.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {VERIFIED_TESTIMONIALS.filter((item) => item.verifiedByBusiness).map((item) => (
                <blockquote key={item.id} className="gold-card rounded-2xl p-6">
                  <p className="text-sm leading-relaxed text-[#E5DAC3]">
                    &ldquo;{t(item.quote)}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs font-semibold text-[#F2D57E]">
                    — {item.clientName}
                    {item.location ? `, ${item.location}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="gold-card mx-auto mt-10 max-w-3xl rounded-2xl p-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#06070B] text-[#D4AF37]">
                <Star className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F5EFE2]">
                {t(UI_COPY.home.testimonialsEmptyTitle)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#BFB5A1] sm:text-base">
                {t(UI_COPY.home.testimonialsEmptyBody)}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 9. FAQ PREVIEW */}
      <section className="border-b border-[#D4AF37]/15 bg-[#06070B] py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.faqEyebrow)}
            title={t(UI_COPY.home.faqTitle)}
          />

          <div className="mt-10 space-y-3.5">
            {previewFaq.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="gold-card overflow-hidden rounded-xl">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-[#F5EFE2]">
                      {t(item.question)}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D4AF37] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#D4AF37]/15 px-5 py-4 text-sm leading-relaxed text-[#C7BDA9]">
                      {t(item.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2D57E] hover:underline"
            >
              <span>{t(UI_COPY.home.viewAllFaq)}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FINAL APPOINTMENT CTA */}
      <section className="bg-gradient-to-b from-[#0C1324] to-[#06070B] py-16 sm:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#F5EFE2] sm:text-4xl">
            <span className="text-gold-gradient">{t(UI_COPY.home.finalCtaTitle)}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#C7BDA9]">
            {t(UI_COPY.home.finalCtaSubtitle)}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] via-[#D4AF37] to-[#B08720] px-7 py-3.5 text-sm font-semibold text-[#06070B] shadow-[0_8px_28px_rgba(212,175,55,0.28)] transition-all hover:brightness-105 sm:w-auto"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.hero.ctaBook)}</span>
            </Link>
            <WhatsAppActionButton className="w-full sm:w-auto" />
          </div>
        </div>
      </section>
    </div>
  );
}
