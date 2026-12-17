import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { DISCLAIMER_SECTIONS } from "@/data/legal";
import { UI_COPY } from "@/data/translations";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Astrological consultation disclaimer and sample content notice for Rameshbhai Shastri.",
};

export default function DisclaimerPage() {
  return (
    <LegalPageView
      title={UI_COPY.footer.disclaimer}
      subtitle={{
        en: "Important context regarding the advisory nature of Vedic astrology consultations and general horoscope insights.",
        gu: "વૈદિક જ્યોતિષના સલાહકારી સ્વરૂપ અને સામાન્ય રાશિફળ અંગેની મહત્ત્વપૂર્ણ સ્પષ્ટતા.",
        hi: "वैदिक ज्योतिष की परामर्शात्मक प्रकृति और सामान्य राशिफल के विषय में महत्वपूर्ण स्पष्टीकरण।",
      }}
      sections={DISCLAIMER_SECTIONS}
    />
  );
}
