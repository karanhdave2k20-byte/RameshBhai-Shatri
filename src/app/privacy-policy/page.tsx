import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { PRIVACY_POLICY_SECTIONS } from "@/data/legal";
import { UI_COPY } from "@/data/translations";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy and confidentiality commitment for Rameshbhai Shastri consultations.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageView
      title={UI_COPY.footer.privacy}
      subtitle={{
        en: "How your personal birth details, enquiry records, and language preferences are protected.",
        gu: "તમારી વ્યક્તિગત જન્મ વિગતો, પૂછપરછ માહિતી અને ભાષા પસંદગીની સુરક્ષા કેવી રીતે થાય છે.",
        hi: "आपका व्यक्तिगत जन्म विवरण, पूछताछ जानकारी और भाषा प्राथमिकता कैसे सुरक्षित रखी जाती है।",
      }}
      sections={PRIVACY_POLICY_SECTIONS}
    />
  );
}
