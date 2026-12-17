import type { AstrologyService } from "@/types";

const STANDARD_BIRTH_DETAILS = {
  en: ["Full Name", "Date of Birth", "Exact or Approximate Birth Time", "Birth City & Country"],
  gu: ["પૂરું નામ", "જન્મ તારીખ", "ચોક્કસ અથવા અંદાજિત જન્મ સમય", "જન્મ સ્થળ (શહેર અને દેશ)"],
  hi: ["पूरा नाम", "जन्म तिथि", "सटीक या अनुमानित जन्म समय", "जन्म शहर एवं देश"],
};

const MATCHING_DETAILS = {
  en: ["Birth Date, Time & Place of Both Partners", "Specific Marriage or Timeline Questions"],
  gu: ["બંને પાત્રોની જન્મ તારીખ, સમય અને સ્થળ", "લગ્ન કે સમયમર્યાદા સંબંધિત પ્રશ્નો"],
  hi: ["दोनों पक्षों की जन्म तिथि, समय एवं स्थान", "विवाह या समय-सीमा से जुड़े मुख्य प्रश्न"],
};

const STANDARD_FORMAT = {
  en: "Private 1-on-1 Consultation (In-Person or Phone / WhatsApp upon scheduling)",
  gu: "વ્યક્તિગત ૧-થી-૧ પરામર્શ (સમય નક્કી થયા મુજબ રૂબરૂ અથવા ફોન / વોટ્સએપ)",
  hi: "व्यक्तिगत 1-से-1 परामर्श (निर्धारित समय अनुसार प्रत्यक्ष या फोन / व्हाट्सऐप)",
};

const STANDARD_NOTE = {
  en: "Guidance is advisory and personalized to your chart; no unnecessary rituals or fear-based claims.",
  gu: "માર્ગદર્શન તમારી કુંડળી અનુસાર વ્યક્તિગત અને સલાહકારી છે; કોઈ અકારણ ભય કે અતિશયોક્તિ નહીં.",
  hi: "यह मार्गदर्शन आपकी कुंडली के अनुसार व्यक्तिगत एवं परामर्शात्मक है; कोई भय-आधारित दावा नहीं।",
};

