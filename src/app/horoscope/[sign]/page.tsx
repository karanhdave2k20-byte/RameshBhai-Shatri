import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ZODIAC_SIGNS, getZodiacBySlug } from "@/data/horoscopes";
import { HoroscopeDetailClient } from "@/components/HoroscopeDetailClient";

export function generateStaticParams() {
  return ZODIAC_SIGNS.map((sign) => ({
    sign: sign.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sign: string }>;
}): Promise<Metadata> {
  const { sign: slug } = await params;
  const sign = getZodiacBySlug(slug);
  if (!sign) {
    return { title: "Zodiac Not Found" };
  }
  return {
    title: `${sign.name.en} (${sign.vedicName.en}) Horoscope`,
    description: `Sample daily, weekly, and monthly horoscope preview for ${sign.name.en} (${sign.vedicName.en}).`,
  };
}

export default async function HoroscopeSignPage({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign: slug } = await params;
  const sign = getZodiacBySlug(slug);
  if (!sign) {
    notFound();
  }
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-[#CFC5B1]">
          Loading horoscope...
        </div>
      }
    >
      <HoroscopeDetailClient sign={sign} />
    </Suspense>
  );
}
