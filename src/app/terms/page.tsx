import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { TERMS_SECTIONS } from "@/data/legal";
import { UI_COPY } from "@/data/translations";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing consultation enquiries and website usage for Rameshbhai Shastri.",
};

export default function TermsPage() {
  return (
    <LegalPageView
      title={UI_COPY.footer.terms}
      subtitle={{
        en: "Guidelines for scheduling consultations, birth information accuracy, and use of website content.",
        gu: "પરામર્શ સમય નક્કી કરવા, જન્મ વિગતોની ચોકસાઈ અને વેબસાઇટ ઉપયોગ અંગેના નિયમો.",
        hi: "परामर्श निर्धारण, जन्म विवरण की सटीकता और वेबसाइट सामग्री के उपयोग से संबंधित नियम।",
      }}
      sections={TERMS_SECTIONS}
    />
  );
}
