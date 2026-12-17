"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { UI_COPY } from "@/data/translations";
import { BLOG_ARTICLES } from "@/data/blog";
import type { BlogCategory } from "@/types";
import { SectionHeading } from "@/components/SectionHeading";

const CATEGORIES: Array<"all" | BlogCategory> = [
  "all",
  "astrology_articles",
  "zodiac_guides",
  "kundli_education",
  "spiritual_knowledge",
];

export function BlogListClient() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<"all" | BlogCategory>("all");

  const articles = useMemo(() => {
    if (category === "all") return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((a) => a.category === category);
  }, [category]);

  return (
    <div className="celestial-backdrop py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow={t(UI_COPY.home.knowledgeEyebrow)}
          title={t(UI_COPY.blog.pageTitle)}
          subtitle={t(UI_COPY.blog.pageSubtitle)}
        />

        {/* Category Pills */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                  active
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#06070B]"
                    : "border-[#D4AF37]/25 bg-[#0C111E] text-[#DFD6C3] hover:border-[#D4AF37]/60"
                }`}
              >
                {t(UI_COPY.blog.categories[cat])}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="gold-card group flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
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

                <h2 className="font-display mt-4 text-2xl font-semibold text-[#F5EFE2] group-hover:text-[#F2D57E]">
                  <Link href={`/blog/${article.slug}`}>{t(article.title)}</Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#C2B8A3]">
                  {t(article.excerpt)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#D4AF37]/15 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A69C88]">
                  <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t(UI_COPY.home.knowledgeEyebrow)}</span>
                </span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2D57E] hover:underline"
                >
                  <span>{t(UI_COPY.blog.readArticle)}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
