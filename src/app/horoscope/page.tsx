import type { Metadata } from "next";
import { HoroscopeHubClient } from "@/components/HoroscopeHubClient";

export const metadata: Metadata = {
  title: "Daily, Weekly & Monthly Horoscope",
  description:
    "Explore sample daily, weekly, and monthly horoscope previews across all twelve zodiac signs from Aries to Pisces.",
};

export default function HoroscopePage() {
  return <HoroscopeHubClient />;
}
