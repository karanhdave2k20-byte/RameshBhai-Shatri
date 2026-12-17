import type { AppointmentPayload, Locale } from "@/types";
import { CONFIRMED_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/config/site";
import { UI_COPY } from "@/data/translations";

export function buildServiceWhatsAppMessage(serviceTitle: string, locale: Locale): string {
  if (locale === "gu") {
    return `નમસ્તે રમેશભાઈ શાસ્ત્રીજી, હું "${serviceTitle}" માટે પરામર્શ અંગે પૂછપરછ કરવા માંગુ છું. કૃપા કરીને ઉપલબ્ધ સમય અને પ્રક્રિયા જણાવશો.`;
  }
  if (locale === "hi") {
    return `नमस्ते रमेशभाई शास्त्री जी, मैं "${serviceTitle}" के लिए परामर्श हेतु जानकारी प्राप्त करना चाहता/चाहती हूं। कृपया उपलब्ध समय और प्रक्रिया बताएं।`;
  }
  return `Namaste Rameshbhai Shastri ji, I would like to enquire about a "${serviceTitle}" consultation. Please share available slots and guidance on the next steps.`;
}

export function buildGeneralWhatsAppMessage(locale: Locale): string {
  if (locale === "gu") {
    return "નમસ્તે રમેશભાઈ શાસ્ત્રીજી, હું જ્યોતિષ પરામર્શ માટે સમય નક્કી કરવા માંગુ છું. કૃપા કરીને માર્ગદર્શન આપશો.";
  }
  if (locale === "hi") {
    return "नमस्ते रमेशभाई शास्त्री जी, मैं ज्योतिष परामर्श के लिए समय निर्धारित करना चाहता/चाहती हूं। कृपया मार्गदर्शन करें।";
  }
  return "Namaste Rameshbhai Shastri ji, I would like to enquire about scheduling a personalized astrology consultation.";
}

export function formatAppointmentSummary(payload: AppointmentPayload): string {
  const service = CONFIRMED_SERVICES.find((s) => s.slug === payload.consultationService);
  const serviceName = service ? service.title[payload.locale] : payload.consultationService;
  const slotObj = UI_COPY.booking.timeSlots.find((s) => s.value === payload.preferredTime);
  const slotLabel = slotObj ? slotObj.label[payload.locale] : payload.preferredTime;

  if (payload.locale === "gu") {
    return [
      "નમસ્તે રમેશભાઈ શાસ્ત્રીજી, પરામર્શ વિનંતી:",
      `• પૂરું નામ: ${payload.fullName}`,
      `• મોબાઇલ: ${payload.mobileNumber}`,
      payload.email ? `• ઈમેઈલ: ${payload.email}` : null,
      `• જન્મ તારીખ: ${payload.dateOfBirth}`,
      `• જન્મ સમય: ${payload.birthTime}`,
      `• જન્મ સ્થળ: ${payload.birthPlace}`,
      `• સેવા: ${serviceName}`,
      `• પસંદગીની તારીખ: ${payload.preferredDate}`,
      `• પસંદગીનો સમય: ${slotLabel}`,
      `• પ્રશ્ન / સંદેશ: ${payload.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  if (payload.locale === "hi") {
    return [
      "नमस्ते रमेशभाई शास्त्री जी, परामर्श अनुरोध:",
      `• पूरा नाम: ${payload.fullName}`,
      `• मोबाइल: ${payload.mobileNumber}`,
      payload.email ? `• ईमेल: ${payload.email}` : null,
      `• जन्म तिथि: ${payload.dateOfBirth}`,
      `• जन्म समय: ${payload.birthTime}`,
      `• जन्म स्थान: ${payload.birthPlace}`,
      `• परामर्श सेवा: ${serviceName}`,
      `• पसंदीदा तिथि: ${payload.preferredDate}`,
      `• पसंदीदा समय: ${slotLabel}`,
      `• प्रश्न / संदेश: ${payload.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    "Namaste Rameshbhai Shastri ji, Consultation Enquiry:",
    `• Full Name: ${payload.fullName}`,
    `• Mobile Number: ${payload.mobileNumber}`,
    payload.email ? `• Email: ${payload.email}` : null,
    `• Date of Birth: ${payload.dateOfBirth}`,
    `• Birth Time: ${payload.birthTime}`,
    `• Birth Place: ${payload.birthPlace}`,
    `• Service: ${serviceName}`,
    `• Preferred Date: ${payload.preferredDate}`,
    `• Preferred Time: ${slotLabel}`,
    `• Message / Question: ${payload.message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function getWhatsAppLinkOrNull(message: string): string | null {
  return SITE_CONFIG.buildWhatsAppUrl(message);
}
