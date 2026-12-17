import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/noto-sans-gujarati/400.css";
import "@fontsource/noto-sans-gujarati/500.css";
import "@fontsource/noto-sans-gujarati/600.css";
import "@fontsource/noto-sans-gujarati/700.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/500.css";
import "@fontsource/noto-sans-devanagari/600.css";
import "@fontsource/noto-sans-devanagari/700.css";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/WhatsAppAction";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Rameshbhai Shastri | Vedic Astrology & Personalized Jyotish Consultation",
    template: "%s | Rameshbhai Shastri",
  },
  description:
    "Discover deeper insights into your life, relationships, career and future through personalized Vedic astrology, Kundli analysis, Vastu, and Jyotish guidance by Rameshbhai Shastri.",
  keywords: [
    "Rameshbhai Shastri",
    "Vedic Astrology",
    "Kundli Analysis",
    "Kundli Matching",
    "Marriage Astrology",
    "Career Astrology",
    "Vastu Consultation",
    "Jyotish Consultation",
  ],
  openGraph: {
    title: "Rameshbhai Shastri | Unlock the Wisdom of the Stars",
    description:
      "Personalized Vedic astrology, Kundli analysis, marriage matching, career guidance, and Vastu consultation in English, ગુજરાતી, and हिन्दी.",
    type: "website",
    locale: "en_IN",
    siteName: "Rameshbhai Shastri",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#06070B] text-[#F5EFE2] antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
