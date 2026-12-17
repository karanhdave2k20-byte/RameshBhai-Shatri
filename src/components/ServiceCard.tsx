"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { AstrologyService } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { ServiceIconSvg } from "@/components/CelestialArt";

export function ServiceCard({ service }: { service: AstrologyService }) {
  const { t } = useLanguage();

  return (
    <article className="gold-card group flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0A0E19] transition-colors group-hover:border-[#D4AF37]/65">
            <ServiceIconSvg iconKey={service.icon} className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/[0.07] px-2.5 py-1 text-[11px] font-medium text-[#E5C76B]">
            {t(UI_COPY.services.categories[service.category])}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-[#F5EFE2] transition-colors group-hover:text-[#F2D57E]">
          {t(service.title)}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#C2B8A3]">
          {t(service.shortDescription)}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#D4AF37]/15 pt-4">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2D57E] hover:underline"
        >
          <span>{t(UI_COPY.services.viewDetails)}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <Link
          href={`/book?service=${service.slug}`}
          className="rounded-md border border-[#D4AF37]/30 px-3 py-1.5 text-xs font-medium text-[#E5DAC3] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#F2D57E]"
        >
          {t(UI_COPY.nav.bookNow)}
        </Link>
      </div>
    </article>
  );
}
