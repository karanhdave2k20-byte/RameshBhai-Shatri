"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import type { LegalSection } from "@/data/legal";
import type { LocalizedString } from "@/types";

export function LegalPageView({
  title,
  subtitle,
  sections,
}: {
  title: LocalizedString;
  subtitle: LocalizedString;
  sections: LegalSection[];
}) {
  const { locale, t } = useLanguage();

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.nav.home)}</span>
        </Link>

        <div className="gold-card rounded-2xl p-6 sm:p-10">
          <h1 className="font-display text-3xl font-semibold text-[#F5EFE2] sm:text-4xl">
            {t(title)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#C7BDA9]">
            {t(subtitle)}
          </p>

          <div className="gold-divider my-8" />

          <div className="space-y-8">
            {sections.map((section, idx) => (
              <section key={idx}>
                <h2 className="font-display text-2xl font-semibold text-[#F2D57E]">
                  {t(section.heading)}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#DFD6C3] sm:text-base">
                  {(section.paragraphs[locale] ?? section.paragraphs.en).map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
