import type { Locale } from "@/types";

/**
 * Central Business & Integration Configuration for Rameshbhai Shastri.
 * Edit values in this file before production launch.
 * Do not leave placeholder values when real business contact channels are ready.
 */
export const WHATSAPP_NUMBER: string = "919825386491";

export const SITE_CONFIG = {
  brandName: {
    en: "Rameshbhai Shastri",
    gu: "રમેશભાઈ શાસ્ત્રી",
    hi: "रमेशभाई शास्त्री",
  } satisfies Record<Locale, string>,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rameshbhaishastri.com",
  whatsappNumber: WHATSAPP_NUMBER,
  /**
   * Optional business contact fields. Keep as "ADD_*_HERE" until confirmed by the business.
   */
  businessEmail: "ADD_EMAIL_HERE",
  businessPhoneDisplay: "+91 98253 86491",
  businessPhoneHref: "tel:+919825386491",
  consultationLocation: "ADD_CITY_OR_CHAMBER_HERE",
  consultationHours: "ADD_CONSULTATION_HOURS_HERE",
  /**
   * Optional webhook / CRM endpoint for persisting appointment and contact enquiries.
   * Set BOOKING_WEBHOOK_URL in server environment variables when backend is connected.
   */
  hasWhatsAppConfigured(): boolean {
    const cleaned = WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
    return WHATSAPP_NUMBER !== "ADD_NUMBER_HERE" && cleaned.length >= 8;
  },
  getSanitizedWhatsAppNumber(): string {
    return WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
  },
  buildWhatsAppUrl(message: string): string | null {
    if (!this.hasWhatsAppConfigured()) {
      return null;
    }
    const number = this.getSanitizedWhatsAppNumber();
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  },
  isFieldConfigured(value: string): boolean {
    return Boolean(value && !value.startsWith("ADD_") && !value.endsWith("_HERE"));
  },
} as const;
