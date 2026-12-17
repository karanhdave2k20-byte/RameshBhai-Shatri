import type { Locale } from "@/types";

export const LOCALE_LABELS: Record<Locale, { name: string; nativeName: string; short: string }> = {
  en: { name: "English", nativeName: "English", short: "EN" },
  gu: { name: "Gujarati", nativeName: "ગુજરાતી", short: "ગુજ" },
  hi: { name: "Hindi", nativeName: "हिन्दी", short: "हिन्दी" },
};

export const UI_COPY = {
  nav: {
    home: { en: "Home", gu: "હોમ", hi: "होम" },
    about: { en: "About", gu: "પરિચય", hi: "परिचय" },
    services: { en: "Services", gu: "સેવાઓ", hi: "सेवाएं" },
    horoscope: { en: "Horoscope", gu: "રાશિફળ", hi: "राशिफल" },
    blog: { en: "Articles", gu: "લેખો", hi: "लेख" },
    faq: { en: "FAQ", gu: "પ્રશ્નો", hi: "सामान्य प्रश्न" },
    contact: { en: "Contact", gu: "સંપર્ક", hi: "संपर्क" },
    bookNow: { en: "Book Consultation", gu: "પરામર્શ બુક કરો", hi: "परामर्श बुक करें" },
    languageLabel: { en: "Language", gu: "ભાષા", hi: "भाषा" },
    menuOpen: { en: "Open navigation menu", gu: "મેનુ ખોલો", hi: "मेनू खोलें" },
    menuClose: { en: "Close navigation menu", gu: "મેનુ બંધ કરો", hi: "मेनू बंद करें" },
  },
  brand: {
    tagline: {
      en: "Vedic Astrology & Jyotish Guidance",
      gu: "વૈદિક જ્યોતિષ અને જીવન માર્ગદર્શન",
      hi: "वैदिक ज्योतिष एवं जीवन मार्गदर्शन",
    },
    subTagline: {
      en: "Traditional Wisdom · Clarity · Confidentiality",
      gu: "પરંપરાગત જ્ઞાન · સ્પષ્ટતા · ગોપનીયતા",
      hi: "पारंपरिक ज्ञान · स्पष्टता · गोपनीयता",
    },
  },
  hero: {
    badge: {
      en: "Sacred Vedic Jyotish Consultation",
      gu: "પવિત્ર વૈદિક જ્યોતિષ પરામર્શ",
      hi: "पावन वैदिक ज्योतिष परामर्श",
    },
    heading: {
      en: "Unlock the Wisdom of the Stars",
      gu: "નક્ષત્રોના જ્ઞાનથી જીવનને ઉજાગર કરો",
      hi: "नक्षत्रों के ज्ञान से जीवन को आलोकित करें",
    },
    supporting: {
      en: "Discover deeper insights into your life, relationships, career and future through personalized astrological guidance.",
      gu: "વ્યક્તિગત જ્યોતિષ માર્ગદર્શન દ્વારા તમારા જીવન, સંબંધો, કારકિર્દી અને ભવિષ્ય વિશે ઊંડાણપૂર્વકની સમજ મેળવો.",
      hi: "व्यक्तिगत ज्योतिषीय मार्गदर्शन के माध्यम से अपने जीवन, संबंधों, करियर और भविष्य के बारे में गहन अंतर्दृष्टि प्राप्त करें।",
    },
    ctaBook: {
      en: "Book a Consultation",
      gu: "પરામર્શ બુક કરો",
      hi: "परामर्श बुक करें",
    },
    ctaServices: {
      en: "Explore Services",
      gu: "સેવાઓ જુઓ",
      hi: "सेवाएं देखें",
    },
    ctaWhatsapp: {
      en: "WhatsApp Consultation",
      gu: "વોટ્સએપ પરામર્શ",
      hi: "व्हाट्सऐप परामर्श",
    },
    pillars: {
      en: [
        "Authentic Vedic Kundli & Planetary Study",
        "Private 1-on-1 Personalized Guidance",
        "Trilingual Support: English, ગુજરાતી, हिन्दी",
      ],
      gu: [
        "અધિકૃત વૈદિક કુંડળી અને ગ્રહ અભ્યાસ",
        "ગોપનીય અને વ્યક્તિગત પરામર્શ",
        "ત્રિભાષી સેવા: English, ગુજરાતી, हिन्दी",
      ],
      hi: [
        "प्रामाणिक वैदिक कुंडली एवं ग्रह अध्ययन",
        "गोपनीय और व्यक्तिगत एक-से-एक मार्गदर्शन",
        "त्रिभाषी सहायता: English, ગુજરાતી, हिन्दी",
      ],
    },
  },
  home: {
    aboutEyebrow: { en: "The Astrologer", gu: "જ્યોતિષ પરિચય", hi: "ज्योतिष परिचय" },
    aboutTitle: {
      en: "Grounded Vedic Insight with Compassionate Clarity",
      gu: "કરુણા અને સ્પષ્ટતા સાથેનું વૈદિક જ્યોતિષ માર્ગદર્શન",
      hi: "करुणा और स्पष्टता के साथ प्रामाणिक वैदिक मार्गदर्शन",
    },
    aboutBody1: {
      en: "Rameshbhai Shastri approaches Vedic astrology (Jyotish Shastra) not as fear-based prediction, but as a structured lantern for thoughtful life decisions. Every birth chart carries a distinct planetary rhythm across karma, relationships, work, and spiritual growth.",
      gu: "રમેશભાઈ શાસ્ત્રી વૈદિક જ્યોતિષને ભય નહીં, પરંતુ જીવનના મહત્ત્વપૂર્ણ નિર્ણયો માટેના પ્રકાશ તરીકે જુએ છે. દરેક જન્મકુંડળીમાં કર્મ, સંબંધો, કારકિર્દી અને આધ્યાત્મિક ઉન્નતિની અનન્ય ગ્રહગતિ રહેલી છે.",
      hi: "रमेशभाई शास्त्री वैदिक ज्योतिष (ज्योतिष शास्त्र) को भय-आधारित भविष्यवाणी नहीं, बल्कि जीवन के विवेकपूर्ण निर्णयों के लिए एक स्पष्ट प्रकाश के रूप में देखते हैं। प्रत्येक जन्म कुंडली में कर्म, संबंधों, कार्य और आध्यात्मिक विकास की एक विशिष्ट ग्रह गति निहित होती है।",
    },
    aboutBody2: {
      en: "Consultations focus on patient listening, precise chart study using birth date, time, and place, and practical, culturally rooted guidance tailored to your real questions.",
      gu: "દરેક પરામર્શમાં જન્મ તારીખ, સમય અને સ્થળના આધારે કુંડળીનો ચોક્કસ અભ્યાસ કરી, તમારા વાસ્તવિક પ્રશ્નો અનુસાર વ્યવહારુ અને સંયમિત માર્ગદર્શન આપવામાં આવે છે.",
      hi: "प्रत्येक परामर्श में जन्म तिथि, समय और स्थान के आधार पर कुंडली का सूक्ष्म अध्ययन करके, आपके वास्तविक प्रश्नों के अनुरूप व्यावहारिक और मर्यादित मार्गदर्शन प्रदान किया जाता है।",
    },
    learnMoreAbout: {
      en: "Read Full Profile & Philosophy",
      gu: "સંપૂર્ણ પરિચય અને દ્રષ્ટિકોણ વાંચો",
      hi: "संपूर्ण परिचय एवं दृष्टिकोण पढ़ें",
    },
    servicesEyebrow: { en: "Sacred Offerings", gu: "પરામર્શ સેવાઓ", hi: "परामर्श सेवाएं" },
    servicesTitle: {
      en: "Astrology Services Tailored to Life's Turning Points",
      gu: "જીવનના મહત્ત્વના વળાંકો માટે વિશિષ્ટ જ્યોતિષ સેવાઓ",
      hi: "जीवन के महत्वपूर्ण पड़ावों के लिए विशेष ज्योतिष सेवाएं",
    },
    servicesSubtitle: {
      en: "From foundational birth chart reading to marriage matching, career planning, Vastu, and traditional remedies.",
      gu: "જન્મકુંડળી વિશ્લેષણથી લઈને લગ્ન મેળાપક, કારકિર્દી માર્ગદર્શન, વાસ્તુ અને પરંપરાગત ઉપાયો સુધી.",
      hi: "जन्म कुंडली विश्लेषण से लेकर विवाह मिलान, करियर मार्गदर्शन, वास्तु और पारंपरिक उपायों तक।",
    },
    viewAllServices: {
      en: "Explore All 22 Services",
      gu: "તમામ ૨૨ સેવાઓ જુઓ",
      hi: "सभी 22 सेवाएं देखें",
    },
    whyEyebrow: { en: "Our Commitment", gu: "અમારી પ્રતિબદ્ધતા", hi: "हमारी प्रतिबद्धता" },
    whyTitle: {
      en: "Why Choose Rameshbhai Shastri",
      gu: "રમેશભાઈ શાસ્ત્રીની પસંદગી શા માટે?",
      hi: "रमेशभाई शास्त्री को क्यों चुनें?",
    },
    whyItems: [
      {
        title: {
          en: "No Fear-Mongering",
          gu: "ભયમુક્ત માર્ગદર્શન",
          hi: "भय-मुक्त मार्गदर्शन",
        },
        desc: {
          en: "Balanced interpretation of planetary placements and doshas without creating unnecessary anxiety or superstition.",
          gu: "અકારણ ભય કે અંધશ્રદ્ધા ફેલાવ્યા વિના ગ્રહદશા અને દોષોનું સંતુલિત અને સ્પષ્ટ વિશ્લેષણ.",
          hi: "अनावश्यक भय या अंधविश्वास फैलाए बिना ग्रह स्थितियों और दोषों का संतुलित एवं स्पष्ट विश्लेषण।",
        },
      },
      {
        title: {
          en: "Chart-Specific Study",
          gu: "કુંડળી આધારિત ઊંડો અભ્યાસ",
          hi: "कुंडली आधारित गहन अध्ययन",
        },
        desc: {
          en: "Every session examines your individual Lagna, Moon chart, Dashas, and transits rather than generic sun-sign summaries.",
          gu: "સામાન્ય રાશિફળને બદલે તમારા લગ્ન, ચંદ્ર કુંડળી, દશા અને ગોચરનો વ્યક્તિગત અભ્યાસ.",
          hi: "सामान्य राशिफल के बजाय आपकी व्यक्तिगत लग्न, चंद्र कुंडली, दशा और गोचर का सटीक अध्ययन।",
        },
      },
      {
        title: {
          en: "Strict Confidentiality",
          gu: "સંપૂર્ણ ગોપનીયતા",
          hi: "पूर्ण गोपनीयता",
        },
        desc: {
          en: "Personal birth records, family discussions, and sensitive questions remain private and respected at every step.",
          gu: "તમારી જન્મ વિગતો, પારિવારિક બાબતો અને વ્યક્તિગત પ્રશ્નો હંમેશા સંપૂર્ણપણે ગોપનીય રહે છે.",
          hi: "आपके जन्म विवरण, पारिवारिक विषय और संवेदनशील प्रश्न सदैव पूर्णतः गोपनीय रखे जाते हैं।",
        },
      },
      {
        title: {
          en: "Clear Practical Remedies",
          gu: "વ્યવહારુ અને સરળ ઉપાયો",
          hi: "व्यावहारिक एवं सरल उपाय",
        },
        desc: {
          en: "Guidance focuses on constructive timing, discipline, prayer, and traditional remedies suited to your circumstances.",
          gu: "તમારી પરિસ્થિતિને અનુકૂળ શુભ મુહૂર્ત, સકારાત્મક આચરણ અને સરળ પરંપરાગત ઉપાયોનું સૂચન.",
          hi: "आपकी परिस्थितियों के अनुकूल शुभ समय, सार्थक आचरण और सरल पारंपरिक उपायों का सुझाव।",
        },
      },
    ],
    processEyebrow: { en: "How It Works", gu: "પરામર્શ પ્રક્રિયા", hi: "परामर्श प्रक्रिया" },
    processTitle: {
      en: "The Consultation Process",
      gu: "પરામર્શની સરળ પ્રક્રિયા",
      hi: "परामर्श की सरल प्रक्रिया",
    },
    processSteps: [
      {
        step: "01",
        title: {
          en: "Share Birth Details",
          gu: "જન્મ વિગતો મોકલો",
          hi: "जन्म विवरण साझा करें",
        },
        desc: {
          en: "Submit your birth date, exact or approximate birth time, birth city, and key questions via the booking form or WhatsApp.",
          gu: "બુકિંગ ફોર્મ અથવા વોટ્સએપ દ્વારા જન્મ તારીખ, સમય, સ્થળ અને તમારા મુખ્ય પ્રશ્નો મોકલો.",
          hi: "बुकिंग फॉर्म या व्हाट्सऐप के माध्यम से अपनी जन्म तिथि, समय, स्थान और मुख्य प्रश्न भेजें।",
        },
      },
      {
        step: "02",
        title: {
          en: "Chart Preparation",
          gu: "કુંડળીનું વિશ્લેષણ",
          hi: "कुंडली की तैयारी",
        },
        desc: {
          en: "Your Janma Kundli, Dasha periods, planetary strengths, and relevant divisional charts are carefully studied beforehand.",
          gu: "પરામર્શ પહેલાં તમારી જન્મકુંડળી, દશા, ગ્રહબળ અને સંબંધિત વર્ગ કુંડળીઓનો ઊંડો અભ્યાસ કરવામાં આવે છે.",
          hi: "परामर्श से पहले आपकी जन्म कुंडली, दशा अवधि, ग्रह बल और संबंधित वर्ग कुंडलियों का गहन अध्ययन किया जाता है।",
        },
      },
      {
        step: "03",
        title: {
          en: "Personal Guidance Session",
          gu: "વ્યક્તિગત માર્ગદર્શન",
          hi: "व्यक्तिगत मार्गदर्शन सत्र",
        },
        desc: {
          en: "Receive clear answers, timing outlook, and practical suggestions in English, Gujarati, or Hindi.",
          gu: "અંગ્રેજી, ગુજરાતી અથવા હિન્દીમાં તમારા પ્રશ્નોના સ્પષ્ટ જવાબ અને યોગ્ય માર્ગદર્શન મેળવો.",
          hi: "अंग्रेजी, गुजराती या हिंदी में अपने प्रश्नों के स्पष्ट उत्तर और व्यावहारिक मार्गदर्शन प्राप्त करें।",
        },
      },
    ],
    knowledgeEyebrow: { en: "Jyotish Education", gu: "જ્યોતિષ જ્ઞાન", hi: "ज्योतिष ज्ञान" },
    knowledgeTitle: {
      en: "Foundations of Vedic Astrology",
      gu: "વૈદિક જ્યોતિષના મૂળભૂત સિદ્ધાંતો",
      hi: "वैदिक ज्योतिष के आधारभूत सिद्धांत",
    },
    knowledgeSubtitle: {
      en: "Understand the pillars behind a genuine Kundli reading and explore educational articles.",
      gu: "સાચા કુંડળી વાંચન પાછળના શાસ્ત્રીય સ્તંભોને સમજો અને માહિતીપ્રદ લેખો વાંચો.",
      hi: "सच्चे कुंडली अध्ययन के आधारभूत स्तंभों को समझें और ज्ञानवर्धक लेख पढ़ें।",
    },
    knowledgePillars: [
      {
        title: { en: "12 Bhavas (Houses)", gu: "૧૨ ભાવ (ઘર)", hi: "12 भाव" },
        desc: {
          en: "Represent the twelve domains of human experience—self, wealth, family, education, relationships, career, and dharma.",
          gu: "માનવ જીવનના બાર ક્ષેત્રો—વ્યક્તિત્વ, ધન, પરિવાર, વિદ્યા, સંબંધો, કર્મ અને ધર્મનું પ્રતિનિધિત્વ કરે છે.",
          hi: "मानव जीवन के बारह क्षेत्रों—व्यक्तित्व, धन, परिवार, शिक्षा, संबंध, कर्म और धर्म का प्रतिनिधित्व करते हैं।",
        },
      },
      {
        title: { en: "Navagraha (9 Planets)", gu: "નવગ્રહ", hi: "नवग्रह" },
        desc: {
          en: "Surya, Chandra, Mangal, Budha, Guru, Shukra, Shani, Rahu, and Ketu act as indicators of timing and inclination.",
          gu: "સૂર્ય, ચંદ્ર, મંગળ, બુધ, ગુરુ, શુક્ર, શનિ, રાહુ અને કેતુ જીવનના સમય અને વલણના સૂચક છે.",
          hi: "सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु जीवन के समय और प्रवृत्तियों के संकेतक हैं।",
        },
      },
      {
        title: { en: "Vimshottari Dasha", gu: "વિંશોત્તરી દશા", hi: "विंशोत्तरी दशा" },
        desc: {
          en: "Maps planetary life chapters so you understand when a particular area of life awakens or requires patience.",
          gu: "જીવનના વિવિધ તબક્કાઓ દર્શાવે છે, જેનાથી ક્યારે પ્રયત્ન કરવો અને ક્યારે ધીરજ રાખવી તે સમજાય છે.",
          hi: "जीवन के विभिन्न ग्रह-चरणों को दर्शाता है, जिससे यह समझ आता है कि कब प्रयास करें और कब धैर्य रखें।",
        },
      },
    ],
    exploreArticles: {
      en: "Read Astrology Articles",
      gu: "જ્યોતિષ લેખો વાંચો",
      hi: "ज्योतिष लेख पढ़ें",
    },
    horoscopeEyebrow: { en: "Zodiac Insights", gu: "રાશિફળ ઝલક", hi: "राशिफल झलक" },
    horoscopeTitle: {
      en: "Daily, Weekly & Monthly Horoscope",
      gu: "દૈનિક, સાપ્તાહિક અને માસિક રાશિફળ",
      hi: "दैनिक, साप्ताहिक एवं मासिक राशिफल",
    },
    viewAllHoroscopes: {
      en: "Open Full Horoscope Hub",
      gu: "સંપૂર્ણ રાશિફળ જુઓ",
      hi: "संपूर्ण राशिफल देखें",
    },
    testimonialsEyebrow: { en: "Client Experience", gu: "ગ્રાહક અનુભવ", hi: "ग्राहक अनुभव" },
    testimonialsTitle: {
      en: "Trusted Personal Guidance",
      gu: "વિશ્વસનીય વ્યક્તિગત માર્ગદર્શન",
      hi: "विश्वसनीय व्यक्तिगत मार्गदर्शन",
    },
    testimonialsEmptyTitle: {
      en: "Private, Respectful & Authentic Consultations",
      gu: "ગોપનીય, આદરપૂર્ણ અને અધિકૃત પરામર્શ",
      hi: "गोपनीय, सम्मानजनक एवं प्रामाणिक परामर्श",
    },
    testimonialsEmptyBody: {
      en: "Every session is handled directly with personal attention and strict confidentiality. Have you already consulted with Rameshbhai Shastri? We welcome your genuine experience via WhatsApp or our Contact page.",
      gu: "દરેક પરામર્શ સંપૂર્ણ ગોપનીયતા અને વ્યક્તિગત ધ્યાન સાથે કરવામાં આવે છે. જો તમે રમેશભાઈ શાસ્ત્રીનો પરામર્શ લીધો હોય, તો વોટ્સએપ અથવા સંપર્ક પેજ દ્વારા તમારો સાચો અનુભવ અવશ્ય શેર કરો.",
      hi: "प्रत्येक परामर्श पूर्ण गोपनीयता और व्यक्तिगत ध्यान के साथ किया जाता है। यदि आपने रमेशभाई शास्त्री से परामर्श लिया है, तो कृपया व्हाट्सऐप या संपर्क पृष्ठ के माध्यम से अपना वास्तविक अनुभव साझा करें।",
    },
    faqEyebrow: { en: "Common Questions", gu: "સામાન્ય પ્રશ્નો", hi: "सामान्य प्रश्न" },
    faqTitle: {
      en: "Frequently Asked Questions",
      gu: "વારંવાર પૂછાતા પ્રશ્નો",
      hi: "अक्सर पूछे जाने वाले प्रश्न",
    },
    viewAllFaq: {
      en: "View All Questions",
      gu: "બધા પ્રશ્નો જુઓ",
      hi: "सभी प्रश्न देखें",
    },
    finalCtaTitle: {
      en: "Ready for Thoughtful Astrological Guidance?",
      gu: "તમારા જીવન માટે સ્પષ્ટ જ્યોતિષ માર્ગદર્શન મેળવવા તૈયાર છો?",
      hi: "क्या आप अपने जीवन के लिए सार्थक ज्योतिष मार्गदर्शन हेतु तैयार हैं?",
    },
    finalCtaSubtitle: {
      en: "Share your birth details to schedule a personalized consultation or enquire directly via WhatsApp.",
      gu: "વ્યક્તિગત પરામર્શ નક્કી કરવા માટે તમારી જન્મ વિગતો મોકલો અથવા વોટ્સએપ દ્વારા પૂછપરછ કરો.",
      hi: "व्यक्तिगत परामर्श निर्धारित करने के लिए अपना जन्म विवरण भेजें या व्हाट्सऐप के माध्यम से संपर्क करें।",
    },
  },
  services: {
    pageTitle: {
      en: "Astrology Services",
      gu: "જ્યોતિષ સેવાઓ",
      hi: "ज्योतिष सेवाएं",
    },
    pageSubtitle: {
      en: "Explore our comprehensive Vedic astrology, Kundli, Vastu, numerology, and remedial consultations.",
      gu: "વૈદિક જ્યોતિષ, કુંડળી, વાસ્તુ, અંકશાસ્ત્ર અને ગ્રહ શાંતિની વિવિધ પરામર્શ સેવાઓનું અન્વેષણ કરો.",
      hi: "वैदिक ज्योतिष, कुंडली, वास्तु, अंकशास्त्र और ग्रह शांति से जुड़ी सभी परामर्श सेवाओं का अन्वेषण करें।",
    },
    searchPlaceholder: {
      en: "Search services (e.g., Kundli, Marriage, Vastu)...",
      gu: "સેવા શોધો (દા.ત., કુંડળી, લગ્ન, વાસ્તુ)...",
      hi: "सेवा खोजें (जैसे कुंडली, विवाह, वास्तु)...",
    },
    allCategories: { en: "All Services", gu: "તમામ સેવાઓ", hi: "सभी सेवाएं" },
    categories: {
      kundli: { en: "Kundli & Life Charts", gu: "કુંડળી અને જીવન ચાર્ટ", hi: "कुंडली और जीवन चार्ट" },
      relationships: { en: "Marriage & Relationships", gu: "લગ્ન અને સંબંધો", hi: "विवाह और संबंध" },
      career_finance: { en: "Career, Business & Finance", gu: "કારકિર્દી, વ્યવસાય અને નાણાં", hi: "करियर, व्यापार और वित्त" },
      remedial: { en: "Dosha & Remedial Guidance", gu: "દોષ અને શાંતિ ઉપાય", hi: "दोष और शांति उपाय" },
      specialized: { en: "Vastu, Muhurat & Horoscopes", gu: "વાસ્તુ, મુહૂર્ત અને રાશિફળ", hi: "वास्तु, मुहूर्त और राशिफल" },
    },
    viewDetails: { en: "View Details", gu: "વિગત જુઓ", hi: "विवरण देखें" },
    bookThisService: { en: "Book This Service", gu: "આ સેવા બુક કરો", hi: "यह सेवा बुक करें" },
    whatsappEnquiry: { en: "Enquire on WhatsApp", gu: "વોટ્સએપ પર પૂછપરછ", hi: "व्हाट्सऐप पर पूछताछ करें" },
    whatIsCovered: { en: "What This Consultation Covers", gu: "આ પરામર્શમાં શું આવરી લેવાય છે", hi: "इस परामर्श में क्या शामिल है" },
    consultationInfo: { en: "Consultation Information", gu: "પરામર્શ સંબંધિત માહિતી", hi: "परामर्श संबंधी जानकारी" },
    formatLabel: { en: "Consultation Format", gu: "પરામર્શ સ્વરૂપ", hi: "परामर्श का स्वरूप" },
    requiredDetailsLabel: { en: "Helpful Details to Share", gu: "આપવાની જરૂરી વિગતો", hi: "साझा करने योग्य विवरण" },
    relatedServices: { en: "Related Services", gu: "સંબંધિત સેવાઓ", hi: "संबंधित सेवाएं" },
    backToServices: { en: "Back to All Services", gu: "તમામ સેવાઓ પર પાછા જાઓ", hi: "सभी सेवाओं पर वापस जाएं" },
    noResults: {
      en: "No services match your current filter. Try clearing the search.",
      gu: "તમારી શોધ મુજબ કોઈ સેવા મળી નથી. કૃપા કરીને અન્ય શબ્દથી શોધો.",
      hi: "आपकी खोज के अनुरूप कोई सेवा नहीं मिली। कृपया खोज बदलकर देखें।",
    },
    prelaunchNotice: {
      en: "Service availability and consultation schedules are confirmed individually upon enquiry.",
      gu: "સેવાની ઉપલબ્ધતા અને પરામર્શનો સમય પૂછપરછ બાદ વ્યક્તિગત રીતે નક્કી કરવામાં આવે છે.",
      hi: "सेवा की उपलब्धता और परामर्श का समय पूछताछ के बाद व्यक्तिगत रूप से सुनिश्चित किया जाता है।",
    },
  },
  booking: {
    pageTitle: { en: "Book an Appointment", gu: "પરામર્શ એપોઇન્ટમેન્ટ બુક કરો", hi: "परामर्श अपॉइंटमेंट बुक करें" },
    pageSubtitle: {
      en: "Provide your birth details and preferred consultation slot. Every field is validated for clarity before enquiry submission.",
      gu: "તમારી જન્મ વિગતો અને અનુકૂળ સમય જણાવો. સ્પષ્ટતા માટે તમામ વિગતો ચકાસવામાં આવે છે.",
      hi: "अपना जन्म विवरण और पसंदीदा समय दर्ज करें। स्पष्टता के लिए सभी विवरणों की जांच की जाती है।",
    },
    fields: {
      fullName: { en: "Full Name", gu: "પૂરું નામ", hi: "पूरा नाम" },
      mobileNumber: { en: "Mobile Number", gu: "મોબાઇલ નંબર", hi: "मोबाइल नंबर" },
      email: { en: "Email Address (Optional)", gu: "ઈમેઈલ સરનામું (વૈકલ્પિક)", hi: "ईमेल पता (वैकल्पिक)" },
      dateOfBirth: { en: "Date of Birth", gu: "જન્મ તારીખ", hi: "जन्म तिथि" },
      birthTime: { en: "Birth Time", gu: "જન્મ સમય", hi: "जन्म समय" },
      birthPlace: { en: "Birth Place (City, State/Country)", gu: "જન્મ સ્થળ (શહેર, રાજ્ય/દેશ)", hi: "जन्म स्थान (शहर, राज्य/देश)" },
      consultationService: { en: "Consultation Service", gu: "પરામર્શ સેવા", hi: "परामर्श सेवा" },
      preferredDate: { en: "Preferred Consultation Date", gu: "પસંદગીની તારીખ", hi: "पसंदीदा परामर्श तिथि" },
      preferredTime: { en: "Preferred Time Slot", gu: "પસંદગીનો સમય", hi: "पसंदीदा समय स्लॉट" },
      message: { en: "Message / Specific Question", gu: "સંદેશ / મુખ્ય પ્રશ્ન", hi: "संदेश / मुख्य प्रश्न" },
    },
    placeholders: {
      fullName: { en: "Enter your full name", gu: "તમારું પૂરું નામ લખો", hi: "अपना पूरा नाम लिखें" },
      mobileNumber: { en: "e.g. +91 9876543210 or 10-digit number", gu: "દા.ત. +91 9876543210 અથવા ૧૦ અંકનો નંબર", hi: "जैसे +91 9876543210 या 10 अंकों का नंबर" },
      email: { en: "you@example.com", gu: "you@example.com", hi: "you@example.com" },
      birthTime: { en: "e.g. 07:35 AM (or Approximate)", gu: "દા.ત. સવારે ૦૭:૩૫ (અથવા અંદાજિત)", hi: "जैसे सुबह 07:35 (या अनुमानित)" },
      birthPlace: { en: "e.g. Ahmedabad, Gujarat", gu: "દા.ત. અમદાવાદ, ગુજરાત", hi: "जैसे अहमदाबाद, गुजरात" },
      selectService: { en: "Select a consultation service", gu: "પરામર્શ સેવા પસંદ કરો", hi: "परामर्श सेवा चुनें" },
      selectTime: { en: "Select preferred slot", gu: "સમય પસંદ કરો", hi: "पसंदीदा समय चुनें" },
      message: {
        en: "Share your questions, marriage/career context, or whether your birth time is approximate...",
        gu: "તમારા પ્રશ્નો, લગ્ન/કારકિર્દીની વિગત અથવા જન્મ સમય અંદાજિત છે કે કેમ તે જણાવો...",
        hi: "अपने प्रश्न, विवाह/करियर संदर्भ या जन्म समय अनुमानित होने की जानकारी लिखें...",
      },
    },
    timeSlots: [
      { value: "morning", label: { en: "Morning (09:30 AM – 12:30 PM)", gu: "સવાર (૦૯:૩૦ – ૧૨:૩૦)", hi: "सुबह (09:30 AM – 12:30 PM)" } },
      { value: "afternoon", label: { en: "Afternoon (02:00 PM – 05:00 PM)", gu: "બપોર (૦૨:૦૦ – ૦૫:૦૦)", hi: "दोपहर (02:00 PM – 05:00 PM)" } },
      { value: "evening", label: { en: "Evening (05:30 PM – 08:30 PM)", gu: "સાંજ (૦૫:૩૦ – ૦૮:૩૦)", hi: "शाम (05:30 PM – 08:30 PM)" } },
      { value: "flexible", label: { en: "Flexible / Discuss on WhatsApp", gu: "લવચીક / વોટ્સએપ પર નક્કી કરવું", hi: "लचीला / व्हाट्सऐप पर तय करें" } },
    ],
    submitBtn: { en: "Prepare Consultation Request", gu: "પરામર્શ વિનંતી તૈયાર કરો", hi: "परामर्श अनुरोध तैयार करें" },
    submittingBtn: { en: "Validating Request...", gu: "વિગતો ચકાસાઈ રહી છે...", hi: "विवरण जांचा जा रहा है..." },
    whatsappSendBtn: { en: "Send Enquiry via WhatsApp", gu: "વોટ્સએપ દ્વારા મોકલો", hi: "व्हाट्सऐप से भेजें" },
    copySummaryBtn: { en: "Copy Enquiry Summary", gu: "વિગત કોપી કરો", hi: "सारांश कॉपी करें" },
    copiedText: { en: "Copied!", gu: "કોપી થયું!", hi: "कॉपी हो गया!" },
    resetBtn: { en: "Edit or New Request", gu: "સુધારો અથવા નવી વિનંતી", hi: "संपादित करें या नया अनुरोध" },
    validation: {
      fullNameRequired: { en: "Please enter your full name (at least 2 characters).", gu: "કૃપા કરીને તમારું પૂરું નામ લખો (ઓછામાં ઓછા ૨ અક્ષર).", hi: "कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।" },
      mobileRequired: { en: "Please enter your mobile number.", gu: "કૃપા કરીને તમારો મોબાઇલ નંબર લખો.", hi: "कृपया अपना मोबाइल नंबर दर्ज करें।" },
      mobileInvalid: { en: "Enter a valid 10 to 15 digit mobile number (e.g. +91 9876543210).", gu: "માન્ય ૧૦ થી ૧૫ અંકનો મોબાઇલ નંબર દાખલ કરો.", hi: "मान्य 10 से 15 अंकों का मोबाइल नंबर दर्ज करें।" },
      emailInvalid: { en: "Please enter a valid email address or leave it blank.", gu: "માન્ય ઈમેઈલ સરનામું દાખલ કરો અથવા ખાલી રાખો.", hi: "कृपया मान्य ईमेल पता दर्ज करें या खाली छोड़ दें।" },
      dobRequired: { en: "Please select your date of birth.", gu: "કૃપા કરીને જન્મ તારીખ પસંદ કરો.", hi: "कृपया जन्म तिथि चुनें।" },
      dobFuture: { en: "Date of birth cannot be in the future.", gu: "જન્મ તારીખ ભવિષ્યની હોઈ શકે નહીં.", hi: "जन्म तिथि भविष्य की नहीं हो सकती।" },
      birthTimeRequired: { en: "Please enter your birth time (or note 'Approximate').", gu: "કૃપા કરીને જન્મ સમય લખો (અથવા 'અંદાજિત' લખો).", hi: "कृपया जन्म समय दर्ज करें (या 'अनुमानित' लिखें)।" },
      birthPlaceRequired: { en: "Please enter your birth place (city).", gu: "કૃપા કરીને જન્મ સ્થળ (શહેર) લખો.", hi: "कृपया जन्म स्थान (शहर) दर्ज करें।" },
      serviceRequired: { en: "Please choose a consultation service.", gu: "કૃપા કરીને પરામર્શ સેવા પસંદ કરો.", hi: "कृपया एक परामर्श सेवा चुनें।" },
      preferredDateRequired: { en: "Please select a preferred consultation date.", gu: "કૃપા કરીને પસંદગીની તારીખ પસંદ કરો.", hi: "कृपया पसंदीदा परामर्श तिथि चुनें।" },
      preferredDatePast: { en: "Preferred consultation date cannot be in the past.", gu: "પસંદગીની તારીખ વીતી ગયેલી હોઈ શકે નહીં.", hi: "पसंदीदा तिथि बीते हुए कल की नहीं हो सकती।" },
      preferredTimeRequired: { en: "Please select a preferred time slot.", gu: "કૃપા કરીને પસંદગીનો સમય પસંદ કરો.", hi: "कृपया पसंदीदा समय स्लॉट चुनें।" },
      messageRequired: { en: "Please briefly describe your question (at least 10 characters).", gu: "કૃપા કરીને તમારો પ્રશ્ન ટૂંકમાં લખો (ઓછામાં ઓછા ૧૦ અક્ષર).", hi: "कृपया अपना प्रश्न संक्षेप में लिखें (कम से कम 10 अक्षर)।" },
    },
    previewBannerTitle: {
      en: "Consultation Request Recorded — Awaiting Schedule Confirmation",
      gu: "પરામર્શ વિનંતી નોંધાઈ ગઈ છે — સમય પુષ્ટિ બાકી",
      hi: "परामर्श अनुरोध सहेजा गया — समय पुष्टि प्रतीक्षित",
    },
    previewBannerHonest: {
      en: "Your validated consultation details have been saved in our database with status PENDING. Final appointment confirmation happens after Rameshbhai Shastri reviews your requested date and time.",
      gu: "તમારી ચકાસાયેલી પરામર્શ વિગતો અમારા ડેટાબેઝમાં PENDING સ્થિતિ સાથે સુરક્ષિત રીતે નોંધાઈ ગઈ છે. રમેશભાઈ શાસ્ત્રી દ્વારા સમયની સમીક્ષા બાદ અંતિમ પુષ્ટિ થશે.",
      hi: "आपका सत्यापित परामर्श विवरण हमारे डेटाबेस में PENDING स्थिति के साथ सुरक्षित रूप से सहेजा गया है। रमेशभाई शास्त्री द्वारा समय की समीक्षा के बाद अंतिम पुष्टि की जाएगी।",
    },
    referenceIdLabel: {
      en: "Reference ID",
      gu: "સંદર્ભ ક્રમાંક (Reference ID)",
      hi: "संदर्भ क्रमांक (Reference ID)",
    },
    configuredBannerTitle: {
      en: "Request Recorded — Send via WhatsApp for Faster Coordination",
      gu: "વિનંતી નોંધાઈ — ઝડપી સંકલન માટે વોટ્સએપ પર મોકલો",
      hi: "अनुरोध सहेजा गया — त्वरित समन्वय के लिए व्हाट्सऐप से भेजें",
    },
    configuredBannerDesc: {
      en: "Your enquiry is saved in our database. Click below to also share your reference summary directly on Rameshbhai Shastri's WhatsApp. Slot confirmation happens after response.",
      gu: "તમારી વિનંતી અમારા ડેટાબેઝમાં સાચવવામાં આવી છે. નીચે ક્લિક કરીને તમારો સંદર્ભ સારાંશ રમેશભાઈ શાસ્ત્રીના વોટ્સએપ પર પણ મોકલી શકો છો.",
      hi: "आपका अनुरोध हमारे डेटाबेस में सहेजा गया है। आप नीचे क्लिक करके अपना संदर्भ सारांश सीधे रमेशभाई शास्त्री के व्हाट्सऐप पर भी साझा कर सकते हैं।",
    },
    whatsappNotConfiguredNote: {
      en: "WhatsApp number is not yet configured in central site settings (WHATSAPP_NUMBER = \"ADD_NUMBER_HERE\"). Once updated, the button below launches WhatsApp with your pre-filled details automatically.",
      gu: "કેન્દ્રીય સેટિંગ્સમાં વોટ્સએપ નંબર હજુ ઉમેરાયો નથી (WHATSAPP_NUMBER = \"ADD_NUMBER_HERE\"). નંબર ઉમેરાયા બાદ આ બટન સીધું વોટ્સએપ ખોલશે.",
      hi: "केंद्रीय सेटिंग्स में व्हाट्सऐप नंबर अभी सेट नहीं किया गया है (WHATSAPP_NUMBER = \"ADD_NUMBER_HERE\")। नंबर जुड़ने के बाद यह बटन स्वतः व्हाट्सऐप खोलेगा।",
    },
  },
  horoscope: {
    pageTitle: { en: "Daily, Weekly & Monthly Horoscope", gu: "દૈનિક, સાપ્તાહિક અને માસિક રાશિફળ", hi: "दैनिक, साप्ताहिक एवं मासिक राशिफल" },
    pageSubtitle: {
      en: "Select your Moon or Rising sign (Rashi) to explore general planetary themes across daily, weekly, and monthly horizons.",
      gu: "તમારી ચંદ્ર રાશિ અથવા લગ્ન પસંદ કરીને દૈનિક, સાપ્તાહિક અને માસિક રાશિફળની ઝલક જુઓ.",
      hi: "अपनी चंद्र राशि या लग्न चुनकर दैनिक, साप्ताहिक और मासिक राशिफल की सामान्य झलक देखें।",
    },
    demoBadge: {
      en: "General Moon-Sign (Rashi) Guidance",
      gu: "સામાન્ય ચંદ્ર રાશિ માર્ગદર્શન",
      hi: "सामान्य चंद्र राशि मार्गदर्शन",
    },
    demoDisclaimer: {
      en: "These readings reflect broad planetary themes by Moon or Rising sign (Rashi). Because every Janma Kundli is unique, book an individual consultation for decisions on marriage, career, or timing.",
      gu: "આ ફળાદેશ ચંદ્ર રાશિ કે લગ્ન મુજબ સામાન્ય ગ્રહગતિ દર્શાવે છે. દરેક જન્મકુંડળી અલગ હોવાથી લગ્ન, કારકિર્દી કે શુભ સમયના નિર્ણય માટે વ્યક્તિગત પરામર્શ મેળવો.",
      hi: "यह राशिफल चंद्र राशि या लग्न के आधार पर सामान्य ग्रह संकेतों को दर्शाता है। प्रत्येक जन्म कुंडली विशिष्ट होती है, अतः विवाह, करियर या शुभ समय के सटीक निर्णय हेतु व्यक्तिगत परामर्श लें।",
    },
    periods: {
      daily: { en: "Daily", gu: "દૈનિક", hi: "दैनिक" },
      weekly: { en: "Weekly", gu: "સાપ્તાહિક", hi: "साप्ताहिक" },
      monthly: { en: "Monthly", gu: "માસિક", hi: "मासिक" },
    },
    labels: {
      element: { en: "Element", gu: "તત્વ", hi: "तत्व" },
      rulingPlanet: { en: "Ruling Planet", gu: "સ્વામી ગ્રહ", hi: "स्वामी ग्रह" },
      overview: { en: "General Outlook", gu: "સામાન્ય ફળાદેશ", hi: "सामान्य दृष्टिकोण" },
      loveAndFamily: { en: "Love & Family", gu: "પ્રેમ અને પરિવાર", hi: "प्रेम एवं परिवार" },
      careerAndFinance: { en: "Career & Finance", gu: "કારકિર્દી અને નાણાં", hi: "करियर एवं वित्त" },
      mindfulness: { en: "Mindfulness & Reflection", gu: "સાવચેતી અને ચિંતન", hi: "सजगता एवं चिंतन" },
      readSign: { en: "Read Horoscope", gu: "રાશિફળ વાંચો", hi: "राशिफल पढ़ें" },
      allSigns: { en: "All 12 Zodiac Signs", gu: "તમામ ૧૨ રાશિઓ", hi: "सभी 12 राशियां" },
    },
  },
  blog: {
    pageTitle: { en: "Blog & Astrology Articles", gu: "જ્યોતિષ લેખો અને માર્ગદર્શિકા", hi: "ब्लॉग एवं ज्योतिष लेख" },
    pageSubtitle: {
      en: "Educational essays on Vedic Kundli principles, zodiac archetypes, and thoughtful spiritual perspectives.",
      gu: "વૈદિક કુંડળીના સિદ્ધાંતો, રાશિ માર્ગદર્શિકા અને આધ્યાત્મિક સમજણ પર આધારિત શૈક્ષણિક લેખો.",
      hi: "वैदिक कुंडली के सिद्धांतों, राशि मार्गदर्शिकाओं और आध्यात्मिक समझ पर आधारित शैक्षणिक लेख।",
    },
    demoNotice: {
      en: "Educational Essays on Vedic Jyotish, Kundli Study, Zodiac Elements & Spiritual Clarity.",
      gu: "વૈદિક જ્યોતિષ, કુંડળી અભ્યાસ, રાશિ તત્વો અને આધ્યાત્મિક સ્પષ્ટતા પર શૈક્ષણિક લેખો.",
      hi: "वैदिक ज्योतिष, कुंडली अध्ययन, राशि तत्वों और आध्यात्मिक स्पष्टता पर ज्ञानवर्धक लेख।",
    },
    categories: {
      all: { en: "All Topics", gu: "તમામ વિષયો", hi: "सभी विषय" },
      astrology_articles: { en: "Astrology Articles", gu: "જ્યોતિષ લેખો", hi: "ज्योतिष लेख" },
      zodiac_guides: { en: "Zodiac Guides", gu: "રાશિ માર્ગદર્શિકા", hi: "राशि मार्गदर्शिका" },
      kundli_education: { en: "Kundli Education", gu: "કુંડળી શિક્ષણ", hi: "कुंडली शिक्षा" },
      spiritual_knowledge: { en: "Spiritual Knowledge", gu: "આધ્યાત્મિક જ્ઞાન", hi: "आध्यात्मिक ज्ञान" },
    },
    minRead: { en: "min read", gu: "મિનિટ વાંચન", hi: "मिनट पठन" },
    readArticle: { en: "Read Article", gu: "લેખ વાંચો", hi: "लेख पढ़ें" },
    keyTakeaways: { en: "Key Takeaways", gu: "મુખ્ય મુદ્દાઓ", hi: "मुख्य बिंदु" },
    backToBlog: { en: "Back to All Articles", gu: "તમામ લેખો પર પાછા જાઓ", hi: "सभी लेखों पर वापस जाएं" },
  },
  contact: {
    pageTitle: { en: "Contact Us", gu: "સંપર્ક કરો", hi: "संपर्क करें" },
    pageSubtitle: {
      en: "Reach out for consultation enquiries, scheduling questions, or WhatsApp guidance.",
      gu: "પરામર્શ પૂછપરછ, સમયની ઉપલબ્ધતા અથવા વોટ્સએપ માર્ગદર્શન માટે સંપર્ક કરો.",
      hi: "परामर्श पूछताछ, समय उपलब्धता या व्हाट्सऐप मार्गदर्शन के लिए संपर्क करें।",
    },
    channelsTitle: { en: "Consultation Channels", gu: "સંપર્ક માધ્યમો", hi: "संपर्क माध्यम" },
    whatsappLabel: { en: "WhatsApp & Phone", gu: "વોટ્સએપ અને ફોન", hi: "व्हाट्सऐप एवं फोन" },
    phoneLabel: { en: "Direct Call", gu: "ફોન નંબર", hi: "सीधा कॉल" },
    languagesLabel: { en: "Consultation Languages", gu: "પરામર્શ ભાષાઓ", hi: "परामर्श भाषाएं" },
    languagesValue: { en: "English · ગુજરાતી · हिन्दी", gu: "English · ગુજરાતી · हिन्दी", hi: "English · ગુજરાતી · हिन्दी" },
    emailLabel: { en: "Email", gu: "ઈમેઈલ", hi: "ईमेल" },
    locationLabel: { en: "Consultation Chamber", gu: "પરામર્શ સ્થળ", hi: "परामर्श स्थान" },
    hoursLabel: { en: "Consultation Hours", gu: "પરામર્શ સમય", hi: "परामर्श समय" },
    toBeUpdated: {
      en: "To be updated before launch (configured centrally)",
      gu: "લોન્ચ પહેલાં ઉમેરવામાં આવશે",
      hi: "लॉन्च से पहले अद्यतन किया जाएगा",
    },
    formTitle: { en: "Send an Enquiry", gu: "પૂછપરછ મોકલો", hi: "संदेश भेजें" },
    sendBtn: { en: "Prepare Contact Message", gu: "સંદેશ તૈયાર કરો", hi: "संदेश तैयार करें" },
  },
  footer: {
    aboutText: {
      en: "Dedicated to authentic Vedic Jyotish guidance, Kundli analysis, and calm, confidential counsel for life's meaningful decisions.",
      gu: "અધિકૃત વૈદિક જ્યોતિષ માર્ગદર્શન, કુંડળી વિશ્લેષણ અને જીવનના મહત્ત્વપૂર્ણ નિર્ણયો માટે ગોપનીય પરામર્શને સમર્પિત.",
      hi: "प्रामाणिक वैदिक ज्योतिष मार्गदर्शन, कुंडली विश्लेषण और जीवन के महत्वपूर्ण निर्णयों हेतु गोपनीय परामर्श को समर्पित।",
    },
    quickLinks: { en: "Navigation", gu: "મુખ્ય લિંક્સ", hi: "मुख्य लिंक" },
    popularServices: { en: "Key Services", gu: "મુખ્ય સેવાઓ", hi: "प्रमुख सेवाएं" },
    legalLinks: { en: "Policies & Legal", gu: "નીતિ અને શરતો", hi: "नीति एवं नियम" },
    privacy: { en: "Privacy Policy", gu: "ગોપનીયતા નીતિ", hi: "गोपनीयता नीति" },
    terms: { en: "Terms & Conditions", gu: "નિયમો અને શરતો", hi: "नियम एवं शर्तें" },
    disclaimer: { en: "Disclaimer", gu: "અસ્વીકરણ (Disclaimer)", hi: "अस्वीकरण (Disclaimer)" },
    copyright: {
      en: "Rameshbhai Shastri. All rights reserved.",
      gu: "રમેશભાઈ શાસ્ત્રી. સર્વ હક્ક અનામત.",
      hi: "रमेशभाई शास्त्री। सर्वाधिकार सुरक्षित।",
    },
    ethicalNote: {
      en: "Astrology is an advisory spiritual and traditional discipline, not a substitute for medical, legal, or licensed financial counsel.",
      gu: "જ્યોતિષ એ પરંપરાગત માર્ગદર્શન શાસ્ત્ર છે, તે તબીબી, કાનૂની કે નાણાકીય સલાહનો વિકલ્પ નથી.",
      hi: "ज्योतिष एक पारंपरिक मार्गदर्शन विद्या है, यह चिकित्सीय, कानूनी या वित्तीय सलाह का विकल्प नहीं है।",
    },
  },
  common: {
    close: { en: "Close", gu: "બંધ કરો", hi: "बंद करें" },
    loading: { en: "Loading...", gu: "લોડ થઈ રહ્યું છે...", hi: "लोड हो रहा है..." },
    whatsappFloatTitle: {
      en: "WhatsApp Consultation",
      gu: "વોટ્સએપ પરામર્શ",
      hi: "व्हाट्सऐप परामर्श",
    },
    whatsappNotSetModalTitle: {
      en: "WhatsApp Number Pending Configuration",
      gu: "વોટ્સએપ નંબર ઉમેરવાનો બાકી છે",
      hi: "व्हाट्सऐप नंबर सेट करना शेष है",
    },
    whatsappNotSetModalBody: {
      en: "The business WhatsApp number is currently set to placeholder \"ADD_NUMBER_HERE\" in the central configuration file. Your pre-filled enquiry message is ready below—you can copy it or proceed to the Appointment Booking page.",
      gu: "કેન્દ્રીય રૂપરેખાંકન ફાઇલમાં વોટ્સએપ નંબર હજુ \"ADD_NUMBER_HERE\" તરીકે છે. તમારો પૂર્વ-તૈયાર સંદેશ નીચે મુજબ છે—તમે તેને કોપી કરી શકો છો અથવા એપોઇન્ટમેન્ટ પેજ પર જઈ શકો છો.",
      hi: "केंद्रीय कॉन्फ़िगरेशन फ़ाइल में व्हाट्सऐप नंबर अभी \"ADD_NUMBER_HERE\" के रूप में सेट है। आपका पूर्व-तैयार संदेश नीचे उपलब्ध है—आप इसे कॉपी कर सकते हैं या अपॉइंटमेंट पेज पर जा सकते हैं।",
    },
    goToBooking: { en: "Open Booking Form", gu: "બુકિંગ ફોર્મ ખોલો", hi: "बुकिंग फॉर्म खोलें" },
  },
} as const;
