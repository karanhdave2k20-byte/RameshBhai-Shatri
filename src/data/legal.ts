import type { LocalizedString } from "@/types";

export interface LegalSection {
  heading: LocalizedString;
  paragraphs: {
    en: string[];
    gu: string[];
    hi: string[];
  };
}

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    heading: {
      en: "1. Information You Provide",
      gu: "૧. તમે આપેલી માહિતી",
      hi: "1. आपके द्वारा दी गई जानकारी",
    },
    paragraphs: {
      en: [
        "When you submit an appointment enquiry or contact request on the Rameshbhai Shastri website, we collect only the details you voluntarily enter—such as your full name, mobile number, optional email address, birth date, birth time, birth place, preferred consultation date/time, and your message.",
      ],
      gu: [
        "જ્યારે તમે રમેશભાઈ શાસ્ત્રીની વેબસાઇટ પર એપોઇન્ટમેન્ટ અથવા સંપર્ક વિનંતી મોકલો છો, ત્યારે અમે ફક્ત તમે સ્વેચ્છાએ આપેલી વિગતો—જેમ કે નામ, મોબાઇલ નંબર, વૈકલ્પિક ઈમેઈલ, જન્મ તારીખ, જન્મ સમય, જન્મ સ્થળ અને તમારો પ્રશ્ન—એકત્રિત કરીએ છીએ.",
      ],
      hi: [
        "जब आप रमेशभाई शास्त्री की वेबसाइट पर अपॉइंटमेंट या संपर्क अनुरोध भेजते हैं, तो हम केवल वही जानकारी एकत्र करते हैं जो आप स्वेच्छा से दर्ज करते हैं—जैसे आपका पूरा नाम, मोबाइल नंबर, वैकल्पिक ईमेल, जन्म तिथि, जन्म समय, जन्म स्थान और आपका संदेश।",
      ],
    },
  },
  {
    heading: {
      en: "2. Purpose & Confidentiality",
      gu: "૨. હેતુ અને ગોપનીયતા",
      hi: "2. उद्देश्य और गोपनीयता",
    },
    paragraphs: {
      en: [
        "Your birth data and consultation questions are used solely to prepare your astrological chart and respond to your scheduling enquiry. We never sell, rent, or disclose your personal birth records or private life matters to third-party marketers.",
      ],
      gu: [
        "તમારી જન્મ વિગતો અને પરામર્શના પ્રશ્નોનો ઉપયોગ ફક્ત તમારી કુંડળી તૈયાર કરવા અને તમારી પૂછપરછનો જવાબ આપવા માટે જ થાય છે. અમે ક્યારેય તમારી અંગત માહિતી તૃતીય પક્ષને વેચતા કે આપતા નથી.",
      ],
      hi: [
        "आपके जन्म विवरण और परामर्श प्रश्नों का उपयोग केवल आपकी कुंडली तैयार करने और आपके अनुरोध का उत्तर देने के लिए किया जाता है। हम आपकी व्यक्तिगत जानकारी कभी भी तीसरे पक्ष को नहीं बेचते या साझा नहीं करते।",
      ],
    },
  },
  {
    heading: {
      en: "3. Language Preferences & Cookies",
      gu: "૩. ભાષા પસંદગી અને કૂકીઝ",
      hi: "3. भाषा प्राथमिकता एवं कुकीज़",
    },
    paragraphs: {
      en: [
        "We store your selected display language (English, Gujarati, or Hindi) locally in your browser so your language preference persists smoothly while navigating across pages. No intrusive advertising trackers are used.",
      ],
      gu: [
        "તમારી પસંદ કરેલી ભાષા (અંગ્રેજી, ગુજરાતી કે હિન્દી) પેજ બદલતી વખતે જળવાઈ રહે તે માટે બ્રાઉઝરમાં સાચવવામાં આવે છે. અમે કોઈ જાહેરાત ટ્રેકર્સનો ઉપયોગ કરતા નથી.",
      ],
      hi: [
        "आपकी चयनित भाषा (अंग्रेजी, गुजराती या हिंदी) पृष्ठ बदलने पर भी बनी रहे, इसके लिए इसे आपके ब्राउज़र में सहेजा जाता है। हम किसी विज्ञापन ट्रैकर का उपयोग नहीं करते।",
      ],
    },
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: {
      en: "1. Consultation Scheduling & Enquiries",
      gu: "૧. પરામર્શ સમય અને પૂછપરછ",
      hi: "1. परामर्श समय और पूछताछ",
    },
    paragraphs: {
      en: [
        "Submitting an online appointment form sends a consultation request. Final appointment confirmation, session format, and schedule availability are confirmed directly by the practice after reviewing your enquiry.",
      ],
      gu: [
        "ઓનલાઇન એપોઇન્ટમેન્ટ ફોર્મ સબમિટ કરવાથી પરામર્શની વિનંતી નોંધાય છે. અંતિમ સમય અને પરામર્શનું સ્વરૂપ પૂછપરછની સમીક્ષા બાદ સીધી રીતે નક્કી કરવામાં આવે છે.",
      ],
      hi: [
        "ऑनलाइन अपॉइंटमेंट फॉर्म जमा करने से परामर्श का अनुरोध भेजा जाता है। अंतिम समय और सत्र का स्वरूप आपकी पूछताछ की समीक्षा के बाद सीधे सुनिश्चित किया जाता है।",
      ],
    },
  },
  {
    heading: {
      en: "2. Accuracy of Birth Information",
      gu: "૨. જન્મ વિગતોની ચોકસાઈ",
      hi: "2. जन्म विवरण की सटीकता",
    },
    paragraphs: {
      en: [
        "Vedic astrology calculations depend heavily on accurate date, time, and place of birth. Please verify your details carefully before submitting and inform us clearly if your birth time is approximate.",
      ],
      gu: [
        "વૈદિક જ્યોતિષની ગણતરી જન્મ તારીખ, સમય અને સ્થળની ચોકસાઈ પર આધાર રાખે છે. વિગતો મોકલતા પહેલાં ચકાસી લો અને સમય અંદાજિત હોય તો અવશ્ય જણાવો.",
      ],
      hi: [
        "वैदिक ज्योतिषीय गणनाएं जन्म तिथि, समय और स्थान की सटीकता पर निर्भर करती हैं। विवरण भेजने से पहले जांच लें और यदि जन्म समय अनुमानित हो तो स्पष्ट रूप से बताएं।",
      ],
    },
  },
  {
    heading: {
      en: "3. Respectful Conduct & Intellectual Property",
      gu: "૩. આદરપૂર્ણ વ્યવહાર અને સામગ્રી હક્ક",
      hi: "3. मर्यादित व्यवहार एवं बौद्धिक संपदा",
    },
    paragraphs: {
      en: [
        "All original text, branding, and custom illustrations on this website belong to Rameshbhai Shastri and may not be reproduced commercially without prior written consent.",
      ],
      gu: [
        "આ વેબસાઇટ પરની તમામ સામગ્રી, બ્રાન્ડિંગ અને ચિત્રો રમેશભાઈ શાસ્ત્રીના અધિકાર હેઠળ છે અને પૂર્વ મંજૂરી વગર વ્યાપારી ઉપયોગ કરી શકાશે નહીં.",
      ],
      hi: [
        "इस वेबसाइट की सभी सामग्री, ब्रांडिंग और चित्र रमेशभाई शास्त्री के अधिकार क्षेत्र में हैं और बिना पूर्व अनुमति के व्यावसायिक रूप से उपयोग नहीं किए जा सकते।",
      ],
    },
  },
];

