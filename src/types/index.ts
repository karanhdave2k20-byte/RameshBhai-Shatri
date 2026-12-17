export type Locale = "en" | "gu" | "hi";

export type LocalizedString = Record<Locale, string>;

export type ServiceCategory =
  | "kundli"
  | "relationships"
  | "career_finance"
  | "remedial"
  | "specialized";

export type ServiceIconKey =
  | "kundli"
  | "birth_chart"
  | "horoscope"
  | "marriage"
  | "matching"
  | "love"
  | "career"
  | "business"
  | "finance"
  | "education"
  | "vastu"
  | "numerology"
  | "palmistry"
  | "gemstone"
  | "mangal"
  | "kaal_sarp"
  | "graha_shanti"
  | "transit"
  | "muhurat"
  | "personal"
  | "family"
  | "periodic_horoscope";

export interface AstrologyService {
  slug: string;
  category: ServiceCategory;
  icon: ServiceIconKey;
  featured?: boolean;
  /**
   * Toggle to false for any service not yet confirmed by the business before launch.
   * Only confirmed services are rendered across navigation, listings, and booking selects.
   */
  confirmedByBusiness: boolean;
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: Record<Locale, string[]>;
  focusAreas: Record<Locale, string[]>;
  consultationDetails: {
    format: LocalizedString;
    requiredDetails: Record<Locale, string[]>;
    guidanceNote: LocalizedString;
  };
}

export type ZodiacSlug =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type HoroscopePeriod = "daily" | "weekly" | "monthly";

export interface ZodiacSignData {
  slug: ZodiacSlug;
  symbol: string;
  rashiNumber: number;
  name: LocalizedString;
  vedicName: LocalizedString;
  dateRange: LocalizedString;
  element: LocalizedString;
  rulingPlanet: LocalizedString;
  sampleReadings: Record<
    HoroscopePeriod,
    {
      overview: LocalizedString;
      loveAndFamily: LocalizedString;
      careerAndFinance: LocalizedString;
      mindfulness: LocalizedString;
    }
  >;
}

export type BlogCategory =
  | "astrology_articles"
  | "zodiac_guides"
  | "kundli_education"
  | "spiritual_knowledge";

export interface BlogArticle {
  slug: string;
  category: BlogCategory;
  isDemoContent: boolean;
  readingTimeMinutes: number;
  title: LocalizedString;
  excerpt: LocalizedString;
  sections: {
    heading: LocalizedString;
    paragraphs: Record<Locale, string[]>;
  }[];
  keyTakeaways: Record<Locale, string[]>;
}

export interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  location?: string;
  service?: LocalizedString;
  quote: LocalizedString;
  verifiedByBusiness: boolean;
}

export interface AppointmentPayload {
  fullName: string;
  mobileNumber: string;
  email?: string;
  dateOfBirth: string;
  birthTime: string;
  birthPlace: string;
  consultationService: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  locale: Locale;
}
