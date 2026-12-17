import type { Metadata } from "next";
import { FaqPageClient } from "@/components/FaqPageClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Frequently asked questions about booking a consultation, required birth details, privacy, and languages supported by Rameshbhai Shastri.",
};

export default function FaqPage() {
  return <FaqPageClient />;
}
