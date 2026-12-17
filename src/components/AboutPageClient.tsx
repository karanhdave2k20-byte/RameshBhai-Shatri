"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Compass, HeartHandshake, Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import { HeroCelestialMandala } from "@/components/CelestialArt";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";

export function AboutPageClient() {
  const { locale, t } = useLanguage();

  const principles = [
    {
      icon: Compass,
      title: {
        en: "Traditional Parashari & Vedic Framework",
        gu: "પરંપરાગત પરાશરી અને વૈદિક પદ્ધતિ",
        hi: "पारंपरिक पाराशरी एवं वैदिक पद्धति",
      },
      desc: {
        en: "Readings examine Lagna, Moon chart, Nakshatras, divisional charts (Navamsa, Dashamsa), Ashtakavarga, and Vimshottari Dasha together for accuracy.",
        gu: "સચોટતા માટે લગ્ન, ચંદ્ર કુંડળી, નક્ષત્ર, નવાંશ-દશાંશ વર્ગ કુંડળીઓ, અષ્ટકવર્ગ અને વિંશોત્તરી દશાનો સંયુક્ત અભ્યાસ કરવામાં આવે છે.",
        hi: "सटीकता के लिए लग्न, चंद्र कुंडली, नक्षत्र, नवांश-दशमांश वर्ग कुंडलियों, अष्टकवर्ग और विंशोत्तरी दशा का समग्र अध्ययन किया जाता है।",
      },
    },
    {
      icon: HeartHandshake,
      title: {
        en: "Empathetic, Calm Listening",
        gu: "સહાનુભૂતિપૂર્ણ અને શાંત સંવાદ",
        hi: "संवेदनशील एवं शांत श्रवण",
      },
      desc: {
        en: "Every life question—marriage, career, family peace, or relocation—is heard with patience and answered without sensationalism or fear.",
        gu: "લગ્ન, કારકિર્દી, પરિવાર કે સ્થળાંતર અંગેનો દરેક પ્રશ્ન ધીરજથી સાંભળીને ભય વગર સ્પષ્ટ ઉત્તર આપવામાં આવે છે.",
        hi: "विवाह, करियर, पारिवारिक शांति या जीवन परिवर्तन से जुड़े प्रत्येक प्रश्न को धैर्य से सुनकर बिना किसी भय के उत्तर दिया जाता है।",
      },
    },
    {
      icon: Lock,
      title: {
        en: "Uncompromised Privacy",
        gu: "અતૂટ ગોપનીયતા",
        hi: "पूर्ण गोपनीयता",
      },
      desc: {
        en: "Personal birth records, family discussions, and consultation questions are held in strict confidence.",
        gu: "તમારી જન્મ વિગતો, પારિવારિક બાબતો અને વ્યક્તિગત પ્રશ્નો હંમેશા સંપૂર્ણ ગોપનીય રાખવામાં આવે છે.",
        hi: "आपके जन्म विवरण, पारिवारिक चर्चाएं और व्यक्तिगत प्रश्न सदैव पूर्णतः गोपनीय रखे जाते हैं।",
      },
    },
  ];

  return (
    <div className="celestial-backdrop">
      <section className="border-b border-[#D4AF37]/20 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              align="left"
              eyebrow={t(UI_COPY.home.aboutEyebrow)}
              title={
                locale === "gu"
                  ? "રમેશભાઈ શાસ્ત્રી — વૈદિક જ્યોતિષ અને માર્ગદર્શન"
                  : locale === "hi"
                  ? "रमेशभाई शास्त्री — वैदिक ज्योतिष एवं मार्गदर्शन"
                  : "Rameshbhai Shastri — Vedic Astrology & Counsel"
              }
              subtitle={t(UI_COPY.home.aboutBody1)}
            />
            <p className="mt-5 text-base leading-relaxed text-[#C7BDA9]">
              {t(UI_COPY.home.aboutBody2)}
            </p>

            {(SITE_CONFIG.isFieldConfigured(SITE_CONFIG.consultationLocation) ||
              SITE_CONFIG.isFieldConfigured(SITE_CONFIG.consultationHours)) && (
              <div className="mt-6 rounded-xl border border-[#D4AF37]/25 bg-[#0D1324]/70 p-4 text-sm text-[#F2D57E]">
                {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.consultationLocation) && (
                  <div>{SITE_CONFIG.consultationLocation}</div>
                )}
                {SITE_CONFIG.isFieldConfigured(SITE_CONFIG.consultationHours) && (
                  <div>{SITE_CONFIG.consultationHours}</div>
                )}
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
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

          <div className="flex justify-center lg:col-span-5">
            <HeroCelestialMandala className="w-full max-w-[380px]" />
          </div>
        </div>
      </section>

      <section className="bg-[#090D18] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t(UI_COPY.home.whyEyebrow)}
            title={
              locale === "gu"
                ? "પરામર્શના મુખ્ય આધારસ્તંભ"
                : locale === "hi"
                ? "परामर्श के आधारभूत सिद्धांत"
                : "Guiding Principles of Consultation"
            }
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="gold-card rounded-2xl p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#06070B] text-[#D4AF37]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F5EFE2]">
                    {t(p.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C2B8A3]">
                    {t(p.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
