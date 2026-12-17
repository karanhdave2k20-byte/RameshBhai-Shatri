import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Rameshbhai Shastri for astrology consultation enquiries, scheduling support, and WhatsApp guidance.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
