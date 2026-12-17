"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, Info } from "lucide-react";
import type { AstrologyService } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { CONFIRMED_SERVICES } from "@/data/services";
import { ServiceIconSvg } from "@/components/CelestialArt";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";
import { buildServiceWhatsAppMessage } from "@/lib/whatsapp";
import { ServiceCard } from "@/components/ServiceCard";

export function ServiceDetailClient({ service }: { service: AstrologyService }) {
  const { locale, t } = useLanguage();

  const whatsappMsg = buildServiceWhatsAppMessage(service.title[locale], locale);
  const related = CONFIRMED_SERVICES.filter(
    (s) => s.slug !== service.slug && s.category === service.category
  ).slice(0, 3);

  return (
    <div className="celestial-backdrop py-12 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.services.backToServices)}</span>
        </Link>

        {/* Main Header Card */}
        <div className="gold-card rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#080B14]">
                <ServiceIconSvg iconKey={service.icon} className="h-9 w-9" />
              </div>
              <div>
                <span className="inline-block rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-medium text-[#F2D57E]">
                  {t(UI_COPY.services.categories[service.category])}
                </span>
                <h1 className="font-display mt-3 text-3xl font-semibold text-[#F5EFE2] sm:text-4xl">
                  {t(service.title)}
                </h1>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#D4CBB8]">
            {(service.fullDescription[locale] ?? service.fullDescription.en).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <Link
              href={`/book?service=${service.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-6 py-3.5 text-sm font-semibold text-[#06070B] transition-all hover:brightness-105"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.services.bookThisService)}</span>
            </Link>

            <WhatsAppActionButton
              message={whatsappMsg}
              label={t(UI_COPY.services.whatsappEnquiry)}
            />
          </div>
        </div>

        {/* Two-column Details: Focus Areas & Consultation Info */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="gold-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#F2D57E]">
              {t(UI_COPY.services.whatIsCovered)}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {(service.focusAreas[locale] ?? service.focusAreas.en).map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#E5DAC3] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="gold-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-[#F2D57E]">
              {t(UI_COPY.services.consultationInfo)}
            </h2>
            <div className="mt-5 space-y-4 text-sm text-[#D4CBB8]">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {t(UI_COPY.services.formatLabel)}
                </div>
                <p className="mt-1">{t(service.consultationDetails.format)}</p>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  {t(UI_COPY.services.requiredDetailsLabel)}
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {(
                    service.consultationDetails.requiredDetails[locale] ??
                    service.consultationDetails.requiredDetails.en
                  ).map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[#D4AF37]/20 bg-[#080B14] p-3.5 text-xs leading-relaxed text-[#BEB49F]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{t(service.consultationDetails.guidanceNote)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Services */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display mb-6 text-2xl font-semibold text-[#F5EFE2]">
              {t(UI_COPY.services.relatedServices)}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((srv) => (
                <ServiceCard key={srv.slug} service={srv} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
