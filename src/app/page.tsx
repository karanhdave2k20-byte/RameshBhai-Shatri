import type { Metadata } from "next";
import { HomePageClient } from "@/components/HomePageClient";

export const metadata: Metadata = {
  title: "Rameshbhai Shastri | Unlock the Wisdom of the Stars",
  description:
    "Discover deeper insights into your life, relationships, career and future through personalized Vedic astrological guidance by Rameshbhai Shastri.",
};

export default function HomePage() {
  return <HomePageClient />;
}
