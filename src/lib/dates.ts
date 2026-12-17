import type { HoroscopePeriod, Locale } from "@/types";

const INTL_LOCALE: Record<Locale, string> = {
  en: "en-IN",
  gu: "gu-IN",
  hi: "hi-IN",
};

export function formatHoroscopePeriodDate(
  period: HoroscopePeriod,
  locale: Locale,
  now: Date = new Date()
): string {
  const tag = INTL_LOCALE[locale];

  if (period === "daily") {
    return new Intl.DateTimeFormat(tag, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
  }

  if (period === "weekly") {
    const day = now.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() + diffToMonday);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const fmt = new Intl.DateTimeFormat(tag, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    return `${fmt.format(weekStart)} – ${fmt.format(weekEnd)}`;
  }

  return new Intl.DateTimeFormat(tag, {
    month: "long",
    year: "numeric",
  }).format(now);
}
