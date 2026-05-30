const stateSchemes = [
  // PUNJAB
  {
    id: "punjab_ashirwad",
    state: "Punjab",
    name_en: "Ashirwad Scheme",
    name_hi: "आशीर्वाद योजना",
    benefit_en: "Financial assistance of ₹51,000 for the marriage of daughters from poor families.",
    benefit_hi: "गरीब परिवारों की बेटियों की शादी के लिए ₹51,000 की वित्तीय सहायता।",
    eligibility: "Daughters from SC/BC/BPL families. Must be a resident of Punjab.",
    documents: ["आधार कार्ड", "जाति/BPL प्रमाण पत्र", "निवास प्रमाण पत्र", "विवाह प्रमाण/कार्ड"],
    apply_en: "Apply through the e-Kalyan portal or Suvidha Centre.",
    apply_hi: "ई-कल्याण पोर्टल या सुविधा केंद्र के माध्यम से आवेदन करें।",
    tags: ["women", "bpl", "girl_child", "sc_st_obc"]
  },
  {
    id: "punjab_ghar_ghar_rozgar",
    state: "Punjab",
    name_en: "Punjab Ghar Ghar Rozgar",
    name_hi: "पंजाब घर घर रोजगार",
    benefit_en: "Job assistance, employment fairs, and career counselling for unemployed youth.",
    benefit_hi: "बेरोजगार युवाओं के लिए नौकरी सहायता, रोजगार मेले और करियर काउंसलिंग।",
    eligibility: "Unemployed youth seeking jobs or skill training. Resident of Punjab.",
    documents: ["आधार कार्ड", "शैक्षिक प्रमाण पत्र", "निवास प्रमाण पत्र"],
    apply_en: "Register online at pgrkam.com or visit local employment exchange.",
    apply_hi: "pgrkam.com पर ऑनलाइन पंजीकरण करें या स्थानीय रोजगार कार्यालय जाएं।",
    tags: ["student", "skill_training", "all"]
  },
  {
    id: "punjab_atta_dal",
    state: "Punjab",
    name_en: "Smart Ration Card (Atta Dal Scheme)",
    name_hi: "आटा दाल योजना",
    benefit_en: "Highly subsidized ration (wheat at ₹2/kg) for priority households.",
    benefit_hi: "प्राथमिकता वाले परिवारों के लिए अत्यधिक रियायती राशन (₹2/किलो गेहूं)।",
    eligibility: "BPL and priority households identified under NFSA in Punjab.",
    documents: ["राशन कार्ड", "आधार कार्ड"],
    apply_en: "Collect from your designated Fair Price Shop.",
    apply_hi: "अपनी नामित उचित मूल्य की दुकान से प्राप्त करें।",
    tags: ["food_security", "bpl"]
  },
  {
    id: "punjab_mai_bhago",
    state: "Punjab",
    name_en: "Mai Bhago Vidya Scheme",
    name_hi: "माई भागो विद्या योजना",
    benefit_en: "Free bicycles to girl students to facilitate easy transport to school.",
    benefit_hi: "छात्राओं को स्कूल आने-जाने के लिए मुफ्त साइकिल।",
    eligibility: "Girl students studying in Classes 9 to 12 in government schools.",
    documents: ["स्कूल प्रवेश प्रमाण पत्र", "आधार कार्ड"],
    apply_en: "Provided directly through the government school.",
    apply_hi: "सरकारी स्कूल के माध्यम से सीधे प्रदान किया जाता है।",
    tags: ["student", "girl_child"]
  },
  {
    id: "punjab_old_age",
    state: "Punjab",
    name_en: "Punjab Old Age Pension",
    name_hi: "पंजाब वृद्धावस्था पेंशन",
    benefit_en: "Monthly pension of ₹1,500 for senior citizens.",
    benefit_hi: "वरिष्ठ नागरिकों के लिए ₹1,500 की मासिक पेंशन।",
    eligibility: "Women aged 58+ and Men aged 65+ with limited income, resident of Punjab.",
    documents: ["आधार कार्ड", "आयु प्रमाण पत्र", "आय प्रमाण पत्र", "बैंक पासबुक"],
    apply_en: "Apply at Suvidha Centre or SDM office.",
    apply_hi: "सुविधा केंद्र या SDM कार्यालय में आवेदन करें।",
    tags: ["senior", "bpl", "all"]
  },

  // BIHAR
  {
    id: "bihar_kanya_vivah",
    state: "Bihar",
    name_en: "Mukhyamantri Kanya Vivah Yojana",
    name_hi: "मुख्यमंत्री कन्या विवाह योजना",
    benefit_en: "Financial assistance of ₹5,000 for the marriage of a daughter from a poor family.",
    benefit_hi: "गरीब परिवार की बेटी की शादी के लिए ₹5,000 की वित्तीय सहायता।",
    eligibility: "BPL families in Bihar. Bride's age must be 18+ and groom's age 21+.",
    documents: ["आधार कार्ड", "विवाह प्रमाण पत्र", "आय प्रमाण पत्र", "बैंक पासबुक"],
    apply_en: "Apply through RTPS counter or online via e-Suvidha.",
    apply_hi: "RTPS काउंटर के माध्यम से या ई-सुविधा पर ऑनलाइन आवेदन करें।",
    tags: ["women", "bpl", "girl_child"]
  },
  {
    id: "bihar_student_credit",
    state: "Bihar",
    name_en: "Bihar Student Credit Card",
    name_hi: "बिहार स्टूडेंट क्रेडिट कार्ड",
    benefit_en: "Education loan up to ₹4 lakh at nominal interest for higher studies.",
    benefit_hi: "उच्च शिक्षा के लिए मामूली ब्याज पर ₹4 लाख तक का शिक्षा ऋण।",
    eligibility: "12th pass students from Bihar pursuing higher education. Age under 25.",
    documents: ["आधार कार्ड", "12वीं की मार्कशीट", "संस्थान प्रवेश प्रमाण पत्र", "पैन कार्ड"],
    apply_en: "Apply through the MNSSBY portal.",
    apply_hi: "MNSSBY पोर्टल के माध्यम से आवेदन करें।",
    tags: ["student", "all"]
  },
  {
    id: "bihar_cycle_yojana",
    state: "Bihar",
    name_en: "Mukhyamantri Cycle Yojana",
    name_hi: "मुख्यमंत्री साइकिल योजना",
    benefit_en: "Cash assistance to purchase a bicycle to easily commute to school.",
    benefit_hi: "स्कूल आने-जाने के लिए साइकिल खरीदने हेतु नकद सहायता।",
    eligibility: "Students (boys and girls) studying in class 9 in a government school in Bihar.",
    documents: ["स्कूल प्रवेश प्रमाण पत्र", "आधार कार्ड", "बैंक पासबुक"],
    apply_en: "Transferred directly by the school administration.",
    apply_hi: "स्कूल प्रशासन द्वारा सीधे हस्तांतरित किया जाता है।",
    tags: ["student", "all"]
  },
  {
    id: "bihar_berojgari",
    state: "Bihar",
    name_en: "Bihar Berojgari Bhatta",
    name_hi: "बिहार बेरोजगारी भत्ता",
    benefit_en: "Unemployment allowance of ₹1,000 per month.",
    benefit_hi: "₹1,000 प्रति माह का बेरोजगारी भत्ता।",
    eligibility: "Unemployed youth in Bihar aged 20 to 25 years with minimum 12th pass qualification.",
    documents: ["आधार कार्ड", "शैक्षिक प्रमाण पत्र", "निवास प्रमाण पत्र", "बैंक पासबुक"],
    apply_en: "Apply via the 7 Nischay / MNSSBY portal.",
    apply_hi: "7 निश्चय / MNSSBY पोर्टल के माध्यम से आवेदन करें।",
    tags: ["skill_training", "student", "all"]
  },
  {
    id: "bihar_kabir_antyeshti",
    state: "Bihar",
    name_en: "Kabir Antyeshti Yojana",
    name_hi: "कबीर अंत्येष्टि योजना",
    benefit_en: "Assistance of ₹3,000 to BPL families for last rites / cremation.",
    benefit_hi: "BPL परिवारों को अंतिम संस्कार के लिए ₹3,000 की सहायता।",
    eligibility: "BPL family experiencing the death of a member.",
    documents: ["मृत्यु प्रमाण पत्र", "राशन कार्ड (BPL)", "मुखिया का आवेदन"],
    apply_en: "Apply at the Gram Panchayat / Mukhiya office.",
    apply_hi: "ग्राम पंचायत / मुखिया कार्यालय में आवेदन करें।",
    tags: ["bpl"]
  },

  // UTTAR PRADESH
  {
    id: "up_kanya_sumangala",
    state: "Uttar Pradesh",
    name_en: "Kanya Sumangala Yojana",
    name_hi: "कन्या सुमंगला योजना",
    benefit_en: "Financial assistance of ₹15,000 given in 6 phases from birth to graduation for a girl child.",
    benefit_hi: "बालिका के जन्म से लेकर स्नातक तक 6 चरणों में ₹15,000 की वित्तीय सहायता।",
    eligibility: "Family resident of UP, max 2 girls per family, family income less than ₹3 lakh.",
    documents: ["बालिका का जन्म प्रमाण पत्र", "आय प्रमाण पत्र", "निवास प्रमाण पत्र", "बैंक पासबुक"],
    apply_en: "Apply online at the Women and Child Development department portal.",
    apply_hi: "महिला एवं बाल विकास विभाग के पोर्टल पर ऑनलाइन आवेदन करें।",
    tags: ["girl_child", "women", "bpl", "student"]
  },
  {
    id: "up_nivesh_mitra",
    state: "Uttar Pradesh",
    name_en: "UP Nivesh Mitra",
    name_hi: "यूपी निवेश मित्र",
    benefit_en: "Single window portal for business clearances, easing the setup for entrepreneurs.",
    benefit_hi: "व्यवसाय मंजूरी के लिए सिंगल विंडो पोर्टल, उद्यमियों के लिए व्यापार शुरू करना आसान।",
    eligibility: "Anyone wanting to start a business/industry in UP.",
    documents: ["आधार कार्ड", "पैन कार्ड", "प्रोजेक्ट रिपोर्ट", "व्यवसाय का विवरण"],
    apply_en: "Register on the niveshmitra.up.nic.in portal.",
    apply_hi: "niveshmitra.up.nic.in पोर्टल पर पंजीकरण करें।",
    tags: ["business", "urban", "rural"]
  },
  {
    id: "up_samajwadi_pension",
    state: "Uttar Pradesh",
    name_en: "Samajwadi Pension Yojana",
    name_hi: "समाजवादी पेंशन योजना",
    benefit_en: "Pension of ₹500 per month to poor rural families.",
    benefit_hi: "गरीब ग्रामीण परिवारों को ₹500 प्रति माह पेंशन।",
    eligibility: "Poor families not covered under other pension schemes.",
    documents: ["आधार कार्ड", "आय प्रमाण पत्र", "बैंक पासबुक"],
    apply_en: "Apply via Gram Panchayat or District Social Welfare Officer.",
    apply_hi: "ग्राम पंचायत या जिला समाज कल्याण अधिकारी के माध्यम से आवेदन करें।",
    tags: ["bpl", "senior", "women", "rural"]
  },
  {
    id: "up_free_laptop",
    state: "Uttar Pradesh",
    name_en: "UP Free Laptop Yojana",
    name_hi: "यूपी फ्री लैपटॉप योजना",
    benefit_en: "Free laptop distribution for meritorious students pursuing higher studies.",
    benefit_hi: "उच्च शिक्षा प्राप्त कर रहे मेधावी छात्रों के लिए मुफ्त लैपटॉप वितरण।",
    eligibility: "Students passing 10th or 12th board from UP board with good merit.",
    documents: ["आधार कार्ड", "मार्कशीट", "कॉलेज प्रवेश प्रमाण पत्र", "निवास प्रमाण पत्र"],
    apply_en: "Apply online through up.gov.in when applications are open.",
    apply_hi: "आवेदन खुलने पर up.gov.in के माध्यम से ऑनलाइन आवेदन करें।",
    tags: ["student", "all"]
  },
  {
    id: "up_yuva_swarojgar",
    state: "Uttar Pradesh",
    name_en: "Mukhyamantri Yuva Swarojgar Yojana",
    name_hi: "मुख्यमंत्री युवा स्वरोजगार योजना",
    benefit_en: "Financial assistance up to ₹25 lakh for setting up industries and ₹10 lakh for service sector.",
    benefit_hi: "उद्योग स्थापित करने के लिए ₹25 लाख तक और सेवा क्षेत्र के लिए ₹10 लाख तक की वित्तीय सहायता।",
    eligibility: "Unemployed youth of UP, aged 18 to 40, minimum 10th pass.",
    documents: ["आधार कार्ड", "शैक्षिक प्रमाण पत्र", "प्रोजेक्ट रिपोर्ट", "जाति/आय प्रमाण पत्र"],
    apply_en: "Apply through the DiiaUP portal.",
    apply_hi: "DiiaUP पोर्टल के माध्यम से आवेदन करें।",
    tags: ["business", "skill_training", "all"]
  }
];

export default stateSchemes;
