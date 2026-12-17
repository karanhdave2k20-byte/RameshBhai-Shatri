"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONFIRMED_SERVICES } from "@/data/services";
import { UI_COPY } from "@/data/translations";
import type { ServiceCategory } from "@/types";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";

const CATEGORIES: Array<{ key: "all" | ServiceCategory }> = [
  { key: "all" },
  { key: "kundli" },
  { key: "relationships" },
  { key: "career_finance" },
  { key: "remedial" },
  { key: "specialized" },
];

export function ServicesPageClient() {
  const { locale, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<"all" | ServiceCategory>("all");
  const [query, setQuery] = useState("");

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONFIRMED_SERVICES.filter((srv) => {
      const catMatch = selectedCategory === "all" || srv.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const inCurrent =
        srv.title[locale].toLowerCase().includes(q) ||
        srv.shortDescription[locale].toLowerCase().includes(q);
      const inEnglish =
        srv.title.en.toLowerCase().includes(q) ||
        srv.shortDescription.en.toLowerCase().includes(q);
      return inCurrent || inEnglish;
    });
  }, [selectedCategory, query, locale]);

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={t(UI_COPY.home.servicesEyebrow)}
          title={t(UI_COPY.services.pageTitle)}
          subtitle={t(UI_COPY.services.pageSubtitle)}
        />

        <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-[#A69C88]">
          {t(UI_COPY.services.prelaunchNotice)}
        </p>

        {/* Search & Category Filter */}
        <div className="mt-10 flex flex-col gap-5">
          <div className="relative mx-auto w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(UI_COPY.services.searchPlaceholder)}
              aria-label={t(UI_COPY.services.searchPlaceholder)}
              className="dark-gold-input w-full rounded-xl py-3 pl-10 pr-4 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.key;
              const label =
                cat.key === "all"
                  ? t(UI_COPY.services.allCategories)
                  : t(UI_COPY.services.categories[cat.key]);

              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? "border-[#D4AF37] bg-[#D4AF37] text-[#06070B]"
                      : "border-[#D4AF37]/25 bg-[#0C111E] text-[#DFD6C3] hover:border-[#D4AF37]/60 hover:text-[#F2D57E]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        {filteredServices.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((srv) => (
              <ServiceCard key={srv.slug} service={srv} />
            ))}
          </div>
        ) : (
          <div className="gold-card mx-auto mt-12 max-w-lg rounded-2xl p-8 text-center">
            <p className="text-sm text-[#CFC5B1]">{t(UI_COPY.services.noResults)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