export const ASTROLOGY_SERVICES: AstrologyService[] = [
  {
    slug: "kundli-analysis",
    category: "kundli",
    icon: "kundli",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Kundli Analysis",
      gu: "કુંડળી વિશ્લેષણ",
      hi: "कुंडली विश्लेषण",
    },
    shortDescription: {
      en: "Comprehensive Vedic Janma Kundli examination covering Lagna, planetary strengths, Nakshatras, and Dasha cycles.",
      gu: "લગ્ન, ગ્રહબળ, નક્ષત્ર અને દશા ચક્રને આવરી લેતું સંપૂર્ણ વૈદિક જન્મકુંડળી વિશ્લેષણ.",
      hi: "लग्न, ग्रह बल, नक्षत्र और दशा चक्र का संपूर्ण वैदिक जन्म कुंडली विश्लेषण।",
    },
    fullDescription: {
      en: [
        "Janma Kundli is the foundational cosmic blueprint recorded at the exact time and place of your birth. In this comprehensive consultation, Rameshbhai Shastri evaluates your Lagna (Ascendant), Moon sign, planetary dignities, aspects, and house lordships.",
        "Rather than isolated placements, the entire chart is synthesized alongside your running Vimshottari Dasha and current planetary transits to illuminate life strengths, recurring patterns, and upcoming opportunities.",
      ],
      gu: [
        "જન્મકુંડળી તમારા જન્મના ચોક્કસ સમય અને સ્થળ પર આધારિત જીવનનો મૂળ નકશો છે. આ સંપૂર્ણ પરામર્શમાં રમેશભાઈ શાસ્ત્રી લગ્ન, ચંદ્ર રાશિ, ગ્રહોની સ્થિતિ, દ્રષ્ટિ અને ભાવ સ્વામીઓનો ઊંડો અભ્યાસ કરે છે.",
        "માત્ર એકલા ગ્રહોને બદલે સંપૂર્ણ કુંડળીનું વિંશોત્તરી દશા અને વર્તમાન ગોચર સાથે સંકલન કરીને જીવનની શક્તિઓ અને આવનારી તકો અંગે સ્પષ્ટ સમજ આપવામાં આવે છે.",
      ],
      hi: [
        "जन्म कुंडली आपके जन्म के सटीक समय और स्थान पर आधारित जीवन का मूल मानचित्र है। इस विस्तृत परामर्श में रमेशभाई शास्त्री लग्न, चंद्र राशि, ग्रह बल, दृष्टि और भाव स्वामियों का गहन मूल्यांकन करते हैं।",
        "केवल अलग-अलग ग्रहों के बजाय संपूर्ण कुंडली का विंशोत्तरी दशा और वर्तमान गोचर के साथ समन्वय कर आपके जीवन की शक्तियों और आने वाले अवसरों पर स्पष्ट प्रकाश डाला जाता है।",
      ],
    },
    focusAreas: {
      en: ["Lagna & Navamsa (D-9) alignment", "Planetary Yogas & house strength", "Vimshottari Mahadasha & Antardasha", "Core life themes & practical remedies"],
      gu: ["લગ્ન અને નવાંશ (D-9) સમન્વય", "ગ્રહ યોગો અને ભાવ બળ", "વિંશોત્તરી મહાદશા અને અંતર્દશા", "જીવનના મુખ્ય વિષયો અને સરળ ઉપાયો"],
      hi: ["लग्न और नवांश (D-9) संतुलन", "ग्रह योग एवं भाव बल", "विंशोत्तरी महादशा और अंतर्दशा", "जीवन के मुख्य विषय एवं सरल उपाय"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "birth-chart-reading",
    category: "kundli",
    icon: "birth_chart",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Birth Chart Reading",
      gu: "જન્મ ચાર્ટ વાંચન",
      hi: "जन्म चार्ट अध्ययन",
    },
    shortDescription: {
      en: "In-depth interpretation of your twelve houses, Nakshatra pada, and natural temperament for self-understanding.",
      gu: "આત્મ-સમજણ માટે બાર ભાવ, નક્ષત્ર પદ અને સ્વભાવનું ઊંડાણપૂર્વકનું વાંચન.",
      hi: "आत्म-बोध के लिए बारह भावों, नक्षत्र चरण और स्वाभाविक प्रवृत्तियों का गहन अध्ययन।",
    },
    fullDescription: {
      en: [
        "A Birth Chart Reading translates classical Jyotish symbolism into accessible, modern clarity. It helps you understand your innate inclinations, decision-making style, emotional resilience, and natural aptitudes.",
        "This session is ideal for individuals seeking a clear overview of their natal chart before making significant personal or professional commitments.",
      ],
      gu: [
        "જન્મ ચાર્ટ વાંચન શાસ્ત્રીય જ્યોતિષને સરળ અને વ્યવહારુ સમજમાં રૂપાંતરિત કરે છે. તે તમને તમારી જન્મજાત ક્ષમતાઓ, નિર્ણય શૈલી અને ભાવનાત્મક સંતુલનને સમજવામાં મદદ કરે છે.",
        "જીવનના મહત્ત્વપૂર્ણ અંગત કે વ્યાવસાયિક નિર્ણયો લેતા પહેલાં સ્પષ્ટ દિશા મેળવવા માંગતા લોકો માટે આ સત્ર અત્યંત ઉપયોગી છે.",
      ],
      hi: [
        "जन्म चार्ट अध्ययन शास्त्रीय ज्योतिषीय संकेतों को सरल और व्यावहारिक स्पष्टता में प्रस्तुत करता है। यह आपकी जन्मजात क्षमताओं, निर्णय शैली और भावनात्मक संतुलन को समझने में सहायक है।",
        "महत्वपूर्ण व्यक्तिगत या व्यावसायिक निर्णय लेने से पहले अपने मूल स्वभाव और दिशा को समझने के लिए यह सत्र अत्यंत उपयोगी है।",
      ],
    },
    focusAreas: {
      en: ["12-house life map overview", "Janma Nakshatra & Moon temperament", "Strengths & growth areas", "Timing of upcoming chart chapters"],
      gu: ["૧૨ ભાવોનું જીવન ચિત્ર", "જન્મ નક્ષત્ર અને ચંદ્ર સ્વભાવ", "ક્ષમતાઓ અને સુધારાના ક્ષેત્રો", "આગામી સમયની રૂપરેખા"],
      hi: ["12 भावों का जीवन मानचित्र", "जन्म नक्षत्र एवं चंद्र स्वभाव", "शक्तियां एवं विकास के क्षेत्र", "आगामी समय-चक्र की रूपरेखा"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "horoscope-prediction",
    category: "kundli",
    icon: "horoscope",
    confirmedByBusiness: true,
    title: {
      en: "Horoscope Prediction",
      gu: "વર્ષફળ અને ભવિષ્યકથન",
      hi: "वर्षफल एवं भविष्य कथन",
    },
    shortDescription: {
      en: "Yearly Varshaphal and personalized planetary forecast highlighting favorable phases and periods needing care.",
      gu: "શુભ તબક્કાઓ અને સાવચેતી માંગતા સમયને દર્શાવતું વ્યક્તિગત વર્ષફળ અને ફળાદેશ.",
      hi: "शुभ चरणों और सावधानी वाले समय को दर्शाने वाला व्यक्तिगत वर्षफल एवं फलादेश।",
    },
    fullDescription: {
      en: [
        "Unlike generic newspaper forecasts, personalized Horoscope Prediction combines your Varshaphal (solar return), active Dasha periods, and major outer-planet transits.",
        "You gain practical foresight into the months ahead—when to initiate new plans, consolidate resources, or prioritize health and calm.",
      ],
      gu: [
        "સામાન્ય રાશિફળથી વિપરીત, વ્યક્તિગત વર્ષફળમાં તમારા સૂર્ય પ્રવેશ, ચાલુ દશા અને મુખ્ય ગ્રહ ગોચરનો સમાવેશ થાય છે.",
        "આનાથી આવનારા મહિનાઓમાં ક્યારે નવી શરૂઆત કરવી, ક્યારે સ્થિરતા જાળવવી અને ક્યારે સ્વાસ્થ્ય પર ધ્યાન આપવું તેની સ્પષ્ટ સમજ મળે છે.",
      ],
      hi: [
        "सामान्य राशिफल से भिन्न, व्यक्तिगत भविष्य कथन में आपके वर्षफल (सूर्य प्रवेश), सक्रिय दशा और प्रमुख ग्रह गोचर को सम्मिलित किया जाता है।",
        "इससे आने वाले महीनों में नई योजनाएं आरंभ करने, संसाधनों को संभालने और स्वास्थ्य पर ध्यान देने का स्पष्ट दृष्टिकोण प्राप्त होता है।",
      ],
    },
    focusAreas: {
      en: ["Annual Varshaphal overview", "Quarter-by-quarter timing highlights", "Favorable vs. cautious windows", "Aligning effort with planetary rhythm"],
      gu: ["વાર્ષિક વર્ષફળ સારાંશ", "ત્રિમાસિક સમય વિશ્લેષણ", "અનુકૂળ અને સાવચેતીના ગાળા", "ગ્રહગતિ સાથે પ્રયત્નોનો સમન્વય"],
      hi: ["वार्षिक वर्षफल सारांश", "तिमाही समय विश्लेषण", "अनुकूल बनाम सावधानी के चरण", "ग्रह गति के साथ प्रयासों का तालमेल"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "marriage-astrology",
    category: "relationships",
    icon: "marriage",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Marriage Astrology",
      gu: "લગ્ન જ્યોતિષ",
      hi: "विवाह ज्योतिष",
    },
    shortDescription: {
      en: "Thoughtful study of marriage timing, 7th house dynamics, partner harmony, and long-term domestic stability.",
      gu: "લગ્નનો સમય, સપ્તમ ભાવ, જીવનસાથી સાથે સુમેળ અને દામ્પત્ય સુખનું ઊંડાણપૂર્વક વિશ્લેષણ.",
      hi: "विवाह के समय, सप्तम भाव, जीवनसाथी से सामंजस्य और दांपत्य सुख का गहन विश्लेषण।",
    },
    fullDescription: {
      en: [
        "Marriage is a sacred partnership shaped by emotional maturity, timing, and mutual understanding. This consultation studies the 7th house, Venus/Jupiter strength, Navamsa (D-9) chart, and relevant Dashas.",
        "Whether you are exploring marriage timing, overcoming delays, or seeking harmony within married life, guidance is offered with dignity and respect.",
      ],
      gu: [
        "લગ્ન એ ભાવનાત્મક પરિપક્વતા, યોગ્ય સમય અને પરસ્પર સમજણનો પવિત્ર સંબંધ છે. આ પરામર્શમાં સપ્તમ ભાવ, શુક્ર-ગુરુનું બળ, નવાંશ કુંડળી અને દશાઓનો અભ્યાસ થાય છે.",
        "લગ્નના યોગ, વિલંબના કારણો અથવા દામ્પત્ય જીવનમાં સુમેળ વધારવા માટે સંયમિત અને આદરપૂર્ણ માર્ગદર્શન આપવામાં આવે છે.",
      ],
      hi: [
        "विवाह भावनात्मक परिपक्वता, उचित समय और पारस्परिक समझ पर आधारित एक पावन संबंध है। इस परामर्श में सप्तम भाव, शुक्र-गुरु की स्थिति, नवांश (D-9) और दशाओं का अध्ययन किया जाता है।",
        "चाहे विवाह के समय, विलंब के कारणों या वैवाहिक जीवन में सामंजस्य की बात हो, प्रत्येक विषय पर मर्यादित और सम्मानजनक मार्गदर्शन दिया जाता है।",
      ],
    },
    focusAreas: {
      en: ["7th house & Navamsa analysis", "Marriage timing & delay factors", "Partner compatibility indicators", "Constructive domestic harmony guidance"],
      gu: ["સપ્તમ ભાવ અને નવાંશ અભ્યાસ", "લગ્ન સમય અને વિલંબના પરિબળો", "જીવનસાથી સુમેળના સૂચકો", "સુખી દામ્પત્ય માટે માર્ગદર્શન"],
      hi: ["सप्तम भाव और नवांश अध्ययन", "विवाह समय एवं विलंब के कारक", "जीवनसाथी सामंजस्य संकेतक", "सुखद दांपत्य जीवन हेतु मार्गदर्शन"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "kundli-matching",
    category: "relationships",
    icon: "matching",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Kundli Matching",
      gu: "કુંડળી મેળાપક (ગુણ મિલાન)",
      hi: "कुंडली मिलान (गुण मिलान)",
    },
    shortDescription: {
      en: "Holistic Ashtakoot Guna Milan combined with deep chart-to-chart compatibility beyond mere score numbers.",
      gu: "માત્ર ગુણાંક ઉપરાંત બંને કુંડળીઓના ઊંડાણપૂર્વકના સમન્વય સાથે સંપૂર્ણ અષ્ટકૂટ મેળાપક.",
      hi: "केवल अंकों से आगे बढ़कर दोनों कुंडलियों के गहन सामंजस्य सहित संपूर्ण अष्टकूट मिलान।",
    },
    fullDescription: {
      en: [
        "True Kundli Matching goes far beyond a mechanical 36-point Ashtakoot score. Rameshbhai Shastri examines emotional compatibility (Nadi, Bhakoot), health indicators, longevity of bond, Navamsa alignment, and Mangal/Dosha balance across both charts.",
        "Families and couples receive clear, balanced context so decisions are made with confidence rather than confusion.",
      ],
      gu: [
        "સાચું કુંડળી મેળાપક માત્ર ૩૬ ગુણના આંકડા પૂરતું મર્યાદિત નથી. રમેશભાઈ શાસ્ત્રી નાડી, ભકૂટ, નવાંશ સંતુલન, મંગળ દોષ અને બંને કુંડળીઓની દશાઓનું સંપૂર્ણ વિશ્લેષણ કરે છે.",
        "પરિવારો અને યુગલોને સ્પષ્ટ અને સંતુલિત માહિતી મળે છે જેથી નિર્ણય ભ્રમ વગર વિશ્વાસથી લઈ શકાય.",
      ],
      hi: [
        "सच्चा कुंडली मिलान केवल 36 गुणों के यांत्रिक स्कोर तक सीमित नहीं होता। रमेशभाई शास्त्री नाड़ी, भकूट, नवांश संतुलन, मंगल विचार और दोनों कुंडलियों की दशाओं का समग्र विश्लेषण करते हैं।",
        "परिवारों और दंपतियों को स्पष्ट और संतुलित जानकारी मिलती है ताकि वे भ्रम के बजाय विश्वास के साथ निर्णय ले सकें।",
      ],
    },
    focusAreas: {
      en: ["Ashtakoot Guna Milan evaluation", "Nadi & Bhakoot exception analysis", "Cross-chart Navamsa & Dasha sync", "Mangal balance & family clarity"],
      gu: ["અષ્ટકૂટ ગુણ મિલાન મૂલ્યાંકન", "નાડી અને ભકૂટ અપવાદ વિશ્લેષણ", "નવાંશ અને દશા તાલમેલ", "મંગળ સંતુલન અને સ્પષ્ટ સલાહ"],
      hi: ["अष्टकूट गुण मिलान मूल्यांकन", "नाड़ी एवं भकूट परिहार विश्लेषण", "नवांश और दशा समन्वय", "मंगल संतुलन एवं पारिवारिक स्पष्टता"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: MATCHING_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "love-relationship-guidance",
    category: "relationships",
    icon: "love",
    confirmedByBusiness: true,
    title: {
      en: "Love & Relationship Guidance",
      gu: "પ્રેમ અને સંબંધ માર્ગદર્શન",
      hi: "प्रेम एवं संबंध मार्गदर्शन",
    },
    shortDescription: {
      en: "Clarity on emotional patterns, communication phases, and commitment prospects in personal relationships.",
      gu: "અંગત સંબંધોમાં ભાવનાત્મક સમજ, સંવાદના તબક્કાઓ અને પ્રતિબદ્ધતા અંગે સ્પષ્ટ માર્ગદર્શન.",
      hi: "व्यक्तिगत संबंधों में भावनात्मक प्रवृत्तियों, संवाद के चरणों और प्रतिबद्धता पर स्पष्ट मार्गदर्शन।",
    },
    fullDescription: {
      en: [
        "Relationships pass through seasons of closeness, misunderstanding, and growth. By studying the 5th and 7th houses alongside Venus, Moon, and current transits, this session highlights emotional dynamics and timing.",
        "Guidance emphasizes empathy, self-awareness, and practical communication alongside astrological perspective.",
      ],
      gu: [
        "સંબંધોમાં નિકટતા, ગેરસમજ અને પરિપક્વતાના વિવિધ તબક્કાઓ આવે છે. પંચમ અને સપ્તમ ભાવ તેમજ શુક્ર-ચંદ્રના અભ્યાસ દ્વારા સંબંધોની ગતિશીલતા સમજાવવામાં આવે છે.",
        "જ્યોતિષીય દ્રષ્ટિકોણ સાથે સહાનુભૂતિ, આત્મ-જાગૃતિ અને વ્યવહારુ સંવાદ પર ભાર મૂકવામાં આવે છે.",
      ],
      hi: [
        "संबंधों में निकटता, असमंजस और परिपक्वता के विभिन्न चरण आते हैं। पंचम एवं सप्तम भाव तथा शुक्र-चंद्र के अध्ययन द्वारा भावनात्मक गतिशीलता को समझाया जाता है।",
        "ज्योतिषीय दृष्टिकोण के साथ-साथ संवेदनशीलता, आत्म-चिंतन और सकारात्मक संवाद पर बल दिया जाता है।",
      ],
    },
    focusAreas: {
      en: ["5th & 7th house relationship themes", "Venus & Moon emotional dynamics", "Navigating challenging transit phases", "Commitment & mutual understanding"],
      gu: ["પંચમ અને સપ્તમ ભાવના સંકેતો", "શુક્ર અને ચંદ્રનો ભાવનાત્મક પ્રભાવ", "મુશ્કેલ ગોચર તબક્કાની સમજ", "પરસ્પર વિશ્વાસ અને સ્થિરતા"],
      hi: ["पंचम व सप्तम भाव के संकेत", "शुक्र एवं चंद्र का भावनात्मक प्रभाव", "कठिन गोचर चरणों की समझ", "प्रतिबद्धता और आपसी तालमेल"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "career-guidance",
    category: "career_finance",
    icon: "career",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Career Guidance",
      gu: "કારકિર્દી માર્ગદર્શન",
      hi: "करियर मार्गदर्शन",
    },
    shortDescription: {
      en: "10th house & Dashamsa (D-10) analysis to evaluate profession fit, job transitions, promotions, and timing.",
      gu: "વ્યવસાયની યોગ્યતા, નોકરી બદલાવ, પ્રગતિ અને સમયમર્યાદા માટે દશમ ભાવ અને દશાંશ (D-10) અભ્યાસ.",
      hi: "कार्यक्षेत्र उपयुक्तता, नौकरी परिवर्तन, पदोन्नति और सही समय के लिए दशम भाव व दशमांश (D-10) अध्ययन।",
    },
    fullDescription: {
      en: [
        "Career satisfaction comes when effort aligns with natural aptitude and planetary timing. Through the 10th house, Saturn, Sun, Mercury, and the Dashamsa (D-10) chart, we examine your professional strengths and growth cycles.",
        "Ideal for deciding between employment and independent practice, evaluating role changes, or navigating career crossroads.",
      ],
      gu: [
        "જ્યારે પ્રયત્નો તમારી કુદરતી ક્ષમતા અને સમય સાથે સુમેળ સાધે ત્યારે કારકિર્દીમાં સંતોષ મળે છે. દશમ ભાવ, શનિ, સૂર્ય, બુધ અને દશાંશ (D-10) કુંડળી દ્વારા વ્યાવસાયિક દિશા જોવામાં આવે છે.",
        "નોકરી કે સ્વતંત્ર વ્યવસાયની પસંદગી, સ્થાન પરિવર્તન અથવા કારકિર્દીના વળાંક પર નિર્ણય લેવા માટે ઉત્તમ માર્ગદર્શન.",
      ],
      hi: [
        "करियर में संतुष्टि तब मिलती है जब प्रयास आपकी स्वाभाविक प्रतिभा और ग्रह-समय के अनुरूप हों। दशम भाव, शनि, सूर्य, बुध और दशमांश (D-10) चार्ट द्वारा व्यावसायिक शक्तियों का अध्ययन किया जाता है।",
        "नौकरी या स्वतंत्र कार्य के चयन, पद परिवर्तन अथवा करियर के महत्वपूर्ण मोड़ पर निर्णय लेने के लिए यह परामर्श उपयुक्त है।",
      ],
    },
    focusAreas: {
      en: ["10th house & Dashamsa (D-10) study", "Job vs. independent work alignment", "Promotion & transition windows", "Overcoming professional stagnation"],
      gu: ["દશમ ભાવ અને દશાંશ (D-10) અભ્યાસ", "નોકરી કે સ્વતંત્ર કાર્યનો યોગ", "પ્રગતિ અને પરિવર્તનનો સમય", "કારકિર્દીના અવરોધોની સમજ"],
      hi: ["दशम भाव एवं दशमांश (D-10) अध्ययन", "नौकरी बनाम स्वतंत्र कार्य संतुलन", "प्रगति और परिवर्तन का समय", "करियर में अवरोधों का विश्लेषण"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "business-astrology",
    category: "career_finance",
    icon: "business",
    confirmedByBusiness: true,
    title: {
      en: "Business Astrology",
      gu: "વ્યવસાય જ્યોતિષ",
      hi: "व्यापार ज्योतिष",
    },
    shortDescription: {
      en: "Strategic chart insights for entrepreneurship, partnerships, venture timing, and operational resilience.",
      gu: "ઉદ્યોગસાહસિકતા, ભાગીદારી, નવા સાહસના સમય અને વ્યાવસાયિક સ્થિરતા માટે જ્યોતિષ માર્ગદર્શન.",
      hi: "उद्यमिता, साझेदारी, नए व्यापार के समय और व्यावसायिक स्थिरता के लिए ज्योतिषीय अंतर्दृष्टि।",
    },
    fullDescription: {
      en: [
        "Entrepreneurship involves calculated risk, partnership trust, and timing. This consultation analyzes the 7th, 10th, and 11th houses along with Mercury and Saturn placements to assess business suitability and expansion phases.",
        "Suitable for founders, family businesses, and professionals planning a new venture or partnership.",
      ],
      gu: [
        "વ્યવસાયમાં આયોજિત જોખમ, ભાગીદારીમાં વિશ્વાસ અને યોગ્ય સમયની મહત્ત્વપૂર્ણ ભૂમિકા હોય છે. સપ્તમ, દશમ અને એકાદશ ભાવ તેમજ બુધ-શનિ દ્વારા વ્યાવસાયિક અનુકૂળતા ચકાસાય છે.",
        "નવું સાહસ શરૂ કરનાર, પારિવારિક વ્યવસાય કે ભાગીદારીનું આયોજન કરનાર માટે વિશેષ ઉપયોગી.",
      ],
      hi: [
        "व्यापार में सोचा-समझा निर्णय, साझेदारी में विश्वास और सही समय अत्यंत महत्वपूर्ण होते हैं। सप्तम, दशम और एकादश भाव तथा बुध-शनि के माध्यम से व्यावसायिक अनुकूलता देखी जाती है।",
        "उद्यमियों, पारिवारिक व्यवसायियों और नई साझेदारी की योजना बना रहे लोगों के लिए विशेष उपयोगी।",
      ],
    },
    focusAreas: {
      en: ["Entrepreneurial vs. partnership aptitude", "Timing for expansion or launch", "Industry inclination indicators", "Managing cyclical slowdowns"],
      gu: ["સ્વતંત્ર વ્યવસાય કે ભાગીદારી યોગ", "વિસ્તરણ કે શુભારંભનો સમય", "ક્ષેત્ર પસંદગીના સંકેતો", "મંદીના સમયમાં સંતુલન"],
      hi: ["स्वतंत्र व्यापार या साझेदारी योग", "विस्तार या शुभारंभ का समय", "व्यापार क्षेत्र की अनुकूलता", "मंदी के दौर में धैर्य और प्रबंधन"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "financial-astrology",
    category: "career_finance",
    icon: "finance",
    confirmedByBusiness: true,
    title: {
      en: "Financial Astrology",
      gu: "નાણાકીય જ્યોતિષ",
      hi: "वित्तीय ज्योतिष",
    },
    shortDescription: {
      en: "Assessment of wealth houses (2nd & 11th), savings stability, and prudent timing around major financial cycles.",
      gu: "ધન ભાવ (બીજો અને અગિયારમો ભાવ), બચત સ્થિરતા અને આર્થિક ચક્રોની સમજ આપતું વિશ્લેષણ.",
      hi: "धन भाव (द्वितीय एवं एकादश), बचत स्थिरता और प्रमुख आर्थिक चक्रों का ज्योतिषीय आकलन।",
    },
    fullDescription: {
      en: [
        "Financial Astrology studies the 2nd house of accumulated wealth, 11th house of gains, 8th house of unexpected shifts, and Jupiter/Venus strength alongside Dasha cycles.",
        "Note: Astrological guidance offers traditional perspective on personal financial rhythm and does not replace licensed financial or investment advice.",
      ],
      gu: [
        "નાણાકીય જ્યોતિષમાં સંચિત ધન (દ્વિતીય ભાવ), આવક (એકાદશ ભાવ), અણધાર્યા પરિવર્તનો (અષ્ટમ ભાવ) અને ગુરુ-શુક્રના બળનો અભ્યાસ થાય છે.",
        "નોંધ: આ માર્ગદર્શન પરંપરાગત દ્રષ્ટિકોણ પૂરું પાડે છે અને તે લાઇસન્સધારક નાણાકીય સલાહનો વિકલ્પ નથી.",
      ],
      hi: [
        "वित्तीय ज्योतिष में संचित धन (द्वितीय भाव), लाभ (एकादश भाव), आकस्मिक परिवर्तन (अष्टम भाव) और गुरु-शुक्र के बल का अध्ययन किया जाता है।",
        "नोट: यह परामर्श पारंपरिक ज्योतिषीय दृष्टिकोण प्रदान करता है और यह लाइसेंस प्राप्त वित्तीय सलाह का विकल्प नहीं है।",
      ],
    },
    focusAreas: {
      en: ["Dhana Yoga & 2nd/11th house study", "Income stability & expense periods", "Debt-relief timing indicators", "Prudent wealth discipline"],
      gu: ["ધન યોગ અને ૨/૧૧ ભાવ અભ્યાસ", "આવક સ્થિરતા અને ખર્ચનો સમય", "દેવા મુક્તિ અને બચતના સંકેતો", "આર્થિક શિસ્તનું મહત્ત્વ"],
      hi: ["धन योग एवं 2/11 भाव अध्ययन", "आय स्थिरता और व्यय के चरण", "ऋण-मुक्ति एवं बचत के संकेत", "आर्थिक अनुशासन का महत्व"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "education-astrology",
    category: "career_finance",
    icon: "education",
    confirmedByBusiness: true,
    title: {
      en: "Education Astrology",
      gu: "શિક્ષણ જ્યોતિષ",
      hi: "शिक्षा ज्योतिष",
    },
    shortDescription: {
      en: "Guidance on academic streams, higher studies, concentration, and competitive exam windows via 4th/5th/9th houses.",
      gu: "અભ્યાસના વિષયોની પસંદગી, ઉચ્ચ શિક્ષણ, એકાગ્રતા અને સ્પર્ધાત્મક પરીક્ષાઓ માટે જ્યોતિષ સલાહ.",
      hi: "शैक्षणिक विषय चयन, उच्च शिक्षा, एकाग्रता और प्रतियोगी परीक्षाओं के समय पर ज्योतिषीय मार्गदर्शन।",
    },
    fullDescription: {
      en: [
        "Choosing the right educational path early builds lifelong confidence. By reviewing the 4th, 5th, and 9th houses, Mercury, Jupiter, and the Chaturvimshamsha (D-24) chart, students and parents gain insight into academic aptitudes.",
        "Covers stream selection, higher education timing, overseas study indicators, and concentration support.",
      ],
      gu: [
        "યોગ્ય શૈક્ષણિક પ્રવાહની પસંદગી જીવનભરનો આત્મવિશ્વાસ આપે છે. ચતુર્થ, પંચમ અને નવમ ભાવ, બુધ-ગુરુ અને D-24 કુંડળી દ્વારા વિદ્યાર્થીની રુચિ અને ક્ષમતા સમજાય છે.",
        "વિષય પસંદગી, ઉચ્ચ અભ્યાસ, વિદેશ અભ્યાસના યોગ અને એકાગ્રતા વધારવા માટે ઉપયોગી.",
      ],
      hi: [
        "सही शैक्षणिक दिशा का चुनाव जीवन भर का आत्मविश्वास प्रदान करता है। चतुर्थ, पंचम व नवम भाव, बुध-गुरु और चतुर्विंशांश (D-24) चार्ट से छात्र की रुचि और क्षमता का बोध होता है।",
        "विषय चयन, उच्च शिक्षा, विदेश अध्ययन के संकेत और एकाग्रता बढ़ाने हेतु यह परामर्श अत्यंत लाभकारी है।",
      ],
    },
    focusAreas: {
      en: ["Academic stream & subject inclination", "Higher education & D-24 chart", "Competitive exam timing cycles", "Focus & study discipline remedies"],
      gu: ["અભ્યાસના વિષયો અને પ્રવાહ", "ઉચ્ચ શિક્ષણ અને D-24 અભ્યાસ", "પરીક્ષા અને પરિણામનો સમય", "એકાગ્રતા માટે સરળ ઉપાયો"],
      hi: ["शैक्षणिक विषय और संकाय चयन", "उच्च शिक्षा एवं D-24 अध्ययन", "प्रतियोगी परीक्षाओं का समय", "एकाग्रता और अध्ययन हेतु उपाय"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "vastu-consultation",
    category: "specialized",
    icon: "vastu",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Vastu Consultation",
      gu: "વાસ્તુ પરામર્શ",
      hi: "वास्तु परामर्श",
    },
    shortDescription: {
      en: "Harmonizing homes, offices, and commercial spaces with directional energy and practical non-destructive adjustments.",
      gu: "તોડફોડ વગરના વ્યવહારુ ઉપાયો દ્વારા ઘર, ઓફિસ અને વ્યવસાય સ્થળની દિશાકીય ઊર્જાનું સંતુલન.",
      hi: "बिना तोड़फोड़ के व्यावहारिक उपायों द्वारा घर, कार्यालय और व्यावसायिक स्थल की दिशात्मक ऊर्जा का संतुलन।",
    },
    fullDescription: {
      en: [
        "Vastu Shastra aligns living and working spaces with natural elements—earth, water, fire, air, and space—alongside directional orientation. Rameshbhai Shastri evaluates floor plans, entrance placement, room functions, and workplace layout.",
        "Emphasis is placed on practical, non-demolition adjustments wherever possible so families and businesses experience calm and clarity.",
      ],
      gu: [
        "વાસ્તુશાસ્ત્ર રહેઠાણ અને કાર્યસ્થળને પંચમહાભૂત અને દિશાઓ સાથે સુમેળમાં લાવે છે. રમેશભાઈ શાસ્ત્રી નકશા, મુખ્ય પ્રવેશદ્વાર, ઓરડાઓની ગોઠવણી અને કાર્યસ્થળની રચનાનું મૂલ્યાંકન કરે છે.",
        "શક્ય હોય ત્યાં સુધી મોટી તોડફોડ વગરના સરળ અને અસરકારક ફેરફારો પર ભાર મૂકવામાં આવે છે.",
      ],
      hi: [
        "वास्तु शास्त्र आवास और कार्यस्थल को पंचतत्वों व दिशाओं के साथ संतुलित करता है। रमेशभाई शास्त्री फ्लोर प्लान, मुख्य द्वार, कक्षों के उपयोग और कार्यस्थल की संरचना का मूल्यांकन करते हैं।",
        "जहां तक संभव हो, बिना किसी तोड़फोड़ के व्यावहारिक और सरल सुधारों पर विशेष ध्यान दिया जाता है।",
      ],
    },
    focusAreas: {
      en: ["Home & apartment layout review", "Office & shop directional flow", "Main entrance & elemental balance", "Practical non-demolition remedies"],
      gu: ["ઘર અને ફ્લેટના નકશાનું નિરીક્ષણ", "ઓફિસ અને દુકાનની દિશા સમીક્ષા", "મુખ્ય દ્વાર અને તત્વ સંતુલન", "તોડફોડ વગરના સરળ ઉપાયો"],
      hi: ["घर व फ्लैट के नक्शे की समीक्षा", "कार्यालय व दुकान का दिशा संतुलन", "मुख्य द्वार एवं पंचतत्व सामंजस्य", "बिना तोड़फोड़ के सरल उपाय"],
    },
    consultationDetails: {
      format: {
        en: "Floor-Plan Review & 1-on-1 Discussion (Share directional floor plan if available)",
        gu: "નકશા સમીક્ષા અને ૧-થી-૧ ચર્ચા (દિશા દર્શાવતો નકશો ઉપલબ્ધ હોય તો મોકલવો)",
        hi: "फ्लोर-प्लान समीक्षा एवं 1-से-1 चर्चा (दिशा सहित नक्शा उपलब्ध हो तो साझा करें)",
      },
      requiredDetails: {
        en: ["Property Type (Home / Office / Plot)", "Directional Floor Plan or Compass Orientation", "Key Concerns or Areas of Discomfort"],
        gu: ["મિલકતનો પ્રકાર (ઘર / ઓફિસ / પ્લોટ)", "દિશા સાથેનો નકશો", "મુખ્ય સમસ્યા કે પ્રશ્ન"],
        hi: ["संपत्ति का प्रकार (घर / कार्यालय / भूखंड)", "दिशा सहित फ्लोर प्लान", "मुख्य समस्या या उद्देश्य"],
      },
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "numerology",
    category: "specialized",
    icon: "numerology",
    confirmedByBusiness: true,
    title: {
      en: "Numerology",
      gu: "અંકશાસ્ત્ર (ન્યુમેરોલોજી)",
      hi: "अंकशास्त्र (न्यूमेरोलॉजी)",
    },
    shortDescription: {
      en: "Study of birth-date numbers, Mulank, Bhagyank, and name vibration to complement your astrological chart.",
      gu: "કુંડળીના પૂરક તરીકે જન્મ તારીખ, મૂળાંક, ભાગ્યાંક અને નામના અંકોના સ્પંદનનું વિશ્લેષણ.",
      hi: "कुंडली के पूरक के रूप में जन्म तिथि, मूलांक, भाग्यांक और नाम के अंकों का गहन विश्लेषण।",
    },
    fullDescription: {
      en: [
        "Numerology examines the symbolic rhythm of your birth date (Mulank & Bhagyank) and name vibrations. Used alongside Vedic Kundli principles, it clarifies personal year cycles, favorable numbers, and business or baby naming alignment.",
      ],
      gu: [
        "અંકશાસ્ત્ર તમારી જન્મ તારીખ (મૂળાંક અને ભાગ્યાંક) તેમજ નામના અંકોની લયનું વિશ્લેષણ કરે છે. વૈદિક કુંડળી સાથે મળીને તે વ્યક્તિગત વર્ષ ચક્ર અને વ્યવસાય કે નામકરણની સુસંગતતા સ્પષ્ટ કરે છે.",
      ],
      hi: [
        "अंकशास्त्र आपकी जन्म तिथि (मूलांक और भाग्यांक) तथा नाम की संख्यात्मक ऊर्जा का अध्ययन करता है। वैदिक कुंडली के साथ यह व्यक्तिगत वर्ष चक्र और व्यवसाय या नामकरण के सामंजस्य को स्पष्ट करता है।",
      ],
    },
    focusAreas: {
      en: ["Mulank & Bhagyank core profile", "Name spelling & vibration review", "Personal Year cycle insights", "Favorable dates & compatibility"],
      gu: ["મૂળાંક અને ભાગ્યાંક વિશ્લેષણ", "નામની જોડણી અને અંક સુમેળ", "વ્યક્તિગત વર્ષ ચક્ર", "શુભ તારીખો અને સુસંગતતા"],
      hi: ["मूलांक एवं भाग्यांक विश्लेषण", "नाम वर्तनी एवं ऊर्जा समीक्षा", "व्यक्तिगत वर्ष चक्र", "शुभ तिथियां एवं अनुकूलता"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: {
        en: ["Full Legal / Used Name", "Date of Birth", "Specific Purpose (Personal / Business Name)"],
        gu: ["પૂરું નામ", "જન્મ તારીખ", "હેતુ (વ્યક્તિગત / વ્યવસાય નામ)"],
        hi: ["पूरा नाम", "जन्म तिथि", "उद्देश्य (व्यक्तिगत / व्यावसायिक नाम)"],
      },
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "palmistry",
    category: "specialized",
    icon: "palmistry",
    confirmedByBusiness: true,
    title: {
      en: "Palmistry",
      gu: "હસ્તરેખા શાસ્ત્ર",
      hi: "हस्तरेखा शास्त्र",
    },
    shortDescription: {
      en: "Traditional Samudrika Shastra palm reading of major lines, mounts, and hand structure alongside or without birth time.",
      gu: "જન્મ સમયની ગેરહાજરીમાં પણ મુખ્ય રેખાઓ, પર્વતો અને હાથની રચના દ્વારા પરંપરાગત સામુદ્રિક શાસ્ત્ર પરામર્શ.",
      hi: "प्रमुख रेखाओं, पर्वतों और हाथ की बनावट के माध्यम से पारंपरिक सामुद्रिक शास्त्र परामर्श।",
    },
    fullDescription: {
      en: [
        "Rooted in Indian Samudrika Shastra, Palmistry observes the Life, Head, Heart, and Fate lines along with planetary mounts. It is particularly helpful when exact birth time is unavailable or as a confirming lens alongside your Kundli.",
      ],
      gu: [
        "ભારતીય સામુદ્રિક શાસ્ત્ર પર આધારિત હસ્તરેખા વિજ્ઞાનમાં જીવન, મસ્તક, હૃદય અને ભાગ્ય રેખા તેમજ ગ્રહ પર્વતોનું નિરીક્ષણ થાય છે. જ્યારે ચોક્કસ જન્મ સમય ઉપલબ્ધ ન હોય ત્યારે તે વિશેષ ઉપયોગી બને છે.",
      ],
      hi: [
        "भारतीय सामुद्रिक शास्त्र पर आधारित हस्तरेखा अध्ययन में जीवन, मस्तिष्क, हृदय और भाग्य रेखा के साथ ग्रह पर्वतों का अवलोकन किया जाता है। सटीक जन्म समय न होने पर यह विशेष रूप से सहायक होता है।",
      ],
    },
    focusAreas: {
      en: ["Major palm lines & planetary mounts", "Cross-verification with Kundli", "Guidance when birth time is unknown", "Temperament & life trajectory shifts"],
      gu: ["મુખ્ય રેખાઓ અને ગ્રહ પર્વતો", "કુંડળી સાથે પૂરક ચકાસણી", "જન્મ સમય અજ્ઞાત હોય ત્યારે ઉપયોગી", "સ્વભાવ અને જીવન પરિવર્તનો"],
      hi: ["प्रमुख रेखाएं एवं ग्रह पर्वत", "कुंडली के साथ पूरक मिलान", "अज्ञात जन्म समय में विशेष सहायक", "स्वभाव और जीवन दिशा के संकेत"],
    },
    consultationDetails: {
      format: {
        en: "In-Person Observation or Clear Daylight Palm Photographs (Left & Right Palms)",
        gu: "રૂબરૂ નિરીક્ષણ અથવા સ્પષ્ટ અજવાળામાં લીધેલા બંને હાથના ફોટા દ્વારા",
        hi: "प्रत्यक्ष अवलोकन या दिन के उजाले में लिए गए दोनों हाथों के स्पष्ट चित्रों द्वारा",
      },
      requiredDetails: {
        en: ["Clear Photos of Both Palms (if remote)", "Dominant Hand & Age", "Birth Details if available"],
        gu: ["બંને હથેળીના સ્પષ્ટ ફોટા (ઓનલાઇન પરામર્શ માટે)", "વય અને મુખ્ય હાથ", "જન્મ વિગતો જો ઉપલબ્ધ હોય"],
        hi: ["दोनों हथेलियों के स्पष्ट चित्र (ऑनलाइन हेतु)", "आयु और प्रमुख हाथ", "उपलब्ध होने पर जन्म विवरण"],
      },
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "gemstone-consultation",
    category: "remedial",
    icon: "gemstone",
    confirmedByBusiness: true,
    title: {
      en: "Gemstone Consultation",
      gu: "રત્ન પરામર્શ",
      hi: "रत्न परामर्श",
    },
    shortDescription: {
      en: "Careful evaluation of whether a Ratna is genuinely needed for your Lagna, including metal, finger, and auspicious timing.",
      gu: "તમારા લગ્ન માટે રત્ન ખરેખર જરૂરી છે કે કેમ તેનું ચોક્કસ મૂલ્યાંકન, ધાતુ અને શુભ સમયની વિગત સાથે.",
      hi: "आपकी लग्न के लिए रत्न वास्तव में आवश्यक है या नहीं, इसका सटीक मूल्यांकन एवं धारण विधि।",
    },
    fullDescription: {
      en: [
        "Gemstones act as subtle amplifiers and should never be worn casually or solely based on Moon sign. Rameshbhai Shastri checks functional benefic status in your specific Lagna chart before advising any gemstone—and informs you honestly when no gemstone is required.",
      ],
      gu: [
        "રત્નો ગ્રહ ઊર્જાને વધારે છે, તેથી તે ક્યારેય માત્ર રાશિના આધારે પહેરવા ન જોઈએ. રમેશભાઈ શાસ્ત્રી તમારા લગ્ન માટે ગ્રહ શુભકારક છે કે નહીં તે ચકાસીને જ સલાહ આપે છે—અને જરૂર ન હોય ત્યારે સ્પષ્ટ જણાવે છે.",
      ],
      hi: [
        "रत्न ग्रह ऊर्जा को सशक्त करते हैं, इसलिए इन्हें केवल नाम या चंद्र राशि देखकर नहीं धारण करना चाहिए। रमेशभाई शास्त्री आपकी लग्न में ग्रह की शुभता परखकर ही सलाह देते हैं—और आवश्यकता न होने पर स्पष्ट मना करते हैं।",
      ],
    },
    focusAreas: {
      en: ["Functional benefic planet verification", "Honest guidance when Ratna is unnecessary", "Weight, metal & wearing ritual", "Alternative mantra/charity options"],
      gu: ["લગ્ન મુજબ શુભ ગ્રહની ચકાસણી", "જરૂર ન હોય ત્યારે પ્રામાણિક સલાહ", "વજન, ધાતુ અને ધારણ વિધિ", "મંત્ર કે દાનના વૈકલ્પિક ઉપાયો"],
      hi: ["लग्न अनुसार शुभ ग्रह की पुष्टि", "अनावश्यक होने पर ईमानदार सलाह", "भार, धातु और धारण विधि", "मंत्र या दान जैसे वैकल्पिक उपाय"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "mangal-dosha-analysis",
    category: "remedial",
    icon: "mangal",
    confirmedByBusiness: true,
    title: {
      en: "Mangal Dosha Analysis",
      gu: "મંગળ દોષ વિશ્લેષણ",
      hi: "मंगल दोष विश्लेषण",
    },
    shortDescription: {
      en: "Accurate classical verification of Kuja/Mangal Dosha, natural cancellations (Parihara), and balanced marriage guidance.",
      gu: "કુંડળીમાં મંગળ દોષની શાસ્ત્રીય ચકાસણી, દોષ ભંગ (પરિહાર) અને લગ્ન અંગે ભયમુક્ત માર્ગદર્શન.",
      hi: "कुंडली में मंगल दोष की शास्त्रीय जांच, दोष परिहार (निवारण) और विवाह संबंधी भय-मुक्त सलाह।",
    },
    fullDescription: {
      en: [
        "Mangal Dosha is one of the most widely misunderstood concepts in marriage astrology. Classical texts list numerous natural cancellations based on sign dignity, aspects, and partner charts.",
        "This analysis separates myth from authentic Jyotish calculation so families do not discard compatible matches out of unwarranted fear.",
      ],
      gu: [
        "લગ્ન જ્યોતિષમાં મંગળ દોષ અંગે ઘણી ગેરસમજો પ્રવર્તે છે. શાસ્ત્રોમાં રાશિ, દ્રષ્ટિ અને અન્ય ગ્રહોની સ્થિતિ મુજબ મંગળ દોષ ભંગ થવાના અનેક નિયમો છે.",
        "આ વિશ્લેષણ ભ્રમ અને સાચી ગણતરીને અલગ પાડે છે જેથી અકારણ ભયથી યોગ્ય સંબંધ તૂટે નહીં.",
      ],
      hi: [
        "विवाह ज्योतिष में मंगल दोष सबसे अधिक गलत समझे जाने वाले विषयों में से एक है। शास्त्रों में राशि, दृष्टि और ग्रह योगों के आधार पर मंगल दोष भंग के अनेक नियम वर्णित हैं।",
        "यह विश्लेषण भ्रम और वास्तविक शास्त्रीय गणना को अलग करता है ताकि अनावश्यक भय से उत्तम रिश्ते न छूटें।",
      ],
    },
    focusAreas: {
      en: ["Lagna, Moon & Venus Mars placement", "Classical Dosha cancellation checks", "Partner chart comparison", "Simple, respectful remedies if active"],
      gu: ["લગ્ન, ચંદ્ર અને શુક્રથી મંગળ સ્થિતિ", "શાસ્ત્રીય પરિહાર નિયમોની ચકાસણી", "બંને કુંડળીઓની તુલના", "દોષ સક્રિય હોય તો સરળ ઉપાયો"],
      hi: ["लग्न, चंद्र व शुक्र से मंगल की स्थिति", "शास्त्रीय परिहार नियमों की जांच", "दोनों कुंडलियों का तुलनात्मक अध्ययन", "दोष सक्रिय होने पर सरल उपाय"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: MATCHING_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "kaal-sarp-dosha-analysis",
    category: "remedial",
    icon: "kaal_sarp",
    confirmedByBusiness: true,
    title: {
      en: "Kaal Sarp Dosha Analysis",
      gu: "કાલસર્પ દોષ વિશ્લેષણ",
      hi: "कालसर्प दोष विश्लेषण",
    },
    shortDescription: {
      en: "Calm, factual assessment of Rahu-Ketu axis placements, partial yogas, and constructive spiritual remedies.",
      gu: "રાહુ-કેતુ અક્ષની સ્થિતિ, આંશિક યોગ અને સકારાત્મક આધ્યાત્મિક ઉપાયોનું શાંત અને તથ્યપૂર્ણ વિશ્લેષણ.",
      hi: "राहु-केतु अक्ष की स्थिति, आंशिक योग और सकारात्मक आध्यात्मिक उपायों का शांत एवं तथ्यात्मक विश्लेषण।",
    },
    fullDescription: {
      en: [
        "When all seven planets fall between the Rahu–Ketu axis, the chart is often labeled Kaal Sarp Yoga. Yet its real impact depends entirely on house ownership, degree proximity, benefic aspects, and Dasha timing.",
        "Rameshbhai Shastri provides an honest, reassuring evaluation—explaining both its spiritual intensity and practical steps for steadiness.",
      ],
      gu: [
        "જ્યારે સાતેય ગ્રહો રાહુ અને કેતુની વચ્ચે આવે ત્યારે કાલસર્પ યોગ કહેવાય છે, પરંતુ તેનો વાસ્તવિક પ્રભાવ ભાવ, અંશ અને શુભ દ્રષ્ટિ પર આધાર રાખે છે.",
        "રમેશભાઈ શાસ્ત્રી ભય ફેલાવ્યા વિના તેનું પ્રામાણિક મૂલ્યાંકન અને સ્થિરતા માટેના સરળ ઉપાયો સમજાવે છે.",
      ],
      hi: [
        "जब सभी सात ग्रह राहु-केतु अक्ष के भीतर स्थित हों, तो इसे कालसर्प योग कहा जाता है; परंतु इसका वास्तविक प्रभाव भाव, अंश और शुभ दृष्टियों पर निर्भर करता है।",
        "रमेशभाई शास्त्री बिना किसी भय के इसका ईमानदार मूल्यांकन करते हैं और मानसिक स्थिरता हेतु सरल उपाय बताते हैं।",
      ],
    },
    focusAreas: {
      en: ["True vs. partial Rahu-Ketu axis check", "Rahu/Ketu house & sign assessment", "Positive potential & resilience", "Accessible mantra & worship guidance"],
      gu: ["સંપૂર્ણ કે આંશિક અક્ષની ચકાસણી", "રાહુ-કેતુની ભાવ અને રાશિ સ્થિતિ", "સકારાત્મક શક્તિ અને ધૈર્ય", "સરળ મંત્ર અને પૂજા માર્ગદર્શન"],
      hi: ["पूर्ण बनाम आंशिक अक्ष की जांच", "राहु-केतु का भाव एवं राशि मूल्यांकन", "सकारात्मक क्षमता और धैर्य", "सुगम मंत्र एवं आराधना मार्गदर्शन"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "graha-shanti",
    category: "remedial",
    icon: "graha_shanti",
    confirmedByBusiness: true,
    title: {
      en: "Graha Shanti",
      gu: "ગ્રહ શાંતિ પરામર્શ",
      hi: "ग्रह शांति परामर्श",
    },
    shortDescription: {
      en: "Personalized guidance on Vedic pacification practices, mantras, charitable acts, and auspicious timing for challenging Dashas.",
      gu: "કઠિન દશા દરમિયાન વૈદિક શાંતિ વિધિ, મંત્ર, દાન અને શુભ સમય અંગે વ્યક્તિગત માર્ગદર્શન.",
      hi: "कठिन दशा अवधि में वैदिक शांति कर्म, मंत्र, दान और शुभ समय पर व्यक्तिगत मार्गदर्शन।",
    },
    fullDescription: {
      en: [
        "Graha Shanti means cultivating harmony with planetary energies during demanding Mahadasha, Antardasha, or Sade Sati phases. Recommendations prioritize sincerity, simplicity, mantra discipline, and compassionate charity (Daan).",
      ],
      gu: [
        "ગ્રહ શાંતિનો અર્થ મુશ્કેલ મહાદશા, અંતર્દશા કે સાડાસાતી દરમિયાન ગ્રહ ઊર્જા સાથે સુમેળ સાધવો છે. તેમાં શ્રદ્ધા, સરળ મંત્ર જપ અને દાનને પ્રાથમિકતા આપવામાં આવે છે.",
      ],
      hi: [
        "ग्रह शांति का अर्थ कठिन महादशा, अंतर्दशा या साढ़ेसाती के समय ग्रह ऊर्जा के साथ सामंजस्य स्थापित करना है। इसमें श्रद्धा, सरल मंत्र जप और दान को प्राथमिकता दी जाती है।",
      ],
    },
    focusAreas: {
      en: ["Identifying strained planetary periods", "Traditional mantra & prayer guidance", "Appropriate Daan & lifestyle alignment", "Auspicious timing for rituals"],
      gu: ["પ્રતિકૂળ ગ્રહ તબક્કાની ઓળખ", "પરંપરાગત મંત્ર અને સ્તોત્ર સલાહ", "યોગ્ય દાન અને જીવનશૈલી સુધાર", "વિધિ માટે શુભ સમય"],
      hi: ["प्रतिकूल ग्रह चरणों की पहचान", "पारंपरिक मंत्र और स्तोत्र सलाह", "उचित दान एवं जीवनशैली संतुलन", "अनुष्ठान हेतु शुभ समय"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "planetary-transit-analysis",
    category: "kundli",
    icon: "transit",
    confirmedByBusiness: true,
    title: {
      en: "Planetary Transit Analysis",
      gu: "ગ્રહ ગોચર વિશ્લેષણ",
      hi: "ग्रह गोचर विश्लेषण",
    },
    shortDescription: {
      en: "Impact of Saturn (Sade Sati/Dhaiya), Jupiter, and Rahu-Ketu transits measured against your natal Moon and Lagna.",
      gu: "તમારા જન્મ ચંદ્ર અને લગ્ન પર શનિ (સાડાસાતી/ઢૈયા), ગુરુ અને રાહુ-કેતુના ગોચરનો પ્રભાવ.",
      hi: "आपकी जन्म चंद्र राशि और लग्न पर शनि (साढ़ेसाती/ढैय्या), गुरु और राहु-केतु के गोचर का प्रभाव।",
    },
    fullDescription: {
      en: [
        "Major planetary shifts—such as Saturn's Sade Sati, Jupiter's annual sign change, or Rahu-Ketu axis transitions—affect each person uniquely depending on natal house rulership and active Dasha.",
        "This consultation maps the current and upcoming 12–24 months so you can prepare thoughtfully rather than react with worry.",
      ],
      gu: [
        "શનિની સાડાસાતી, ગુરુનું રાશિ પરિવર્તન કે રાહુ-કેતુનું ગોચર દરેક વ્યક્તિ પર તેની કુંડળી અને દશા મુજબ અલગ અસર કરે છે.",
        "આ પરામર્શ આગામી ૧૨ થી ૨૪ મહિનાના સમયચક્રને સ્પષ્ટ કરે છે જેથી તમે શાંતિપૂર્વક આયોજન કરી શકો.",
      ],
      hi: [
        "शनि की साढ़ेसाती, गुरु का वार्षिक राशि परिवर्तन या राहु-केतु का गोचर प्रत्येक व्यक्ति पर उसकी जन्म कुंडली और दशा के अनुसार अलग प्रभाव डालता है।",
        "यह परामर्श आने वाले 12 से 24 महीनों की समय-रेखा को स्पष्ट करता है ताकि आप चिंता के बजाय तैयारी से आगे बढ़ सकें।",
      ],
    },
    focusAreas: {
      en: ["Saturn Sade Sati & Dhaiya clarity", "Jupiter & Rahu-Ketu transit effects", "Ashtakavarga strength scoring", "12–24 month planning horizon"],
      gu: ["શનિ સાડાસાતી અને ઢૈયાની સ્પષ્ટતા", "ગુરુ અને રાહુ-કેતુ ગોચર ફળ", "અષ્ટકવર્ગ બળ ચકાસણી", "૧૨–૨૪ મહિનાનું આયોજન"],
      hi: ["शनि साढ़ेसाती एवं ढैय्या स्पष्टता", "गुरु और राहु-केतु गोचर फल", "अष्टकवर्ग बल आकलन", "12–24 माह की योजना"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "muhurat-selection",
    category: "specialized",
    icon: "muhurat",
    confirmedByBusiness: true,
    title: {
      en: "Muhurat Selection",
      gu: "શુભ મુહૂર્ત પસંદગી",
      hi: "शुभ मुहूर्त चयन",
    },
    shortDescription: {
      en: "Panchang-based auspicious date and time selection for weddings, Griha Pravesh, business openings, and ceremonies.",
      gu: "લગ્ન, ગૃહપ્રવેશ, નવા વ્યવસાયના શુભારંભ અને માંગલિક કાર્યો માટે પંચાંગ આધારિત શુભ મુહૂર્ત.",
      hi: "विवाह, गृह प्रवेश, व्यापार शुभारंभ और मांगलिक संस्कारों के लिए पंचांग आधारित शुभ मुहूर्त चयन।",
    },
    fullDescription: {
      en: [
        "Selecting a Muhurat aligns the start of a meaningful milestone with harmonious Tithi, Nakshatra, Yoga, Karana, and Lagna strength tailored to the participants' Moon signs.",
        "Available for marriage ceremonies, Griha Pravesh, business inaugurations, vehicle purchase, and family sanskars.",
      ],
      gu: [
        "શુભ મુહૂર્તની પસંદગી મહત્ત્વપૂર્ણ કાર્યની શરૂઆતને તિથિ, નક્ષત્ર, યોગ, કરણ અને સહભાગીઓની રાશિ મુજબ શુભ લગ્ન સાથે જોડે છે.",
        "લગ્ન, ગૃહપ્રવેશ, દુકાન/ઓફિસ ઉદ્ઘાટન, વાહન ખરીદી અને પારિવારિક સંસ્કારો માટે ઉપલબ્ધ.",
      ],
      hi: [
        "शुभ मुहूर्त किसी महत्वपूर्ण कार्य के आरंभ को तिथि, नक्षत्र, योग, करण और संबंधित व्यक्तियों की राशि के अनुकूल लग्न से जोड़ता है।",
        "विवाह, गृह प्रवेश, व्यापार उद्घाटन, वाहन क्रय और पारिवारिक संस्कारों के लिए उपलब्ध।",
      ],
    },
    focusAreas: {
      en: ["Wedding & engagement Muhurat", "Griha Pravesh & Bhoomi Pujan", "Business launch & contract signing", "Personalized Tara & Chandra Bala check"],
      gu: ["લગ્ન અને સગાઈ મુહૂર્ત", "ગૃહપ્રવેશ અને ભૂમિપૂજન", "વ્યવસાય શુભારંભ મુહૂર્ત", "તારા બળ અને ચંદ્ર બળ ચકાસણી"],
      hi: ["विवाह एवं सगाई मुहूर्त", "गृह प्रवेश एवं भूमि पूजन", "व्यापार शुभारंभ मुहूर्त", "तारा बल और चंद्र बल जांच"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: {
        en: ["Occasion / Ceremony Type", "Preferred Date Range & City", "Birth Details or Rashi of Key Participants"],
        gu: ["પ્રસંગ કે કાર્યનો પ્રકાર", "પસંદગીનો સમયગાળો અને શહેર", "મુખ્ય વ્યક્તિઓની જન્મ વિગત કે રાશિ"],
        hi: ["समारोह या कार्य का प्रकार", "पसंदीदा समय अवधि एवं शहर", "प्रमुख व्यक्तियों का जन्म विवरण या राशि"],
      },
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "personal-astrology-consultation",
    category: "kundli",
    icon: "personal",
    featured: true,
    confirmedByBusiness: true,
    title: {
      en: "Personal Astrology Consultation",
      gu: "વ્યક્તિગત જ્યોતિષ પરામર્શ",
      hi: "व्यक्तिगत ज्योतिष परामर्श",
    },
    shortDescription: {
      en: "Open, confidential 1-on-1 session addressing your most pressing life questions across career, health rhythm, and purpose.",
      gu: "કારકિર્દી, જીવનના હેતુ અને અંગત પ્રશ્નો માટે ગોપનીય અને મુક્ત ૧-થી-૧ જ્યોતિષ પરામર્શ.",
      hi: "करियर, जीवन उद्देश्य और निजी प्रश्नों के लिए गोपनीय एवं विस्तृत 1-से-1 ज्योतिष परामर्श।",
    },
    fullDescription: {
      en: [
        "Designed for moments when multiple life questions intersect—work transitions, relocation, personal peace, or long-term direction. You bring your priorities, and Rameshbhai Shastri reviews your full chart holistically.",
      ],
      gu: [
        "જ્યારે જીવનમાં એકસાથે અનેક પ્રશ્નો હોય—જેમ કે સ્થળાંતર, કાર્યમાં બદલાવ કે માનસિક શાંતિ—ત્યારે આ પરામર્શમાં તમારી પ્રાથમિકતા મુજબ સંપૂર્ણ કુંડળીનું વિશ્લેષણ કરવામાં આવે છે.",
      ],
      hi: [
        "जब जीवन में अनेक प्रश्न एक साथ हों—जैसे स्थान परिवर्तन, कार्य बदलाव या मानसिक शांति—तो इस सत्र में आपकी प्राथमिकताओं के अनुरूप संपूर्ण कुंडली का समग्र विश्लेषण किया जाता है।",
      ],
    },
    focusAreas: {
      en: ["Multi-question personal review", "Relocation & timing insights", "Emotional & spiritual steadiness", "Clear action takeaways"],
      gu: ["એકથી વધુ અંગત પ્રશ્નોનું નિરાકરણ", "સ્થળાંતર અને સમયના સંકેતો", "માનસિક અને આધ્યાત્મિક સંતુલન", "સ્પષ્ટ માર્ગદર્શન"],
      hi: ["विविध व्यक्तिगत प्रश्नों की समीक्षा", "स्थान परिवर्तन एवं समय के संकेत", "मानसिक व आध्यात्मिक संतुलन", "स्पष्ट व्यावहारिक निष्कर्ष"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "family-personal-life-guidance",
    category: "relationships",
    icon: "family",
    confirmedByBusiness: true,
    title: {
      en: "Family & Personal Life Guidance",
      gu: "પારિવારિક અને અંગત જીવન માર્ગદર્શન",
      hi: "पारिवारिक एवं व्यक्तिगत जीवन मार्गदर्शन",
    },
    shortDescription: {
      en: "Respectful astrological insight into household harmony, parent-child understanding, and major family milestones.",
      gu: "પારિવારિક સુમેળ, માતા-પિતા અને સંતાન વચ્ચે સમજણ તેમજ ઘરના મહત્ત્વના પ્રસંગો માટે માર્ગદર્શન.",
      hi: "पारिवारिक सामंजस्य, माता-पिता एवं संतान के संबंधों और प्रमुख पारिवारिक निर्णयों पर मार्गदर्शन।",
    },
    fullDescription: {
      en: [
        "Family decisions—from supporting children's education to resolving prolonged household tension or planning property milestones—benefit from calm perspective. Multiple family charts can be viewed together to highlight shared timing and understanding.",
      ],
      gu: [
        "સંતાનોના શિક્ષણથી લઈને પારિવારિક તણાવ દૂર કરવા કે મિલકત સંબંધિત નિર્ણયો લેવા સુધી, પરિવારની કુંડળીઓના સંયુક્ત અભ્યાસ દ્વારા શાંતિપૂર્ણ માર્ગદર્શન મળે છે.",
      ],
      hi: [
        "संतान की शिक्षा से लेकर पारिवारिक तनाव कम करने या संपत्ति संबंधी निर्णयों तक, परिवार की कुंडलियों के समन्वित अध्ययन से शांत और सार्थक मार्गदर्शन प्राप्त होता है।",
      ],
    },
    focusAreas: {
      en: ["Household peace & communication", "Parent-child temperament alignment", "Property & milestone planning", "Shared family Dasha overview"],
      gu: ["ઘરમાં શાંતિ અને સંવાદ", "માતા-પિતા અને સંતાન સ્વભાવ સમજ", "મિલકત અને શુભ પ્રસંગ આયોજન", "સંયુક્ત દશા અવલોકન"],
      hi: ["गृह शांति एवं संवाद", "माता-पिता व संतान स्वभाव सामंजस्य", "संपत्ति और शुभ कार्य योजना", "संयुक्त दशा अवलोकन"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
  {
    slug: "daily-weekly-monthly-horoscope",
    category: "specialized",
    icon: "periodic_horoscope",
    confirmedByBusiness: true,
    title: {
      en: "Daily, Weekly and Monthly Horoscope",
      gu: "દૈનિક, સાપ્તાહિક અને માસિક રાશિફળ",
      hi: "दैनिक, साप्ताहिक एवं मासिक राशिफल",
    },
    shortDescription: {
      en: "Structured periodic Moon-sign guidance and personalized transit check-ins across daily, weekly, and monthly rhythms.",
      gu: "દૈનિક, સાપ્તાહિક અને માસિક ચંદ્ર રાશિ માર્ગદર્શન તેમજ વ્યક્તિગત ગોચર સમીક્ષા.",
      hi: "दैनिक, साप्ताहिक और मासिक चंद्र राशि मार्गदर्शन एवं व्यक्तिगत गोचर समीक्षा।",
    },
    fullDescription: {
      en: [
        "Explore general Daily, Weekly, and Monthly Horoscope previews across all twelve Rashis directly on our Horoscope Hub, or book a personalized periodic check-in aligned specifically to your Janma Kundli and running Dasha.",
      ],
      gu: [
        "અમારા રાશિફળ વિભાગમાં તમામ ૧૨ રાશિઓ માટે દૈનિક, સાપ્તાહિક અને માસિક રાશિફળની ઝલક જુઓ અથવા તમારી જન્મકુંડળી અને દશા મુજબ વ્યક્તિગત સમીક્ષા બુક કરો.",
      ],
      hi: [
        "हमारे राशिफल अनुभाग में सभी 12 राशियों के लिए दैनिक, साप्ताहिक और मासिक राशिफल की झलक देखें, या अपनी जन्म कुंडली और दशा के अनुसार व्यक्तिगत समीक्षा बुक करें।",
      ],
    },
    focusAreas: {
      en: ["12 zodiac signs (Aries to Pisces)", "Daily, weekly & monthly horizons", "Personalized Moon-sign transit follow-up", "Mindful planning rhythms"],
      gu: ["૧૨ રાશિઓ (મેષ થી મીન)", "દૈનિક, સાપ્તાહિક અને માસિક ફળ", "ચંદ્ર રાશિ ગોચર આધારિત સમીક્ષા", "સમયનું સભાન આયોજન"],
      hi: ["12 राशियां (मेष से मीन)", "दैनिक, साप्ताहिक और मासिक दृष्टिकोण", "चंद्र राशि गोचर आधारित समीक्षा", "सजग समय नियोजन"],
    },
    consultationDetails: {
      format: STANDARD_FORMAT,
      requiredDetails: STANDARD_BIRTH_DETAILS,
      guidanceNote: STANDARD_NOTE,
    },
  },
];

export const CONFIRMED_SERVICES = ASTROLOGY_SERVICES.filter((s) => s.confirmedByBusiness);

export function getServiceBySlug(slug: string): AstrologyService | undefined {
  return CONFIRMED_SERVICES.find((service) => service.slug === slug);
}
