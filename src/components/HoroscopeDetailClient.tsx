"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Calendar, CalendarDays } from "lucide-react";
import type { HoroscopePeriod, ZodiacSignData } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { ZODIAC_SIGNS } from "@/data/horoscopes";
import { formatHoroscopePeriodDate } from "@/lib/dates";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";

const PERIODS: HoroscopePeriod[] = ["daily", "weekly", "monthly"];

export function HoroscopeDetailClient({ sign }: { sign: ZodiacSignData }) {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const initialPeriod = searchParams.get("period");
  const [period, setPeriod] = useState<HoroscopePeriod>(
    initialPeriod === "weekly" || initialPeriod === "monthly" ? initialPeriod : "daily"
  );
  const [dateLabel, setDateLabel] = useState<string>("");

  useEffect(() => {
    if (initialPeriod === "daily" || initialPeriod === "weekly" || initialPeriod === "monthly") {
      setPeriod(initialPeriod);
    }
  }, [initialPeriod]);

  useEffect(() => {
    setDateLabel(formatHoroscopePeriodDate(period, locale));
  }, [period, locale]);

  const reading = sign.sampleReadings[period];

  return (
    <div className="celestial-backdrop py-12 sm:py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/horoscope"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.horoscope.labels.allSigns)}</span>
        </Link>

        {/* Sign Header */}
        <div className="gold-card rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#080B14] text-4xl text-[#F2D57E]"
                aria-hidden="true"
              >
                {sign.symbol}
              </span>
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#F5EFE2] sm:text-4xl">
                  {t(sign.name)} ({t(sign.vedicName)})
                </h1>
                <p className="mt-1 text-sm text-[#BFB5A1]">{t(sign.dateRange)}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#0A0E19] px-3 py-1.5 text-[#E5C76B]">
                {t(UI_COPY.horoscope.labels.element)}: {t(sign.element)}
              </span>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#0A0E19] px-3 py-1.5 text-[#E5C76B]">
                {t(UI_COPY.horoscope.labels.rulingPlanet)}: {t(sign.rulingPlanet)}
              </span>
            </div>
          </div>

          {/* Subtle Rashi Note */}
          <p className="mt-5 text-xs leading-relaxed text-[#A69C88]">
            {t(UI_COPY.horoscope.demoDisclaimer)}
          </p>

          {/* Period Switcher & Live Date */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {PERIODS.map((p) => {
                const active = period === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-all ${
                      active
                        ? "border-[#D4AF37] bg-[#D4AF37] text-[#06070B]"
                        : "border-[#D4AF37]/30 bg-[#080B14] text-[#DFD6C3] hover:border-[#D4AF37]/60"
                    }`}
                  >
                    {t(UI_COPY.horoscope.periods[p])}
                  </button>
                );
              })}
            </div>
            {dateLabel && (
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#080B14] px-3.5 py-1.5 text-xs font-medium text-[#F2D57E]">
                <CalendarDays className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>{dateLabel}</span>
              </div>
            )}
          </div>

          {/* Reading Blocks */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#080B14] p-5">
              <h2 className="font-display text-xl font-semibold text-[#F2D57E]">
                {t(UI_COPY.horoscope.labels.overview)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4CBB8]">
                {t(reading.overview)}
              </p>
            </div>

            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#080B14] p-5">
              <h2 className="font-display text-xl font-semibold text-[#F2D57E]">
                {t(UI_COPY.horoscope.labels.loveAndFamily)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4CBB8]">
                {t(reading.loveAndFamily)}
              </p>
            </div>

            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#080B14] p-5">
              <h2 className="font-display text-xl font-semibold text-[#F2D57E]">
                {t(UI_COPY.horoscope.labels.careerAndFinance)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4CBB8]">
                {t(reading.careerAndFinance)}
              </p>
            </div>

            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#080B14] p-5">
              <h2 className="font-display text-xl font-semibold text-[#F2D57E]">
                {t(UI_COPY.horoscope.labels.mindfulness)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D4CBB8]">
                {t(reading.mindfulness)}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3.5 border-t border-[#D4AF37]/15 pt-6 sm:flex-row">
            <Link
              href="/book?service=kundli-analysis"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-6 py-3 text-sm font-semibold text-[#06070B]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.hero.ctaBook)}</span>
            </Link>
            <WhatsAppActionButton />
          </div>
        </div>

        {/* Quick Sign Switcher Strip */}
        <div className="mt-10">
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
            {ZODIAC_SIGNS.map((z) => {
              const current = z.slug === sign.slug;
              return (
                <Link
                  key={z.slug}
                  href={`/horoscope/${z.slug}?period=${period}`}
                  className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    current
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2D57E]"
                      : "border-[#D4AF37]/20 bg-[#0A0E19] text-[#CFC5B1] hover:border-[#D4AF37]/50"
                  }`}
                >
                  <span aria-hidden="true">{z.symbol}</span>
                  <span>{t(z.name)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
