"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { FAQ_ITEMS } from "@/data/faq";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";

export function FaqPageClient() {
  const { locale, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={t(UI_COPY.home.faqEyebrow)}
          title={t(UI_COPY.home.faqTitle)}
          subtitle={
            locale === "gu"
              ? "જ્યોતિષ પરામર્શ, જન્મ વિગતો, ગોપનીયતા અને બુકિંગ પ્રક્રિયા અંગેના સામાન્ય પ્રશ્નો."
              : locale === "hi"
              ? "ज्योतिष परामर्श, जन्म विवरण, गोपनीयता और बुकिंग प्रक्रिया से जुड़े सामान्य प्रश्न।"
              : "Answers regarding consultation preparation, birth details, confidentiality, and scheduling."
          }
        />

        <div className="mt-10 space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="gold-card overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-xl font-semibold text-[#F5EFE2]">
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
                  <div className="border-t border-[#D4AF37]/15 px-6 py-5 text-sm leading-relaxed text-[#CFC5B1] sm:text-base">
                    {t(item.answer)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="gold-card mt-12 rounded-2xl p-7 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#F5EFE2]">
            {t(UI_COPY.home.finalCtaTitle)}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#BFB5A1]">
            {t(UI_COPY.home.finalCtaSubtitle)}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-6 py-3 text-sm font-semibold text-[#06070B]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.hero.ctaBook)}</span>
            </Link>
            <WhatsAppActionButton />
          </div>
        </div>
      </div>
    </div>
  );
}
