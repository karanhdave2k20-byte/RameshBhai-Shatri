"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { ZODIAC_SIGNS } from "@/data/horoscopes";
import { formatHoroscopePeriodDate } from "@/lib/dates";
import type { HoroscopePeriod } from "@/types";
import { SectionHeading } from "@/components/SectionHeading";

const PERIODS: HoroscopePeriod[] = ["daily", "weekly", "monthly"];

export function HoroscopeHubClient() {
  const { locale, t } = useLanguage();
  const [period, setPeriod] = useState<HoroscopePeriod>("daily");
  const [dateLabel, setDateLabel] = useState<string>("");

  useEffect(() => {
    setDateLabel(formatHoroscopePeriodDate(period, locale));
  }, [period, locale]);

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={t(UI_COPY.home.horoscopeEyebrow)}
          title={t(UI_COPY.horoscope.pageTitle)}
          subtitle={t(UI_COPY.horoscope.pageSubtitle)}
        />

        {/* Subtle Vedic Note */}
        <p className="mx-auto mt-5 max-w-2xl text-center text-xs leading-relaxed text-[#A69C88]">
          {t(UI_COPY.horoscope.demoDisclaimer)}
        </p>

        {/* Live Date Badge & Period Tabs */}
        <div className="mt-8 flex flex-col items-center gap-4">
          {dateLabel && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#0D1324]/80 px-4 py-1.5 text-xs font-medium text-[#F2D57E]">
              <CalendarDays className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{dateLabel}</span>
            </div>
          )}

          <div
            className="inline-flex rounded-xl border border-[#D4AF37]/30 bg-[#0C111E] p-1"
            role="tablist"
          >
            {PERIODS.map((p) => {
              const active = period === p;
              return (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPeriod(p)}
                  className={`cursor-pointer rounded-lg px-5 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-[#D4AF37] text-[#06070B]"
                      : "text-[#CFC5B1] hover:text-[#F2D57E]"
                  }`}
                >
                  {t(UI_COPY.horoscope.periods[p])}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12 Zodiac Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ZODIAC_SIGNS.map((sign) => (
            <Link
              key={sign.slug}
              href={`/horoscope/${sign.slug}?period=${period}`}
              className="gold-card group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#080B14] text-2xl text-[#F2D57E]"
                      aria-hidden="true"
                    >
                      {sign.symbol}
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[#F5EFE2] group-hover:text-[#F2D57E]">
                        {t(sign.name)}
                      </h2>
                      <p className="text-xs text-[#A69C88]">
                        {t(sign.vedicName)} · {t(sign.dateRange)}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#CFC5B1]">
                  {t(sign.sampleReadings[period].overview)}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#D4AF37]/15 pt-4 text-xs">
                <span className="text-[#A69C88]">
                  {t(UI_COPY.horoscope.labels.rulingPlanet)}: {t(sign.rulingPlanet)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#F2D57E]">
                  <span>{t(UI_COPY.horoscope.labels.readSign)}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
