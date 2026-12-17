import type { Metadata } from "next";
import { ServicesPageClient } from "@/components/ServicesPageClient";

export const metadata: Metadata = {
  title: "All Astrology Services",
  description:
    "Explore 22 Vedic astrology services by Rameshbhai Shastri including Kundli Analysis, Marriage Astrology, Kundli Matching, Career Guidance, Vastu, Numerology, and Graha Shanti.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
