import type { LocalizedString, ZodiacSignData, ZodiacSlug } from "@/types";

export interface SignMeta {
  slug: ZodiacSlug;
  symbol: string;
  rashiNumber: number;
  name: LocalizedString;
  vedicName: LocalizedString;
  dateRange: LocalizedString;
  element: LocalizedString;
  rulingPlanet: LocalizedString;
  akshara: LocalizedString;
}

export const ZODIAC_SIGNS: ZodiacSignData[] = [
  {
    slug: "aries",
    symbol: "♈",
    rashiNumber: 1,
    name: { en: "Aries", gu: "મેષ", hi: "मेष" },
    vedicName: { en: "Mesha", gu: "મેષ", hi: "मेष" },
    dateRange: { en: "Mar 21 – Apr 19", gu: "૨૧ માર્ચ – ૧૯ એપ્રિલ", hi: "21 मार्च – 19 अप्रैल" },
    element: { en: "Fire", gu: "અગ્નિ", hi: "अग्नि" },
    rulingPlanet: { en: "Mars (Mangal)", gu: "મંગળ", hi: "मंगल" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Energy favors tackling one delayed task before noon. Avoid reacting sharply in quick conversations; steady action earns respect.",
          gu: "બપોર પહેલાં અટકેલું એક મહત્ત્વનું કાર્ય પૂરું કરવા માટે સારો સમય છે. વાતચીતમાં ઉતાવળ કે ગુસ્સો ટાળશો તો માન વધશે.",
          hi: "दोपहर से पहले किसी रुके हुए कार्य को पूरा करने के लिए उत्तम समय है। संवाद में शीघ्रता या क्रोध से बचें, संयम से सम्मान बढ़ेगा।",
        },
        loveAndFamily: {
          en: "An elder or partner appreciates direct honesty paired with warmth. Listen fully before offering solutions at home.",
          gu: "ઘરમાં વડીલો કે જીવનસાથી સાથે પ્રેમપૂર્વકની સ્પષ્ટ વાતચીત સંબંધને મજબૂત કરશે.",
          hi: "घर में बुजुर्गों या जीवनसाथी से स्नेहपूर्ण स्पष्ट संवाद संबंधों को सुदृढ़ करेगा।",
        },
        careerAndFinance: {
          en: "Leadership shows through preparation rather than speed. Double-check figures before approving any urgent payment.",
          gu: "કાર્યક્ષેત્રમાં ઉતાવળ કરતાં પૂર્વતૈયારી વધુ ફાયદાકારક રહેશે. નાણાકીય ચૂકવણી પહેલાં આંકડા ચકાસો.",
          hi: "कार्यस्थल पर जल्दबाजी के बजाय पूर्व तैयारी लाभ देगी। किसी भी भुगतान से पहले विवरण अवश्य जांचें।",
        },
        mindfulness: {
          en: "Channel restless Mars energy through brisk morning walking or Surya Namaskar.",
          gu: "સવારે હળવી કસરત અથવા સૂર્ય નમસ્કાર દ્વારા મંગળની ઊર્જાને સંતુલિત કરો.",
          hi: "प्रातःकाल तेज टहलने या सूर्य नमस्कार से ऊर्जा को सकारात्मक दिशा दें।",
        },
      },
      weekly: {
        overview: {
          en: "Momentum builds steadily from Tuesday onward as pending approvals clear. Keep Friday evenings light for personal recovery.",
          gu: "મંગળવારથી અટકેલા કામોમાં ગતિ આવશે. સપ્તાહના અંતે આરામ અને પરિવાર માટે સમય ફાળવો.",
          hi: "मंगलवार से लंबित कार्यों में गति आएगी। सप्ताहांत में विश्राम और परिवार के लिए समय निकालें।",
        },
        loveAndFamily: {
          en: "Clearing small misunderstandings early prevents unnecessary distance. Plan a simple family meal mid-week.",
          gu: "નાની ગેરસમજો સમયસર દૂર કરવાથી પરિવારમાં આનંદ જળવાઈ રહેશે.",
          hi: "छोटी गलतफहमियों को समय रहते सुलझाने से घर में सौहार्द बना रहेगा।",
        },
        careerAndFinance: {
          en: "New responsibilities test consistency; avoid overcommitting to side projects without clear timelines.",
          gu: "નવી જવાબદારીઓમાં સાતત્ય જાળવો; સમયમર્યાદા વગર નવા કામ હાથમાં ન લો.",
          hi: "नए दायित्वों में निरंतरता बनाए रखें; स्पष्ट समय-सीमा के बिना अतिरिक्त भार न लें।",
        },
        mindfulness: {
          en: "Reduce late-evening screen time to protect restful sleep.",
          gu: "સારી ઊંઘ માટે રાત્રે મોડે સુધી મોબાઇલ કે સ્ક્રીનનો ઉપયોગ ઓછો કરો.",
          hi: "गहरी नींद के लिए रात्रि में स्क्रीन का उपयोग सीमित करें।",
        },
      },
      monthly: {
        overview: {
          en: "This month marks a transition from planning into tangible execution. Courage paired with patience opens doors.",
          gu: "આ મહિનો આયોજનમાંથી નક્કર અમલીકરણ તરફ આગળ વધવાનો છે. સાહસ અને ધીરજનો સંગમ સફળતા આપશે.",
          hi: "यह माह योजना से ठोस क्रियान्वयन की ओर बढ़ने का है। साहस और धैर्य का संतुलन नए अवसर खोलेगा।",
        },
        loveAndFamily: {
          en: "Respect differing viewpoints across generations; shared traditions bring closeness.",
          gu: "વિવિધ પેઢીના વિચારોને માન આપવાથી ઘરમાં શાંતિ અને એકતા વધશે.",
          hi: "परिवार में अलग-अलग दृष्टिकोणों का सम्मान करने से एकता बढ़ेगी।",
        },
        careerAndFinance: {
          en: "Review recurring subscriptions and long-term savings goals before making lifestyle upgrades.",
          gu: "બિનજરૂરી ખર્ચ ઘટાડીને લાંબા ગાળાની બચત પર ધ્યાન આપવું લાભદાયી રહેશે.",
          hi: "अनावश्यक खर्चों की समीक्षा कर दीर्घकालिक बचत पर ध्यान देना हितकर होगा।",
        },
        mindfulness: {
          en: "Recite Hanuman Chalisa or practice quiet breathwork on Tuesdays.",
          gu: "મંગળવારે હનુમાન ચાલીસાના પાઠ અથવા શાંત પ્રાણાયામ મનને સ્થિર રાખશે.",
          hi: "मंगलवार को हनुमान चालीसा पाठ या शांत प्राणायाम से मानसिक स्थिरता मिलेगी।",
        },
      },
    },
  },
  {
    slug: "taurus",
    symbol: "♉",
    rashiNumber: 2,
    name: { en: "Taurus", gu: "વૃષભ", hi: "वृषभ" },
    vedicName: { en: "Vrishabha", gu: "વૃષભ", hi: "वृषभ" },
    dateRange: { en: "Apr 20 – May 20", gu: "૨૦ એપ્રિલ – ૨૦ મે", hi: "20 अप्रैल – 20 मई" },
    element: { en: "Earth", gu: "પૃથ્વી", hi: "पृथ्वी" },
    rulingPlanet: { en: "Venus (Shukra)", gu: "શુક્ર", hi: "शुक्र" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Comfort and practicality guide your day well. A calm conversation resolves a matter that felt stuck earlier this week.",
          gu: "આજે વ્યવહારુ અભિગમ અને શાંત સ્વભાવથી અટકેલા પ્રશ્નનો સરળ ઉકેલ મળી જશે.",
          hi: "आज व्यावहारिक दृष्टिकोण और शांत स्वभाव से किसी पुराने विषय का सहज समाधान निकलेगा।",
        },
        loveAndFamily: {
          en: "Small thoughtful gestures matter far more than grand promises. Spend unhurried time with loved ones tonight.",
          gu: "મોટા વચનો કરતાં નાની કાળજી સંબંધોમાં વધુ મીઠાશ લાવશે. સાંજે પરિવાર સાથે શાંત સમય વિતાવો.",
          hi: "बड़े वादों से अधिक छोटे स्नेहपूर्ण प्रयास रिश्तों में मधुरता लाएंगे। शाम को परिवार संग समय बिताएं।",
        },
        careerAndFinance: {
          en: "Favorable for organizing accounts, contracts, or property paperwork. Hold off on impulsive luxury purchases.",
          gu: "હિસાબ, દસ્તાવેજ કે મિલકત સંબંધિત કામ માટે ઉત્તમ દિવસ છે. મોજશોખના અચાનક ખર્ચ ટાળો.",
          hi: "लेखा-जोखा, अनुबंध या संपत्ति से जुड़े कार्यों के लिए अनुकूल दिन है। अनावश्यक विलासिता खर्च से बचें।",
        },
        mindfulness: {
          en: "Warm herbal tea and unhurried music help unwind shoulder and neck tension.",
          gu: "શાંત સંગીત અને હળવો આરામ શરીરનો થાક અને તણાવ દૂર કરશે.",
          hi: "मधुर संगीत और शांत विश्राम तन-मन के तनाव को कम करेगा।",
        },
      },
      weekly: {
        overview: {
          en: "Stability returns to your routine as financial and domestic priorities fall neatly into place.",
          gu: "દિનચર્યામાં સ્થિરતા આવશે અને નાણાકીય તેમજ ઘરની જવાબદારીઓ સુવ્યવસ્થિત થશે.",
          hi: "दिनचर्या में स्थिरता लौटेगी और आर्थिक व घरेलू प्राथमिकताएं व्यवस्थित होंगी।",
        },
        loveAndFamily: {
          en: "Guests or relatives may bring cheerful news; balance hospitality with your need for rest.",
          gu: "સગાંસંબંધીઓ તરફથી શુભ સમાચાર મળી શકે છે; વ્યસ્તતા વચ્ચે પૂરતો આરામ લેવો.",
          hi: "परिजनों से सुखद समाचार मिल सकता है; व्यस्तता के बीच विश्राम का ध्यान रखें।",
        },
        careerAndFinance: {
          en: "Clients and colleagues value your reliability; steady negotiation brings fair terms.",
          gu: "તમારી વિશ્વસનીયતા કાર્યક્ષેત્રમાં નવી તકો અને યોગ્ય વળતર અપાવશે.",
          hi: "आपकी विश्वसनीयता कार्यक्षेत्र में सम्मान और उचित लाभ दिलाएगी।",
        },
        mindfulness: {
          en: "Spend time barefoot on grass or tend to indoor plants for earthy calm.",
          gu: "કુદરતની નજીક રહેવાથી અને છોડની સંભાળ રાખવાથી માનસિક શાંતિ મળશે.",
          hi: "प्रकृति के सान्निध्य में समय बिताने से मन को गहन शांति मिलेगी।",
        },
      },
      monthly: {
        overview: {
          en: "Material security strengthens when paired with adaptability. Reassess old habits that no longer serve your growth.",
          gu: "પરિસ્થિતિ પ્રમાણે અનુકૂલન સાધવાથી આર્થિક મજબૂતી વધશે. જૂની નડતરરૂપ આદતો છોડવાનો સમય છે.",
          hi: "लचीलेपन के साथ आर्थिक सुरक्षा सुदृढ़ होगी। पुरानी अनुपयोगी आदतों को बदलने का समय है।",
        },
        loveAndFamily: {
          en: "Home improvements or auspicious family gatherings lift domestic spirits.",
          gu: "ઘરમાં સુધારા-વધારા કે શુભ પ્રસંગથી પરિવારમાં ઉત્સાહનું વાતાવરણ રહેશે.",
          hi: "घर की साज-सज्जा या मांगलिक आयोजन से पारिवारिक वातावरण आनंदमय रहेगा।",
        },
        careerAndFinance: {
          en: "Conservative, well-researched investments outperform speculative risks.",
          gu: "જોખમી સાહસો કરતાં સુરક્ષિત અને સમજદારીપૂર્વકનું રોકાણ વધુ સારું રહેશે.",
          hi: "जोखिम भरे निवेश के बजाय सुरक्षित और सोचा-समझा निवेश श्रेष्ठ रहेगा।",
        },
        mindfulness: {
          en: "Practice gratitude and charity of white grains or sweets on Fridays.",
          gu: "શુક્રવારે કૃતજ્ઞતા વ્યક્ત કરવી અને યથાશક્તિ દાન કરવું શુભ રહેશે.",
          hi: "शुक्रवार को कृतज्ञता भाव और यथाशक्ति दान करना अत्यंत शुभ रहेगा।",
        },
      },
    },
  },
  {
    slug: "gemini",
    symbol: "♊",
    rashiNumber: 3,
    name: { en: "Gemini", gu: "મિથુન", hi: "मिथुन" },
    vedicName: { en: "Mithuna", gu: "મિથુન", hi: "मिथुन" },
    dateRange: { en: "May 21 – Jun 20", gu: "૨૧ મે – ૨૦ જૂન", hi: "21 मई – 20 जून" },
    element: { en: "Air", gu: "વાયુ", hi: "वायु" },
    rulingPlanet: { en: "Mercury (Budha)", gu: "બુધ", hi: "बुध" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Ideas flow quickly today—capture them in writing so nothing important slips away amid busy calls.",
          gu: "આજે નવા વિચારોની ગતિ તેજ રહેશે; મહત્ત્વની વાતો લખી રાખવાથી કામ સરળ બનશે.",
          hi: "आज विचारों का प्रवाह तेज रहेगा; महत्वपूर्ण बिंदुओं को लिखकर रखने से कार्य आसान होंगे।",
        },
        loveAndFamily: {
          en: "A playful or light-hearted chat eases tension with a sibling or close friend.",
          gu: "ભાઈ-બહેન કે નજીકના મિત્ર સાથે હળવાશભર્યો સંવાદ મનનો ભાર હળવો કરશે.",
          hi: "भाई-बहन या मित्र के साथ सहज संवाद मन का तनाव कम करेगा।",
        },
        careerAndFinance: {
          en: "Excellent day for presentations, teaching, writing, or client follow-ups. Verify email/message attachments before sending.",
          gu: "રજૂઆત, શિક્ષણ, લેખન કે ગ્રાહક સંપર્ક માટે શ્રેષ્ઠ દિવસ. દસ્તાવેજ મોકલતા પહેલાં ચકાસો.",
          hi: "प्रस्तुति, शिक्षण, लेखन या क्लाइंट संवाद के लिए उत्तम दिन। संदेश भेजने से पहले विवरण जांचें।",
        },
        mindfulness: {
          en: "Give your mind a 15-minute quiet pause away from notifications mid-afternoon.",
          gu: "બપોરે ૧૫ મિનિટ ફોનથી દૂર રહી મનને શાંત વિરામ આપો.",
          hi: "दोपहर में 15 मिनट सूचनाओं से दूर रहकर मन को शांत विश्राम दें।",
        },
      },
      weekly: {
        overview: {
          en: "Networking and short travel bring useful insights; prioritize depth over scattering your attention across too many threads.",
          gu: "સંપર્કો અને ટૂંકી મુસાફરી લાભદાયી રહેશે; એક સાથે અનેક કામમાં ધ્યાન વિખેરશો નહીં.",
          hi: "जनसंपर्क और छोटी यात्राएं लाभप्रद रहेंगी; एक साथ बहुत कार्यों में ध्यान न बंटने दें।",
        },
        loveAndFamily: {
          en: "Be present without multitasking during family conversations.",
          gu: "પરિવાર સાથે વાત કરતી વખતે પૂરું ધ્યાન તેમની વાત પર આપો.",
          hi: "परिवार से बातचीत के समय अन्य कार्यों में उलझने के बजाय पूरा ध्यान दें।",
        },
        careerAndFinance: {
          en: "Read fine print carefully on renewals, software plans, or service agreements.",
          gu: "કરાર કે નવીનીકરણની શરતો ધ્યાનથી વાંચ્યા પછી જ નિર્ણય લો.",
          hi: "किसी भी अनुबंध या नवीनीकरण की शर्तें ध्यानपूर्वक पढ़कर ही सहमति दें।",
        },
        mindfulness: {
          en: "Journaling before bed settles an overactive thought cycle.",
          gu: "સૂતા પહેલાં ડાયરીમાં વિચારો લખવાથી મન શાંત થશે.",
          hi: "सोने से पहले अपने विचार लिखने से मानसिक चंचलता शांत होगी।",
        },
      },
      monthly: {
        overview: {
          en: "Learning a new skill or refining communication unlocks fresh confidence throughout the month.",
          gu: "નવું કૌશલ્ય શીખવાથી અને સંવાદ કુશળતા સુધારવાથી આખા મહિનામાં આત્મવિશ્વાસ વધશે.",
          hi: "नया कौशल सीखने और संवाद निखारने से पूरे माह नया आत्मविश्वास प्राप्त होगा।",
        },
        loveAndFamily: {
          en: "Clear expectations around shared schedules prevent weekend friction.",
          gu: "સમયપત્રક અંગે પહેલેથી સ્પષ્ટતા રાખવાથી સપ્તાહાંતમાં સુમેળ રહેશે.",
          hi: "पारिवारिक समय-सारणी पर पहले से स्पष्ट चर्चा गलतफहमियों से बचाएगी।",
        },
        careerAndFinance: {
          en: "Multiple income ideas may surface—test one carefully before investing heavily.",
          gu: "નવા વિચારોમાંથી સૌથી વ્યવહારુ વિકલ્પ પસંદ કરીને ધીમે ધીમે આગળ વધો.",
          hi: "नए विचारों में से सबसे व्यावहारिक विकल्प को परखकर ही आगे बढ़ें।",
        },
        mindfulness: {
          en: "Observe silence for 10 minutes on Wednesday mornings to sharpen clarity.",
          gu: "બુધવારે સવારે ૧૦ મિનિટ મૌન પાળવાથી એકાગ્રતા વધશે.",
          hi: "बुधवार प्रातः 10 मिनट का मौन अभ्यास एकाग्रता को बढ़ाएगा।",
        },
      },
    },
  },
  {
    slug: "cancer",
    symbol: "♋",
    rashiNumber: 4,
    name: { en: "Cancer", gu: "કર્ક", hi: "कर्क" },
    vedicName: { en: "Karka", gu: "કર્ક", hi: "कर्क" },
    dateRange: { en: "Jun 21 – Jul 22", gu: "૨૧ જૂન – ૨૨ જુલાઈ", hi: "21 जून – 22 जुलाई" },
    element: { en: "Water", gu: "જળ", hi: "जल" },
    rulingPlanet: { en: "Moon (Chandra)", gu: "ચંદ્ર", hi: "चंद्र" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Intuition is keen today; trust your quiet inner gauge rather than external noise when pacing your day.",
          gu: "આજે તમારી અંતઃપ્રેરણા પ્રબળ રહેશે; બહારના ઘોંઘાટ કરતાં મનના શાંત અવાજ પર વિશ્વાસ રાખો.",
          hi: "आज आपका अंतर्ज्ञान प्रबल रहेगा; बाहरी शोर के बजाय अपने शांत विवेक पर विश्वास रखें।",
        },
        loveAndFamily: {
          en: "Emotional warmth centers around home and motherly figures. Offer comfort without absorbing everyone else's worry.",
          gu: "માતા અને પરિવાર પ્રત્યે લાગણીશીલ જોડાણ વધશે; સૌની કાળજી લો પરંતુ અકારણ ચિંતા ન કરો.",
          hi: "माता और परिवार के प्रति स्नेह गहरा होगा; सहयोग दें पर अनावश्यक चिंता अपने ऊपर न लें।",
        },
        careerAndFinance: {
          en: "Behind-the-scenes planning goes smoothly. Keep sensitive business plans confidential until finalized.",
          gu: "શાંતિથી કરેલું આયોજન સફળ થશે. મહત્ત્વની યોજનાઓ પૂર્ણ ન થાય ત્યાં સુધી ગુપ્ત રાખો.",
          hi: "शांत वातावरण में की गई योजनाएं सफल होंगी। महत्वपूर्ण निर्णय पूरे होने तक गोपनीय रखें।",
        },
        mindfulness: {
          en: "Stay hydrated and take five slow breaths whenever mood shifts arise.",
          gu: "પૂરતું પાણી પીવો અને મન વિચલિત થાય ત્યારે ઊંડા શ્વાસ લો.",
          hi: "पर्याप्त जल पिएं और भावनात्मक उतार-चढ़ाव में गहरी सांसों का अभ्यास करें।",
        },
      },
      weekly: {
        overview: {
          en: "A nurturing week that rewards emotional boundaries and steady care for domestic peace.",
          gu: "ઘરેલું શાંતિ અને ભાવનાત્મક સંતુલન જાળવવા માટે આ અઠવાડિયું ઉત્તમ છે.",
          hi: "घरेलू शांति और भावनात्मक संतुलन के लिए यह सप्ताह अत्यंत अनुकूल है।",
        },
        loveAndFamily: {
          en: "Old family memories foster closeness; forgive minor past hurts gently.",
          gu: "જૂની સુખદ યાદો પરિવારને નજીક લાવશે; નાની નારાજગી ભૂલીને આગળ વધો.",
          hi: "पुरानी सुखद स्मृतियां अपनों को करीब लाएंगी; छोटी बातों को क्षमा कर आगे बढ़ें।",
        },
        careerAndFinance: {
          en: "Team support improves mid-week; prioritize household budgeting cleanly.",
          gu: "સપ્તાહના મધ્યમાં સહકર્મીઓનો સહકાર મળશે; ઘરના બજેટનું આયોજન વ્યવસ્થિત રહેશે.",
          hi: "सप्ताह के मध्य में सहकर्मियों का सहयोग मिलेगा; घरेलू बजट व्यवस्थित रहेगा।",
        },
        mindfulness: {
          en: "Moonlit evening walks or soothing prayer calm restless feelings.",
          gu: "સાંજે શાંત વાતાવરણમાં ચાલવાથી અને પ્રાર્થનાથી મન પ્રસન્ન રહેશે.",
          hi: "संध्या समय शांत टहलने और प्रार्थना से मन को शीतलता मिलेगी।",
        },
      },
      monthly: {
        overview: {
          en: "Inner resilience deepens this month, helping you handle family and work changes with poise.",
          gu: "આ મહિને આંતરિક મજબૂતી વધશે, જેનાથી ઘર અને કામના ફેરફારો શાંતિથી સંભાળી શકશો.",
          hi: "इस माह आंतरिक दृढ़ता बढ़ेगी, जिससे आप पारिवारिक और कार्य परिवर्तनों को सहजता से संभाल पाएंगे।",
        },
        loveAndFamily: {
          en: "Real estate, home comfort, or elder care matters receive favorable clarity.",
          gu: "ઘર, મિલકત કે વડીલોની સંભાળ અંગેના નિર્ણયોમાં યોગ્ય દિશા મળશે.",
          hi: "गृह-संपत्ति या बुजुर्गों की देखभाल से जुड़े विषयों में स्पष्टता आएगी।",
        },
        careerAndFinance: {
          en: "Steady saving builds peace of mind; avoid lending money out of guilt.",
          gu: "નિયમિત બચત માનસિક શાંતિ આપશે; લાગણીમાં આવીને નાણાં ઉધાર ન આપો.",
          hi: "नियमित बचत मन को सुरक्षा देगी; भावुकता में आकर धन उधार देने से बचें।",
        },
        mindfulness: {
          en: "Offer water or milk peacefully on Mondays as a traditional grounding practice.",
          gu: "સોમવારે શિવ આરાધના કે શાંત ધ્યાન કરવાથી ચંદ્ર બળ મજબૂત થશે.",
          hi: "सोमवार को शिव आराधना और शांत ध्यान से मानसिक शांति सुदृढ़ होगी।",
        },
      },
    },
  },
  {
    slug: "leo",
    symbol: "♌",
    rashiNumber: 5,
    name: { en: "Leo", gu: "સિંહ", hi: "सिंह" },
    vedicName: { en: "Simha", gu: "સિંહ", hi: "सिंह" },
    dateRange: { en: "Jul 23 – Aug 22", gu: "૨૩ જુલાઈ – ૨૨ ઓગસ્ટ", hi: "23 जुलाई – 22 अगस्त" },
    element: { en: "Fire", gu: "અગ્નિ", hi: "अग्नि" },
    rulingPlanet: { en: "Sun (Surya)", gu: "સૂર્ય", hi: "सूर्य" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Natural dignity opens doors today. Lead by lifting others' morale rather than insisting on having the final word.",
          gu: "આજે તમારું ગૌરવ અને આત્મવિશ્વાસ સફળતા અપાવશે. અન્ય લોકોને પ્રોત્સાહિત કરીને નેતૃત્વ કરો.",
          hi: "आज आपकी गरिमा और आत्मविश्वास मार्ग प्रशस्त करेंगे। दूसरों का उत्साह बढ़ाकर नेतृत्व करें।",
        },
        loveAndFamily: {
          en: "Warm generosity brightens relationships; watch out for pride turning a small debate into a standoff.",
          gu: "ઉદારતાથી સંબંધો ખીલી ઉઠશે; નાની ચર્ચામાં અહંકાર વચ્ચે ન આવે તેનું ધ્યાન રાખો.",
          hi: "उदार स्वभाव से संबंधों में गर्माहट आएगी; छोटी बहस में अहंकार को आड़े न आने दें।",
        },
        careerAndFinance: {
          en: "Visibility with seniors or clients is strong—present completed work clearly and credit teammates fairly.",
          gu: "ઉપરી અધિકારીઓ કે ગ્રાહકો સમક્ષ તમારી કામગીરીની પ્રશંસા થશે.",
          hi: "वरिष्ठों या ग्राहकों के समक्ष आपकी कार्यकुशलता की सराहना होगी।",
        },
        mindfulness: {
          en: "Greet the morning sun for a few minutes to center vitality.",
          gu: "સવારે થોડી મિનિટ સૂર્યપ્રકાશમાં રહી સૂર્ય અર્ઘ્ય કે નમસ્કાર કરો.",
          hi: "प्रातःकाल कुछ समय सूर्य की किरणों में रहकर सूर्य नमस्कार या अर्घ्य अर्पित करें।",
        },
      },
      weekly: {
        overview: {
          en: "Creative projects gain traction when you pair vision with structured follow-through.",
          gu: "સર્જનાત્મક વિચારોને વ્યવસ્થિત આયોજનનો સાથ મળવાથી સારાં પરિણામો આવશે.",
          hi: "रचनात्मक योजनाओं को व्यवस्थित क्रियान्वयन से जोड़ने पर उत्तम सफलता मिलेगी।",
        },
        loveAndFamily: {
          en: "Children or younger relatives look up to your encouragement this week.",
          gu: "સંતાનો કે નાના સભ્યોને તમારા પ્રોત્સાહનથી નવો ઉત્સાહ મળશે.",
          hi: "संतान या परिवार के छोटे सदस्यों को आपके मार्गदर्शन से प्रेरणा मिलेगी।",
        },
        careerAndFinance: {
          en: "Recognition builds gradually; verify tax or official filings ahead of deadlines.",
          gu: "કાર્યક્ષેત્રમાં પ્રતિષ્ઠા વધશે; સરકારી કે હિસાબી કામ સમયસર પૂરાં કરો.",
          hi: "कार्यक्षेत्र में मान बढ़ेगा; कर या आधिकारिक कार्य समय से पहले पूरे करें।",
        },
        mindfulness: {
          en: "Keep posture upright and take screen breaks to ease upper-back stiffness.",
          gu: "બેસવાની યોગ્ય સ્થિતિ જાળવો અને કામ વચ્ચે થોડો વિરામ લો.",
          hi: "सीधी मुद्रा बनाए रखें और कार्य के बीच थोड़ा विश्राम लें।",
        },
      },
      monthly: {
        overview: {
          en: "A month of purposeful expression and steady authority. Humility makes your leadership magnetic.",
          gu: "ઉદ્દેશ્યપૂર્ણ કાર્ય અને પ્રતિષ્ઠા વધારતો મહિનો છે. નમ્રતા તમારા વ્યક્તિત્વને વધુ તેજસ્વી બનાવશે.",
          hi: "यह माह सार्थक अभिव्यक्ति और प्रभाव वृद्धि का है। विनम्रता आपके नेतृत्व को और निखारेगी।",
        },
        loveAndFamily: {
          en: "Celebrations or family milestones create cherished moments together.",
          gu: "પારિવારિક શુભ પ્રસંગો કે ઉજવણીથી ઘરમાં ખુશીઓ આવશે.",
          hi: "पारिवारिक उत्सव या शुभ अवसर साथ में सुखद स्मृतियां बनाएंगे।",
        },
        careerAndFinance: {
          en: "Long-term reputation brings steadier reward than short-term shortcuts.",
          gu: "ટૂંકા લાભ કરતાં લાંબા ગાળાની શાખ અને પ્રામાણિકતા વધુ ફળદાયી રહેશે.",
          hi: "त्वरित लाभ के बजाय दीर्घकालिक प्रतिष्ठा और ईमानदारी अधिक फल देगी।",
        },
        mindfulness: {
          en: "Offer morning water to Surya (Surya Arghya) on Sundays.",
          gu: "રવિવારે સવારે તાંબાના લોટાથી સૂર્યદેવને અર્ઘ્ય અર્પણ કરો.",
          hi: "रविवार प्रातः सूर्यदेव को जल अर्पित करना आत्मबल बढ़ाएगा।",
        },
      },
    },
  },
  {
    slug: "virgo",
    symbol: "♍",
    rashiNumber: 6,
    name: { en: "Virgo", gu: "કન્યા", hi: "कन्या" },
    vedicName: { en: "Kanya", gu: "કન્યા", hi: "कन्या" },
    dateRange: { en: "Aug 23 – Sep 22", gu: "૨૩ ઓગસ્ટ – ૨૨ સપ્ટેમ્બર", hi: "23 अगस्त – 22 सितंबर" },
    element: { en: "Earth", gu: "પૃથ્વી", hi: "पृथ्वी" },
    rulingPlanet: { en: "Mercury (Budha)", gu: "બુધ", hi: "बुध" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Clarity comes from simplifying your checklist. Focus on solving one practical bottleneck rather than perfecting everything.",
          gu: "આજે કામની યાદી સરળ રાખવાથી સ્પષ્ટતા મળશે. નાની ખામીઓ પર વધુ ચિંતા ન કરો.",
          hi: "आज कार्यों की सूची सरल रखने से स्पष्टता बढ़ेगी। हर छोटी बात में पूर्णता खोजने का तनाव न लें।",
        },
        loveAndFamily: {
          en: "Show affection through helpfulness, yet avoid offering unsolicited corrections to family members.",
          gu: "પરિવારને મદદરૂપ બનો, પરંતુ વાતવાતમાં ભૂલો કાઢવાનું ટાળો.",
          hi: "परिवार के प्रति सहयोगी बनें, पर अनावश्यक टोकने या सुधारने से बचें।",
        },
        careerAndFinance: {
          en: "Sharp analytical focus helps spot an overlooked error in schedules, budgets, or documents.",
          gu: "તમારી બારીકાઈભરી નજરથી હિસાબ કે દસ્તાવેજની જૂની ભૂલ સુધરી જશે.",
          hi: "आपकी सूक्ष्म दृष्टि से बजट या दस्तावेजों की कोई अनदेखी त्रुटि ठीक हो जाएगी।",
        },
        mindfulness: {
          en: "Favor light, freshly cooked meals and gentle evening stretching.",
          gu: "સાદો અને તાજો આહાર તેમજ સાંજે હળવું સ્ટ્રેચિંગ સ્વાસ્થ્ય જાળવશે.",
          hi: "सादा ताजा भोजन और संध्या समय हल्का व्यायाम स्वास्थ्य के लिए उत्तम रहेगा।",
        },
      },
      weekly: {
        overview: {
          en: "Health routines, workspace organization, and steady service bring quiet satisfaction all week.",
          gu: "નિયમિત દિનચર્યા, સ્વચ્છ કાર્યસ્થળ અને સેવાભાવ આખા અઠવાડિયે સંતોષ આપશે.",
          hi: "नियमित दिनचर्या, व्यवस्थित कार्यस्थल और सेवा-भाव पूरे सप्ताह संतोष प्रदान करेंगे।",
        },
        loveAndFamily: {
          en: "Practical support for a loved one strengthens unspoken trust.",
          gu: "કોઈ પ્રિયજનને મુશ્કેલીમાં વ્યવહારુ મદદ કરવાથી વિશ્વાસ વધુ ગાઢ બનશે.",
          hi: "किसी प्रियजन को व्यावहारिक सहायता देने से आपसी विश्वास और गहरा होगा।",
        },
        careerAndFinance: {
          en: "Methodical progress impresses discerning clients; keep receipts and records organized.",
          gu: "વ્યવસ્થિત કામગીરીથી ગ્રાહકોનો વિશ્વાસ વધશે; નાણાકીય નોંધ સાચવી રાખો.",
          hi: "व्यवस्थित कार्यशैली से ग्राहकों का विश्वास बढ़ेगा; वित्तीय रिकॉर्ड संभालकर रखें।",
        },
        mindfulness: {
          en: "Take a brief pause from self-criticism and acknowledge daily progress.",
          gu: "પોતાની ટીકા કરવાને બદલે રોજની નાની પ્રગતિનો આનંદ માણો.",
          hi: "स्वयं की आलोचना छोड़कर अपनी दैनिक प्रगति को स्वीकारें।",
        },
      },
      monthly: {
        overview: {
          en: "Refinement of habits produces lasting results in wellness, study, and professional craft.",
          gu: "દિનચર્યામાં નાના સુધારા સ્વાસ્થ્ય, અભ્યાસ અને વ્યવસાયમાં લાંબા ગાળાનો લાભ આપશે.",
          hi: "दैनिक आदतों में सुधार स्वास्थ्य, अध्ययन और कार्यकुशलता में स्थायी लाभ देगा।",
        },
        loveAndFamily: {
          en: "Patience with household routines keeps harmony smooth across busy weeks.",
          gu: "ઘરની વ્યવસ્થામાં ધીરજ રાખવાથી વ્યસ્ત દિવસોમાં પણ શાંતિ રહેશે.",
          hi: "घरेलू व्यवस्थाओं में धैर्य रखने से व्यस्त दिनों में भी सौहार्द बना रहेगा।",
        },
        careerAndFinance: {
          en: "Skill specialization and careful budgeting position you steadily ahead.",
          gu: "વિશેષ કૌશલ્ય અને સચોટ બજેટ તમને આર્થિક રીતે આગળ રાખશે.",
          hi: "विशेष कौशल और सटीक बजट प्रबंधन आपको आर्थिक रूप से मजबूत रखेगा।",
        },
        mindfulness: {
          en: "Practice Vishnu Sahasranama or quiet mindfulness on Wednesdays.",
          gu: "બુધવારે વિષ્ણુ સહસ્રનામ કે શાંત ધ્યાન કરવાથી મન પ્રફુલ્લિત રહેશે.",
          hi: "बुधवार को विष्णु सहस्रनाम पाठ या शांत ध्यान से मानसिक स्पष्टता बढ़ेगी।",
        },
      },
    },
  },
  {
    slug: "libra",
    symbol: "♎",
    rashiNumber: 7,
    name: { en: "Libra", gu: "તુલા", hi: "तुला" },
    vedicName: { en: "Tula", gu: "તુલા", hi: "तुला" },
    dateRange: { en: "Sep 23 – Oct 22", gu: "૨૩ સપ્ટેમ્બર – ૨૨ ઓક્ટોબર", hi: "23 सितंबर – 22 अक्टूबर" },
    element: { en: "Air", gu: "વાયુ", hi: "वायु" },
    rulingPlanet: { en: "Venus (Shukra)", gu: "શુક્ર", hi: "शुक्र" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Harmony returns when you make a clear decision instead of postponing it to please everyone.",
          gu: "બધાને ખુશ રાખવા નિર્ણય ટાળવાને બદલે સ્પષ્ટ નિર્ણય લેશો તો મન હળવું થશે.",
          hi: "सभी को संतुष्ट करने के चक्कर में निर्णय टालने के बजाय स्पष्ट फैसला लेने से शांति मिलेगी।",
        },
        loveAndFamily: {
          en: "Partnerships thrive on fairness and shared beauty; listen openly to your partner's perspective.",
          gu: "જીવનસાથીના વિચારોને ખુલ્લા મનથી સાંભળવાથી સંબંધમાં સંતુલન વધશે.",
          hi: "जीवनसाथी के दृष्टिकोण को खुले मन से सुनने से रिश्तों में संतुलन बढ़ेगा।",
        },
        careerAndFinance: {
          en: "Negotiations, partnerships, and design or advisory roles flow well. Balance aesthetics with realistic pricing.",
          gu: "ભાગીદારી, વાટાઘાટો અને સલાહકારી કામમાં સફળતા મળશે.",
          hi: "साझेदारी, संवाद और परामर्श से जुड़े कार्यों में उत्तम प्रगति होगी।",
        },
        mindfulness: {
          en: "Create calm order in your desk or living corner to refresh focus.",
          gu: "તમારા ટેબલ કે ઓરડાને સુઘડ રાખવાથી મન પ્રસન્ન અને એકાગ્ર રહેશે.",
          hi: "अपने कार्यस्थल या कक्ष को व्यवस्थित रखने से मानसिक ताजगी मिलेगी।",
        },
      },
      weekly: {
        overview: {
          en: "Social invitations and collaborative tasks peak mid-week; protect quiet time to recharge.",
          gu: "મિલન-મુલાકાત અને સહયોગી કાર્યો વધશે; વ્યસ્તતા વચ્ચે થોડો એકાંત સમય જાળવો.",
          hi: "सामाजिक मेलजोल और सहयोगी कार्य बढ़ेंगे; व्यस्तता के बीच एकांत समय भी बचाकर रखें।",
        },
        loveAndFamily: {
          en: "Mutual compromise heals a lingering disagreement gracefully.",
          gu: "પરસ્પર સમજદારીથી જૂનો મતભેદ શાંતિપૂર્વક ઉકેલાઈ જશે.",
          hi: "परस्पर समझदारी से कोई पुराना मतभेद सहजता से समाप्त होगा।",
        },
        careerAndFinance: {
          en: "Shared expenses or partnership terms benefit from transparent written agreements.",
          gu: "ભાગીદારી કે સહિયારા ખર્ચમાં લેખિત સ્પષ્ટતા રાખવી હિતાવહ છે.",
          hi: "साझेदारी या संयुक्त खर्चों में लिखित स्पष्टता रखना लाभदायक रहेगा।",
        },
        mindfulness: {
          en: "Alternate-nostril breathing (Anulom Vilom) restores inner equilibrium.",
          gu: "અનુલોમ-વિલોમ પ્રાણાયામ મનનું સંતુલન જાળવવામાં મદદ કરશે.",
          hi: "अनुलोम-विलोम प्राणायाम आंतरिक संतुलन को बनाए रखेगा।",
        },
      },
      monthly: {
        overview: {
          en: "Relationships and creative ventures mature gracefully when rooted in mutual respect and clear boundaries.",
          gu: "પરસ્પર આદર અને સ્પષ્ટ મર્યાદાઓથી સંબંધો અને સર્જનાત્મક કાર્યોમાં પરિપક્વતા આવશે.",
          hi: "पारस्परिक सम्मान और स्पष्ट सीमाओं से संबंधों तथा रचनात्मक कार्यों में परिपक्वता आएगी।",
        },
        loveAndFamily: {
          en: "Favorable month for engagement discussions, family harmony, and artistic pursuits.",
          gu: "સગાઈ-લગ્નની વાતચીત અને પારિવારિક સુમેળ માટે શુભ મહિનો છે.",
          hi: "विवाह-सगाई चर्चा, पारिवारिक सौहार्द और कलात्मक रुचियों के लिए शुभ माह है।",
        },
        careerAndFinance: {
          en: "Avoid over-spending on appearances; prioritize balanced long-term savings.",
          gu: "દેખાડાના ખર્ચ ટાળીને સંતુલિત બચત પર ધ્યાન કેન્દ્રિત કરો.",
          hi: "दिखावे के खर्चों से बचकर संतुलित बचत को प्राथमिकता दें।",
        },
        mindfulness: {
          en: "Keep Friday evenings calm with devotional music or prayer.",
          gu: "શુક્રવારે સાંજે ભક્તિ સંગીત કે પ્રાર્થનાથી મન શાંત રહેશે.",
          hi: "शुक्रवार संध्या को भक्ति संगीत या प्रार्थना से मन को शांति मिलेगी।",
        },
      },
    },
  },
  {
    slug: "scorpio",
    symbol: "♏",
    rashiNumber: 8,
    name: { en: "Scorpio", gu: "વૃશ્ચિક", hi: "वृश्चिक" },
    vedicName: { en: "Vrishchika", gu: "વૃશ્ચિક", hi: "वृश्चिक" },
    dateRange: { en: "Oct 23 – Nov 21", gu: "૨૩ ઓક્ટોબર – ૨૧ નવેમ્બર", hi: "23 अक्टूबर – 21 नवंबर" },
    element: { en: "Water", gu: "જળ", hi: "जल" },
    rulingPlanet: { en: "Mars (Mangal)", gu: "મંગળ", hi: "मंगल" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Depth and quiet observation give you a clear edge today. Avoid power struggles and act only on verified facts.",
          gu: "આજે તમારી ઊંડી સૂઝ અને શાંત નિરીક્ષણશક્તિ મદદરૂપ બનશે. વિવાદથી દૂર રહો.",
          hi: "आज आपकी गहन सूझ-बूझ और शांत अवलोकन शक्ति सहायक सिद्ध होगी। व्यर्थ के विवाद से बचें।",
        },
        loveAndFamily: {
          en: "Trust grows when you share feelings honestly instead of testing others silently.",
          gu: "મનમાં વાત રાખવાને બદલે વિશ્વાસથી ખુલ્લો સંવાદ કરવાથી નિકટતા વધશે.",
          hi: "मन में संदेह रखने के बजाय विश्वास के साथ अपनी बात कहने से रिश्तों में निकटता बढ़ेगी।",
        },
        careerAndFinance: {
          en: "Strong day for research, auditing, strategy, and resolving long-pending tax or insurance tasks.",
          gu: "સંશોધન, વ્યૂહરચના, વીમા કે અટકેલા હિસાબી કામ પૂર્ણ કરવા માટે સારો દિવસ છે.",
          hi: "शोध, रणनीति, बीमा या लंबित वित्तीय कार्यों को सुलझाने के लिए उत्तम दिन है।",
        },
        mindfulness: {
          en: "Let go of one old resentment consciously during quiet meditation.",
          gu: "શાંત ધ્યાનમાં જૂની કડવાશ છોડીને મનને હળવું બનાવો.",
          hi: "शांत ध्यान में किसी पुरानी कटुता को छोड़कर मन को हल्का करें।",
        },
      },
      weekly: {
        overview: {
          en: "Transformation works quietly in your favor this week as distractions fall away.",
          gu: "બિનજરૂરી અવરોધો દૂર થતાં આ અઠવાડિયે તમારી એકાગ્રતા અને શક્તિ વધશે.",
          hi: "अनावश्यक भटकाव दूर होने से इस सप्ताह आपकी एकाग्रता और संकल्प शक्ति बढ़ेगी।",
        },
        loveAndFamily: {
          en: "Protect family privacy and support a relative who confides in you.",
          gu: "પરિવારની ગોપનીયતા જાળવો અને વિશ્વાસથી વાત કરનાર સ્વજનને સાથ આપો.",
          hi: "पारिवारिक गोपनीयता बनाए रखें और विश्वास करने वाले परिजन का संबल बनें।",
        },
        careerAndFinance: {
          en: "Steady discipline resolves a complex assignment; review shared investments prudently.",
          gu: "ધીરજ અને નિષ્ઠાથી જટિલ કામ પૂર્ણ થશે; સહિયારા રોકાણોની સમીક્ષા કરો.",
          hi: "धैर्य और निष्ठा से जटिल कार्य पूर्ण होंगे; संयुक्त निवेशों की सावधानी से समीक्षा करें।",
        },
        mindfulness: {
          en: "Drink warm water, avoid spicy late dinners, and rest deeply.",
          gu: "રાત્રે હળવો ખોરાક લો અને પૂરતો આરામ કરો.",
          hi: "रात्रि में हल्का भोजन लें और पर्याप्त विश्राम करें।",
        },
      },
      monthly: {
        overview: {
          en: "Focused determination turns quiet groundwork into durable strength over the coming weeks.",
          gu: "દ્રઢ નિશ્ચય અને શાંત મહેનત આવનારા સપ્તાહોમાં મજબૂત પરિણામ આપશે.",
          hi: "दृढ़ संकल्प और शांत परिश्रम आने वाले सप्ताहों में स्थायी मजबूती प्रदान करेगा।",
        },
        loveAndFamily: {
          en: "Deep emotional honesty strengthens loyal bonds across the household.",
          gu: "સાચી લાગણી અને વફાદારી ઘરના સંબંધોને અતૂટ બનાવશે.",
          hi: "सच्ची भावनात्मक ईमानदारी परिवार के रिश्तों को अटूट बनाएगी।",
        },
        careerAndFinance: {
          en: "Debt reduction and emergency savings bring noticeable relief.",
          gu: "દેવું ઘટાડવા અને કટોકટી ભંડોળ વધારવા માટે અનુકૂળ સમય છે.",
          hi: "ऋण कम करने और आपातकालीन बचत बढ़ाने के लिए अनुकूल समय है।",
        },
        mindfulness: {
          en: "Chant Om Namah Shivaya or practice quiet pranayama on Tuesdays.",
          gu: "મંગળવારે 'ૐ નમઃ શિવાય' ના જપ અને પ્રાણાયામથી મન સ્થિર રહેશે.",
          hi: "मंगलवार को 'ॐ नमः शिवाय' जप और प्राणायाम से मानसिक शांति प्राप्त होगी।",
        },
      },
    },
  },
  {
    slug: "sagittarius",
    symbol: "♐",
    rashiNumber: 9,
    name: { en: "Sagittarius", gu: "ધનુ", hi: "धनु" },
    vedicName: { en: "Dhanu", gu: "ધનુ", hi: "धनु" },
    dateRange: { en: "Nov 22 – Dec 21", gu: "૨૨ નવેમ્બર – ૨૧ ડિસેમ્બર", hi: "22 नवंबर – 21 दिसंबर" },
    element: { en: "Fire", gu: "અગ્નિ", hi: "अग्नि" },
    rulingPlanet: { en: "Jupiter (Guru)", gu: "ગુરુ", hi: "गुरु" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Optimism and wider perspective uplift your mood. Keep promises realistic so enthusiasm stays grounded.",
          gu: "આજે સકારાત્મક વિચારો અને દૂરંદેશી ઉત્સાહ વધારશે; વ્યવહારુ વચનો જ આપો.",
          hi: "आज सकारात्मक दृष्टिकोण और दूरदर्शिता उत्साह बढ़ाएंगे; केवल व्यावहारिक वादे ही करें।",
        },
        loveAndFamily: {
          en: "A mentor, teacher, or elder offers timely advice worth reflecting upon.",
          gu: "ગુરુજન કે વડીલની સલાહ આજે અત્યંત માર્ગદર્શક સાબિત થશે.",
          hi: "किसी गुरुजन या वरिष्ठ की सलाह आज अत्यंत उपयोगी सिद्ध होगी।",
        },
        careerAndFinance: {
          en: "Favorable for higher studies, publishing, legal review, or long-distance client outreach.",
          gu: "ઉચ્ચ અભ્યાસ, કાનૂની સમીક્ષા કે દૂરના સ્થળો સાથેના વ્યવસાય માટે શુભ દિવસ.",
          hi: "उच्च शिक्षा, विधिक समीक्षा या दूरस्थ कार्य-संपर्क के लिए शुभ दिन है।",
        },
        mindfulness: {
          en: "Read a few inspiring verses or sacred philosophy in the morning.",
          gu: "સવારે થોડી મિનિટ સારા ધાર્મિક કે પ્રેરણાદાયી ગ્રંથનું વાંચન કરો.",
          hi: "प्रातःकाल कुछ समय प्रेरक या आध्यात्मिक साहित्य का पठन करें।",
        },
      },
      weekly: {
        overview: {
          en: "Big-picture clarity improves; pair bright travel or study plans with practical budgeting.",
          gu: "મોટા આયોજનોમાં સ્પષ્ટતા વધશે; પ્રવાસ કે અભ્યાસ સાથે બજેટનું ધ્યાન રાખો.",
          hi: "दीर्घकालिक योजनाओं में स्पष्टता आएगी; यात्रा या अध्ययन के साथ बजट का संतुलन रखें।",
        },
        loveAndFamily: {
          en: "Shared humor and gratitude brighten home conversations.",
          gu: "હળવાશ અને કૃતજ્ઞતાથી ઘરમાં ખુશનુમા વાતાવરણ રહેશે.",
          hi: "सहज हास्य और कृतज्ञता से घर का वातावरण प्रसन्नचित्त रहेगा।",
        },
        careerAndFinance: {
          en: "Teaching, mentoring, and ethical leadership open respectful collaborations.",
          gu: "માર્ગદર્શન અને નૈતિક કાર્યશૈલીથી સારા સહયોગ પ્રાપ્ત થશે.",
          hi: "मार्गदर्शन और नैतिक कार्यशैली से उत्तम सहयोग के अवसर मिलेंगे।",
        },
        mindfulness: {
          en: "Outdoor walks under open sky refresh your spirit.",
          gu: "ખુલ્લા આકાશ નીચે ટહેલવાથી મન તાજગી અનુભવશે.",
          hi: "खुले वातावरण में टहलने से मन में नई स्फूर्ति आएगी।",
        },
      },
      monthly: {
        overview: {
          en: "Wisdom grows through both study and lived humility. Align choices with dharma and long-term purpose.",
          gu: "અભ્યાસ અને વિનમ્રતાથી જ્ઞાન વધશે. ધર્મ અને સાર્થક હેતુ સાથે નિર્ણયો જોડો.",
          hi: "अध्ययन और विनम्रता से विवेक बढ़ेगा। अपने निर्णयों को सार्थक उद्देश्य से जोड़ें।",
        },
        loveAndFamily: {
          en: "Pilgrimage, cultural visits, or blessings from elders bring inner joy.",
          gu: "યાત્રા, ધાર્મિક સ્થળની મુલાકાત કે વડીલોના આશીર્વાદ આનંદ આપશે.",
          hi: "तीर्थ यात्रा, सांस्कृतिक भ्रमण या बड़ों का आशीर्वाद मन को प्रसन्न करेगा।",
        },
        careerAndFinance: {
          en: "Steady expansion in knowledge-driven fields outpaces rushed ventures.",
          gu: "જ્ઞાન આધારિત ક્ષેત્રોમાં ધીમી પણ મક્કમ પ્રગતિ થશે.",
          hi: "ज्ञान-आधारित क्षेत्रों में धीमी किंतु स्थिर उन्नति प्राप्त होगी।",
        },
        mindfulness: {
          en: "Honor teachers and practice charitable giving on Thursdays.",
          gu: "ગુરુવારે ગુરુ સ્મરણ અને યથાશક્તિ દાન કરવાથી શુભ ફળ મળશે.",
          hi: "गुरुवार को गुरु स्मरण और यथाशक्ति दान करना अत्यंत शुभ रहेगा।",
        },
      },
    },
  },
  {
    slug: "capricorn",
    symbol: "♑",
    rashiNumber: 10,
    name: { en: "Capricorn", gu: "મકર", hi: "मकर" },
    vedicName: { en: "Makara", gu: "મકર", hi: "मकर" },
    dateRange: { en: "Dec 22 – Jan 19", gu: "૨૨ ડિસેમ્બર – ૧૯ જાન્યુઆરી", hi: "22 दिसंबर – 19 जनवरी" },
    element: { en: "Earth", gu: "પૃથ્વી", hi: "पृथ्वी" },
    rulingPlanet: { en: "Saturn (Shani)", gu: "શનિ", hi: "शनि" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Quiet discipline accomplishes what hurried effort cannot. Respect your physical limits while finishing key duties.",
          gu: "આજે શાંત શિસ્તથી મુશ્કેલ કામ પણ સરળતાથી પૂર્ણ થશે. કામ સાથે સ્વાસ્થ્યની મર્યાદા જાળવો.",
          hi: "आज शांत अनुशासन से कठिन कार्य भी सहज पूरे होंगे। कर्तव्य के साथ स्वास्थ्य का भी ध्यान रखें।",
        },
        loveAndFamily: {
          en: "Reliability shows your care, yet soften your tone when family members feel tired.",
          gu: "તમારી જવાબદારીની ભાવના પ્રશંસનીય છે, પરંતુ પરિવાર સાથે વાણીમાં કોમળતા રાખો.",
          hi: "आपकी जिम्मेदारी की भावना सराहनीय है, पर परिजनों से बातचीत में वाणी की मधुरता बनाए रखें।",
        },
        careerAndFinance: {
          en: "Strong day for structured administration, long-term contracts, and disciplined savings reviews.",
          gu: "વહીવટી કામ, લાંબા ગાળાના કરાર અને બચતની સમીક્ષા માટે ઉત્તમ દિવસ.",
          hi: "प्रशासनिक कार्यों, दीर्घकालिक अनुबंधों और बचत समीक्षा के लिए श्रेष्ठ दिन है।",
        },
        mindfulness: {
          en: "Stretch knees and lower back gently after long seated hours.",
          gu: "લાંબો સમય બેઠા પછી ઘૂંટણ અને કમર માટે હળવી કસરત કરો.",
          hi: "लंबे समय तक बैठने के बाद घुटनों और कमर को हल्का आराम व व्यायाम दें।",
        },
      },
      weekly: {
        overview: {
          en: "Steady, unglamorous consistency earns lasting trust from peers and elders alike.",
          gu: "નિયમિત અને નિષ્ઠાવાન પ્રયત્નોથી સહકર્મીઓ અને વડીલોનો વિશ્વાસ મજબૂત થશે.",
          hi: "नियमित और निष्ठावान परिश्रम से सहयोगियों व वरिष्ठों का स्थायी विश्वास मिलेगा।",
        },
        loveAndFamily: {
          en: "Share evening time without bringing office worries to the dinner table.",
          gu: "ઘરે આવ્યા પછી કામની ચિંતા બાજુ પર મૂકી પરિવાર સાથે સમય વિતાવો.",
          hi: "घर आने के बाद कार्य की चिंता को किनारे रखकर परिवार संग समय बिताएं।",
        },
        careerAndFinance: {
          en: "Slow, durable structures beat quick shortcuts; safeguard reserves carefully.",
          gu: "મજબૂત પાયો નાખવાથી લાંબા ગાળે સફળતા મળશે; બચત સુરક્ષિત રાખો.",
          hi: "मजबूत आधार बनाने से दीर्घकालिक सफलता मिलेगी; संचित धन सुरक्षित रखें।",
        },
        mindfulness: {
          en: "Sleep on time to restore Saturnian stamina.",
          gu: "નિયમિત સમયે પૂરતી ઊંઘ લેવાથી શારીરિક સ્ફૂર્તિ જળવાઈ રહેશે.",
          hi: "समय पर पर्याप्त नींद लेने से शारीरिक क्षमता और धैर्य बने रहेंगे।",
        },
      },
      monthly: {
        overview: {
          en: "Patient endurance matures into tangible authority and calm self-respect this month.",
          gu: "ધીરજપૂર્વકની મહેનત આ મહિને નક્કર પ્રગતિ અને આત્મસન્માન અપાવશે.",
          hi: "धैर्यपूर्ण परिश्रम इस माह ठोस उपलब्धि और आत्मसम्मान के रूप में फलीभूत होगा।",
        },
        loveAndFamily: {
          en: "Shoulder family duties gracefully while inviting younger members to share responsibilities.",
          gu: "પરિવારની જવાબદારીઓ સહજતાથી નિભાવો અને યુવા સભ્યોને પણ સામેલ કરો.",
          hi: "पारिवारिक दायित्व सहजता से निभाएं और युवा सदस्यों को भी सहभागी बनाएं।",
        },
        careerAndFinance: {
          en: "Real estate, operations, and structured career growth show steady progress.",
          gu: "મિલકત, વ્યવસ્થાપન અને કારકિર્દીમાં સ્થિર પ્રગતિ જોવા મળશે.",
          hi: "संपत्ति, प्रबंधन और करियर में क्रमशः स्थिर प्रगति देखने को मिलेगी।",
        },
        mindfulness: {
          en: "Light a sesame-oil diya or assist someone in need on Saturdays.",
          gu: "શનિવારે તલના તેલનો દીવો કરવો અને જરૂરિયાતમંદની મદદ કરવી શુભ રહેશે.",
          hi: "शनिवार को तिल के तेल का दीपक जलाना और जरूरतमंद की सहायता करना अत्यंत शुभ है।",
        },
      },
    },
  },
  {
    slug: "aquarius",
    symbol: "♒",
    rashiNumber: 11,
    name: { en: "Aquarius", gu: "કુંભ", hi: "कुंभ" },
    vedicName: { en: "Kumbha", gu: "કુંભ", hi: "कुंभ" },
    dateRange: { en: "Jan 20 – Feb 18", gu: "૨૦ જાન્યુઆરી – ૧૮ ફેબ્રુઆરી", hi: "20 जनवरी – 18 फरवरी" },
    element: { en: "Air", gu: "વાયુ", hi: "वायु" },
    rulingPlanet: { en: "Saturn (Shani)", gu: "શનિ", hi: "शनि" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Fresh ideas solve an old bottleneck when shared calmly with the right group. Stay open to practical feedback.",
          gu: "યોગ્ય લોકો સાથે શાંતિથી ચર્ચા કરવાથી જૂની સમસ્યાનો નવીન ઉકેલ મળશે.",
          hi: "सही सहयोगियों के साथ शांत चर्चा से किसी पुरानी समस्या का नवीन समाधान मिलेगा।",
        },
        loveAndFamily: {
          en: "Balance personal independence with genuine presence when someone close asks for reassurance.",
          gu: "સ્વતંત્રતા સાથે પરિવારજનોની લાગણીઓની કદર કરવાથી સંબંધો મધુર રહેશે.",
          hi: "अपनी स्वतंत्रता के साथ अपनों की भावनाओं का सम्मान करने से रिश्ते मधुर रहेंगे।",
        },
        careerAndFinance: {
          en: "Technology, community projects, and team brainstorming fare well. Track small digital expenses carefully.",
          gu: "ટેકનોલોજી અને ટીમવર્કમાં પ્રગતિ થશે; નાના ઓનલાઇન ખર્ચ પર ધ્યાન રાખો.",
          hi: "तकनीक, सामूहिक कार्यों और नई योजनाओं में प्रगति होगी; छोटे डिजिटल खर्चों पर ध्यान रखें।",
        },
        mindfulness: {
          en: "Unplug from news feeds for an hour before sleep for clearer calm.",
          gu: "સૂતા પહેલાં એક કલાક સમાચાર અને સોશિયલ મીડિયાથી દૂર રહો.",
          hi: "सोने से एक घंटा पूर्व समाचार व सोशल मीडिया से दूरी रखें।",
        },
      },
      weekly: {
        overview: {
          en: "Collaboration with like-minded people opens practical doors; keep commitments realistic.",
          gu: "સમાન વિચારધારા ધરાવતા લોકોના સહયોગથી નવા માર્ગ ખુલશે.",
          hi: "समान विचारधारा वाले लोगों के सहयोग से व्यावहारिक अवसर प्राप्त होंगे।",
        },
        loveAndFamily: {
          en: "Friends and extended family bring stimulating conversation; avoid detached silence.",
          gu: "મિત્રો અને પરિવાર સાથે સક્રિય સંવાદ જાળવી રાખો.",
          hi: "मित्रों और परिजनों के साथ आत्मीय संवाद बनाए रखें।",
        },
        careerAndFinance: {
          en: "Innovative workflows save time; verify team deliverables before weekend sign-off.",
          gu: "કામ કરવાની નવી રીત સમય બચાવશે; અંતિમ મંજૂરી પહેલાં વિગતો ચકાસો.",
          hi: "नवीन कार्यप्रणाली समय बचाएगी; अंतिम स्वीकृति से पहले विवरण जांच लें।",
        },
        mindfulness: {
          en: "Fresh morning air and hydration keep nervous energy steady.",
          gu: "સવારની શુદ્ધ હવા અને પૂરતું પાણી મનને તાજું રાખશે.",
          hi: "प्रातःकाल की ताजी हवा और पर्याप्त जल मानसिक ऊर्जा को संतुलित रखेंगे।",
        },
      },
      monthly: {
        overview: {
          en: "Original thinking shines brightest when anchored in service and patience.",
          gu: "સેવાભાવ અને ધીરજ સાથે જોડાયેલા તમારા નવીન વિચારો ઉત્તમ ફળ આપશે.",
          hi: "सेवा-भाव और धैर्य से जुड़ा आपका मौलिक चिंतन श्रेष्ठ परिणाम देगा।",
        },
        loveAndFamily: {
          en: "Respect household rhythms while introducing helpful new routines gently.",
          gu: "ઘરની પરંપરાઓને માન આપીને ધીમે ધીમે સકારાત્મક ફેરફાર લાવો.",
          hi: "पारिवारिक परंपराओं का सम्मान करते हुए धीरे-धीरे सकारात्मक बदलाव लाएं।",
        },
        careerAndFinance: {
          en: "Long-horizon planning and skill modernization strengthen future stability.",
          gu: "લાંબા ગાળાનું આયોજન અને આધુનિક કૌશલ્ય ભવિષ્ય સુરક્ષિત બનાવશે.",
          hi: "दीर्घकालिक नियोजन और आधुनिक कौशल भविष्य की स्थिरता मजबूत करेंगे।",
        },
        mindfulness: {
          en: "Practice selfless charity or quiet meditation on Saturday mornings.",
          gu: "શનિવારે સવારે નિઃસ્વાર્થ દાન કે શાંત ધ્યાન કરવાથી આંતરિક શાંતિ મળશે.",
          hi: "शनिवार प्रातः निःस्वार्थ सेवा या शांत ध्यान से आंतरिक शांति प्राप्त होगी।",
        },
      },
    },
  },
  {
    slug: "pisces",
    symbol: "♓",
    rashiNumber: 12,
    name: { en: "Pisces", gu: "મીન", hi: "मीन" },
    vedicName: { en: "Meena", gu: "મીન", hi: "मीन" },
    dateRange: { en: "Feb 19 – Mar 20", gu: "૧૯ ફેબ્રુઆરી – ૨૦ માર્ચ", hi: "19 फरवरी – 20 मार्च" },
    element: { en: "Water", gu: "જળ", hi: "जल" },
    rulingPlanet: { en: "Jupiter (Guru)", gu: "ગુરુ", hi: "गुरु" },
    sampleReadings: {
      daily: {
        overview: {
          en: "Compassion and gentle intuition guide you smoothly. Pair creative inspiration with one concrete practical step.",
          gu: "આજે કરુણા અને અંતઃપ્રેરણા તમને સાચી દિશા બતાવશે; વિચાર સાથે એક નક્કર પગલું ભરો.",
          hi: "आज करुणा और अंतर्ज्ञान सही मार्गदर्शन करेंगे; प्रेरणा के साथ एक ठोस व्यावहारिक कदम उठाएं।",
        },
        loveAndFamily: {
          en: "Tender empathy heals unspoken tension at home; set gentle boundaries so you don't feel drained.",
          gu: "તમારી સંવેદનશીલતા ઘરમાં શાંતિ લાવશે; પોતાની ઊર્જાનું પણ સંતુલન જાળવો.",
          hi: "आपकी संवेदनशीलता घर में सामंजस्य लाएगी; स्वयं की ऊर्जा की रक्षा भी करें।",
        },
        careerAndFinance: {
          en: "Creative, healing, teaching, and advisory efforts thrive. Put financial promises in writing rather than relying on memory.",
          gu: "સર્જનાત્મક અને સલાહકારી કાર્યોમાં સફળતા મળશે; નાણાકીય બાબતો લેખિતમાં રાખો.",
          hi: "रचनात्मक, शिक्षण और परामर्श कार्यों में प्रगति होगी; वित्तीय बातें लिखित रूप में रखें।",
        },
        mindfulness: {
          en: "Quiet mantra meditation or calming devotional music brings deep peace.",
          gu: "શાંત મંત્ર જાપ અથવા ભક્તિ સંગીત મનને ઊંડી શાંતિ આપશે.",
          hi: "शांत मंत्र जप या भक्ति संगीत मन को गहरी शांति प्रदान करेगा।",
        },
      },
      weekly: {
        overview: {
          en: "Spiritual clarity and artistic flow deepen when you protect unhurried morning hours.",
          gu: "સવારના શાંત સમયનો સદુપયોગ કરવાથી આધ્યાત્મિક અને સર્જનાત્મક સ્પષ્ટતા વધશે.",
          hi: "प्रातःकाल के शांत समय को सुरक्षित रखने से आध्यात्मिक और रचनात्मक स्पष्टता बढ़ेगी।",
        },
        loveAndFamily: {
          en: "Forgiveness and quiet kindness strengthen family harmony.",
          gu: "ક્ષમાભાવ અને નમ્રતા પરિવારમાં પ્રેમ અને શાંતિ વધારશે.",
          hi: "क्षमा और सौम्य व्यवहार पारिवारिक सौहार्द को सुदृढ़ करेंगे।",
        },
        careerAndFinance: {
          en: "Double-check deadlines and avoid vague verbal agreements.",
          gu: "સમયમર્યાદાની નોંધ રાખો અને અસ્પષ્ટ મૌખિક કરાર ટાળો.",
          hi: "समय-सीमाओं का ध्यान रखें और अस्पष्ट मौखिक समझौतों से बचें।",
        },
        mindfulness: {
          en: "Adequate rest and warm herbal infusions keep sensitivity balanced.",
          gu: "પૂરતો આરામ અને સાદો આહાર મન-શરીરનું સંતુલન જાળવશે.",
          hi: "पर्याप्त विश्राम और सादा आहार संवेदनशीलता को संतुलित रखेंगे।",
        },
      },
      monthly: {
        overview: {
          en: "Intuitive grace meets grounded wisdom this month—trust steady spiritual rhythm over sudden anxiety.",
          gu: "આ મહિને અંતઃપ્રેરણા અને વ્યવહારુ સમજનો સુંદર સમન્વય થશે; ચિંતા છોડી શાંતિથી આગળ વધો.",
          hi: "इस माह अंतर्ज्ञान और व्यावहारिक विवेक का सुंदर समन्वय होगा; चिंता छोड़कर शांत गति से आगे बढ़ें।",
        },
        loveAndFamily: {
          en: "Heartfelt conversations clear old emotional fog and bring peaceful reassurance.",
          gu: "હૃદયપૂર્વકની વાતચીતથી જૂની ગેરસમજ દૂર થઈ મનમાં શાંતિ થશે.",
          hi: "आत्मीय संवाद से पुराने असमंजस दूर होंगे और मन को संतोष मिलेगा।",
        },
        careerAndFinance: {
          en: "Consistent follow-through turns quiet talent into respected steady income.",
          gu: "નિયમિત પ્રયત્નોથી તમારી પ્રતિભાને યોગ્ય સન્માન અને સ્થિર આવક મળશે.",
          hi: "निरंतर प्रयास आपकी प्रतिभा को सम्मान और स्थिर आय में परिवर्तित करेंगे।",
        },
        mindfulness: {
          en: "Practice Vishnu worship or quiet gratitude meditation on Thursdays.",
          gu: "ગુરુવારે ભગવાન વિષ્ણુની આરાધના અથવા કૃતજ્ઞતા ધ્યાન અત્યંત શુભ રહેશે.",
          hi: "गुरुवार को भगवान विष्णु की आराधना या कृतज्ञता ध्यान अत्यंत शुभ रहेगा।",
        },
      },
    },
  },
];

export function getZodiacBySlug(slug: string): ZodiacSignData | undefined {
  return ZODIAC_SIGNS.find((z) => z.slug === slug);
}
