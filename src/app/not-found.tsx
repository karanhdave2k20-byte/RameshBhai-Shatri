"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";

export default function NotFound() {
  const { locale, t } = useLanguage();

  return (
    <div className="celestial-backdrop flex min-h-[65vh] items-center justify-center px-4 py-20">
      <div className="gold-card max-w-lg rounded-2xl p-8 text-center">
        <div className="font-display text-5xl font-semibold text-[#D4AF37]">404</div>
        <h1 className="font-display mt-3 text-2xl font-semibold text-[#F5EFE2]">
          {locale === "gu"
            ? "આ પૃષ્ઠ મળ્યું નથી"
            : locale === "hi"
            ? "यह पृष्ठ उपलब्ध नहीं है"
            : "Page Not Found"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#BFB5A1]">
          {locale === "gu"
            ? "તમે જે પૃષ્ઠ શોધી રહ્યા છો તે ખસેડાયું છે અથવા અસ્તિત્વમાં નથી."
            : locale === "hi"
            ? "आप जिस पृष्ठ को खोज रहे हैं वह स्थानांतरित हो गया है या उपलब्ध नहीं है।"
            : "The page you are looking for may have been moved or does not exist."}
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-5 py-2.5 text-sm font-semibold text-[#06070B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.nav.home)}</span>
        </Link>
      </div>
    </div>
  );
}