export const DISCLAIMER_SECTIONS: LegalSection[] = [
  {
    heading: {
      en: "1. Advisory Nature of Astrology",
      gu: "૧. જ્યોતિષનું સલાહકારી સ્વરૂપ",
      hi: "1. ज्योतिष की परामर्शात्मक प्रकृति",
    },
    paragraphs: {
      en: [
        "All consultations, Kundli interpretations, Vastu suggestions, numerology readings, and horoscopes offered by Rameshbhai Shastri are traditional, spiritual, and advisory in nature. Individual decisions and outcomes always remain the responsibility of the client.",
      ],
      gu: [
        "રમેશભાઈ શાસ્ત્રી દ્વારા આપવામાં આવતા તમામ પરામર્શ, કુંડળી વિશ્લેષણ, વાસ્તુ સલાહ, અંકશાસ્ત્ર અને રાશિફળ પરંપરાગત અને માર્ગદર્શક સ્વરૂપના છે. અંતિમ નિર્ણય અને તેની જવાબદારી ગ્રાહકની પોતાની રહે છે.",
      ],
      hi: [
        "रमेशभाई शास्त्री द्वारा दिए जाने वाले सभी परामर्श, कुंडली विश्लेषण, वास्तु सुझाव, अंकशास्त्र और राशिफल पारंपरिक और मार्गदर्शन स्वरूप के हैं। व्यक्तिगत निर्णय और उनके परिणाम सदैव ग्राहक के स्वयं के उत्तरदायित्व हैं।",
      ],
    },
  },
  {
    heading: {
      en: "2. Not a Substitute for Professional Medical, Legal, or Financial Advice",
      gu: "૨. તબીબી, કાનૂની કે નાણાકીય સલાહનો વિકલ્પ નથી",
      hi: "2. चिकित्सीय, कानूनी या वित्तीय सलाह का विकल्प नहीं",
    },
    paragraphs: {
      en: [
        "Astrological guidance does not diagnose, treat, or cure medical or mental health conditions, nor does it constitute licensed legal, investment, or accounting advice. Always consult qualified professionals for medical, psychological, legal, or financial emergencies.",
      ],
      gu: [
        "જ્યોતિષ માર્ગદર્શન કોઈ તબીબી કે માનસિક રોગની સારવાર નથી, અને તે લાઇસન્સધારક કાનૂની કે નાણાકીય સલાહનો વિકલ્પ પણ નથી. આરોગ્ય, કાયદો કે નાણાકીય બાબતો માટે યોગ્ય નિષ્ણાતની સલાહ અવશ્ય લો.",
      ],
      hi: [
        "ज्योतिषीय मार्गदर्शन किसी चिकित्सीय या मानसिक स्वास्थ्य स्थिति का निदान या उपचार नहीं है, और न ही यह लाइसेंस प्राप्त कानूनी या वित्तीय सलाह का विकल्प है। स्वास्थ्य, कानूनी या वित्तीय विषयों के लिए सदैव योग्य विशेषज्ञ से परामर्श लें।",
      ],
    },
  },
  {
    heading: {
      en: "3. General Horoscopes & Educational Articles",
      gu: "૩. સામાન્ય રાશિફળ અને શૈક્ષણિક લેખો",
      hi: "3. सामान्य राशिफल एवं शैक्षणिक लेख",
    },
    paragraphs: {
      en: [
        "Periodic horoscopes (daily, weekly, and monthly) and astrology articles published on this website reflect broad Moon-sign themes and traditional Jyotish education. For important personal, marriage, career, or Vastu decisions, an individualized birth-chart consultation is always recommended.",
      ],
      gu: [
        "આ વેબસાઇટ પરના દૈનિક, સાપ્તાહિક અને માસિક રાશિફળ તેમજ લેખો સામાન્ય ચંદ્ર રાશિ અને શાસ્ત્રીય સમજણ પર આધારિત છે. લગ્ન, કારકિર્દી કે વાસ્તુ જેવા મહત્ત્વના નિર્ણયો માટે વ્યક્તિગત કુંડળી પરામર્શ અવશ્ય લેવો.",
      ],
      hi: [
        "इस वेबसाइट पर प्रकाशित दैनिक, साप्ताहिक और मासिक राशिफल तथा लेख सामान्य चंद्र राशि और पारंपरिक ज्योतिष शिक्षा पर आधारित हैं। विवाह, करियर या वास्तु जैसे महत्वपूर्ण निर्णयों के लिए व्यक्तिगत कुंडली परामर्श सदैव अनुशंसित है।",
      ],
    },
  },
];
