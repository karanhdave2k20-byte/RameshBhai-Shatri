"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import type { BlogArticle } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { WhatsAppActionButton } from "@/components/WhatsAppAction";

export function BlogDetailClient({ article }: { article: BlogArticle }) {
  const { locale, t } = useLanguage();

  return (
    <div className="celestial-backdrop py-12 sm:py-18">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(UI_COPY.blog.backToBlog)}</span>
        </Link>

        <article className="gold-card rounded-2xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 font-medium text-[#F2D57E]">
              {t(UI_COPY.blog.categories[article.category])}
            </span>
            <span className="inline-flex items-center gap-1 text-[#A69C88]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {article.readingTimeMinutes} {t(UI_COPY.blog.minRead)}
              </span>
            </span>
          </div>

          <h1 className="font-display mt-4 text-3xl font-semibold text-[#F5EFE2] sm:text-4xl">
            {t(article.title)}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#CFC5B1]">
            {t(article.excerpt)}
          </p>

          <div className="gold-divider my-8" />

          <div className="space-y-8">
            {article.sections.map((section, idx) => (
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

          {/* Key Takeaways */}
          <div className="mt-8 rounded-xl border border-[#D4AF37]/25 bg-[#080B14] p-6">
            <h3 className="font-display text-xl font-semibold text-[#F2D57E]">
              {t(UI_COPY.blog.keyTakeaways)}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {(article.keyTakeaways[locale] ?? article.keyTakeaways.en).map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#D4CBB8]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3.5 border-t border-[#D4AF37]/15 pt-6 sm:flex-row">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C868] to-[#B08720] px-6 py-3 text-sm font-semibold text-[#06070B]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_COPY.hero.ctaBook)}</span>
            </Link>
            <WhatsAppActionButton />
          </div>
        </article>
      </div>
    </div>
  );
}
