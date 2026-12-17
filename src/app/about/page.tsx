import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Rameshbhai Shastri",
  description:
    "Learn about Rameshbhai Shastri's authentic Vedic astrology philosophy, Kundli study methodology, and confidential consultation ethics.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
