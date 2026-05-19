// ============================================================
// SarkariSaathi — Government Schemes Database
// 15 schemes | Bilingual (Hindi + English)
// ============================================================

const schemes = [
  {
    id: "pm_kisan",
    name_en: "PM Kisan Samman Nidhi",
    name_hi: "पीएम किसान सम्मान निधि",
    benefit_en: "₹6,000 per year (₹2,000 every 4 months) direct bank transfer to small & marginal farmers.",
    benefit_hi: "छोटे और सीमांत किसानों को हर 4 महीने में ₹2,000 (सालाना ₹6,000) सीधे बैंक खाते में।",
    eligibility:
      "Must be a farmer. Must own cultivable land. Annual family income must not exceed ₹2 lakh. Excludes institutional landholders, government employees, and income-tax payers.",
    documents: ["आधार कार्ड", "जमीन के कागज़ (खतौनी)", "बैंक पासबुक", "मोबाइल नंबर"],
    apply_en: "Apply at your nearest Common Service Centre (CSC) or visit pmkisan.gov.in",
    apply_hi: "नजदीकी CSC केंद्र पर जाएं या pmkisan.gov.in पर ऑनलाइन आवेदन करें।",
    tags: ["farmer", "rural", "bpl"],
  },

  {
    id: "ayushman_bharat",
    name_en: "Ayushman Bharat – PM Jan Arogya Yojana",
    name_hi: "आयुष्मान भारत – पीएम जन आरोग्य योजना",
    benefit_en: "Health insurance cover of ₹5 lakh per family per year for secondary and tertiary hospitalisation.",
    benefit_hi: "परिवार को सालाना ₹5 लाख तक का स्वास्थ्य बीमा कवर – अस्पताल में भर्ती के लिए।",
    eligibility:
      "Family listed in SECC-2011 database or has a ration card (BPL/NFSA). No restriction on family size or age. Both rural and urban poor are covered.",
    documents: ["आधार कार्ड", "राशन कार्ड", "परिवार के सभी सदस्यों का विवरण", "मोबाइल नंबर"],
    apply_en: "Check eligibility at pmjay.gov.in or visit any empanelled hospital / Ayushman Mitra desk.",
    apply_hi: "pmjay.gov.in पर पात्रता जांचें या किसी भी सूचीबद्ध अस्पताल में आयुष्मान मित्र से मिलें।",
    tags: ["bpl", "rural", "urban", "all"],
  },

  {
    id: "pm_awas_gramin",
    name_en: "PM Awas Yojana – Gramin (PMAY-G)",
    name_hi: "प्रधानमंत्री आवास योजना – ग्रामीण",
    benefit_en: "₹1.20 lakh (plains) or ₹1.30 lakh (hilly/difficult areas) for construction of pucca house.",
    benefit_hi: "पक्के घर के निर्माण के लिए ₹1.20 लाख (मैदानी क्षेत्र) या ₹1.30 लाख (पहाड़ी क्षेत्र)।",
    eligibility:
      "Homeless rural family or living in kutcha/dilapidated house. Must be listed in SECC-2011 data. Priority to SC/ST, minorities, and women-headed households.",
    documents: ["आधार कार्ड", "बैंक पासबुक", "जॉब कार्ड (मनरेगा)", "जमीन की रसीद", "फोटो"],
    apply_en: "Contact your Gram Panchayat or visit pmayg.nic.in for application and status.",
    apply_hi: "अपनी ग्राम पंचायत से संपर्क करें या pmayg.nic.in पर आवेदन करें।",
    tags: ["bpl", "rural", "sc_st_obc", "women"],
  },

  {
    id: "mgnrega",
    name_en: "MGNREGA – Mahatma Gandhi National Rural Employment Guarantee Act",
    name_hi: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (मनरेगा)",
    benefit_en: "Guaranteed 100 days of unskilled wage employment per financial year to any rural household.",
    benefit_hi: "ग्रामीण परिवारों को एक वित्त वर्ष में 100 दिन का रोजगार गारंटी।",
    eligibility:
      "Any adult member (18+) of a rural household willing to do unskilled manual work. Must apply for a Job Card through Gram Panchayat.",
    documents: ["आधार कार्ड", "निवास प्रमाण पत्र", "फोटो", "बैंक पासबुक"],
    apply_en: "Apply for a Job Card at your Gram Panchayat. Work is allocated within 15 days of demand.",
    apply_hi: "ग्राम पंचायत से जॉब कार्ड बनवाएं। मांग के 15 दिन में काम मिलेगा।",
    tags: ["rural", "bpl", "sc_st_obc", "all"],
  },

  {
    id: "pm_mudra",
    name_en: "PM Mudra Yojana (PMMY)",
    name_hi: "प्रधानमंत्री मुद्रा योजना",
    benefit_en: "Collateral-free business loans: Shishu (up to ₹50K), Kishor (₹50K–₹5L), Tarun (₹5L–₹10L).",
    benefit_hi: "बिना गारंटी के व्यवसाय ऋण: शिशु (₹50,000 तक), किशोर (₹5 लाख तक), तरुण (₹10 लाख तक)।",
    eligibility:
      "Any Indian citizen aged 18+ running or planning a non-farm micro/small business. No minimum income required. Self-employed, artisans, traders, and small manufacturers are eligible.",
    documents: ["आधार कार्ड", "पैन कार्ड", "बैंक स्टेटमेंट (6 महीने)", "व्यवसाय का प्रमाण", "फोटो"],
    apply_en: "Apply at any bank, MFI, or NBFC. Use the Udyamimitra portal or visit mudra.org.in.",
    apply_hi: "किसी भी बैंक, MFI या NBFC में आवेदन करें। mudra.org.in पर ऑनलाइन भी कर सकते हैं।",
    tags: ["business", "urban", "rural", "sc_st_obc", "women", "artisan"],
  },

  {
    id: "nsp_scholarship",
    name_en: "National Scholarship Portal (NSP) – Various Scholarships",
    name_hi: "राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) – विभिन्न छात्रवृत्तियाँ",
    benefit_en: "Scholarships ranging from ₹1,000 to ₹50,000/year for pre-matric, post-matric, and merit-based categories.",
    benefit_hi: "प्री-मैट्रिक, पोस्ट-मैट्रिक और मेरिट आधारित छात्रवृत्ति — ₹1,000 से ₹50,000 प्रति वर्ष।",
    eligibility:
      "Student enrolled in a recognised school/college. Covers SC, ST, OBC, EWS/General, and minority students. Family income limit varies by scheme (typically ₹1–2.5 lakh/year).",
    documents: ["आधार कार्ड", "बैंक पासबुक", "जाति प्रमाण पत्र", "आय प्रमाण पत्र", "पिछली कक्षा की मार्कशीट", "स्कूल/कॉलेज का प्रमाण पत्र"],
    apply_en: "Apply online at scholarships.gov.in before the annual deadline (usually October–November).",
    apply_hi: "scholarships.gov.in पर ऑनलाइन आवेदन करें। सामान्यतः अक्टूबर-नवंबर की समयसीमा होती है।",
    tags: ["student", "bpl", "sc_st_obc", "ews_general", "girl_child"],
  },

  {
    id: "pm_ujjwala",
    name_en: "PM Ujjwala Yojana (PMUY)",
    name_hi: "प्रधानमंत्री उज्ज्वला योजना",
    benefit_en: "Free LPG connection with first refill subsidy and stove (chulha) to BPL women.",
    benefit_hi: "BPL महिलाओं को मुफ्त LPG कनेक्शन, पहला सिलेंडर और चूल्हा।",
    eligibility:
      "Adult woman (18+) from a BPL household. Must not have an existing LPG connection. Priority to SC/ST, PMAY beneficiaries, forest dwellers, and most backward classes.",
    documents: ["आधार कार्ड", "राशन कार्ड (BPL)", "बैंक पासबुक", "फोटो", "निवास प्रमाण पत्र"],
    apply_en: "Apply at nearest LPG distributor or online at pmuy.gov.in.",
    apply_hi: "नजदीकी LPG वितरक से या pmuy.gov.in पर ऑनलाइन आवेदन करें।",
    tags: ["women", "bpl", "rural", "sc_st_obc"],
  },

  {
    id: "sukanya_samriddhi",
    name_en: "Sukanya Samriddhi Yojana (SSY)",
    name_hi: "सुकन्या समृद्धि योजना",
    benefit_en: "High-interest savings account (8.2% p.a.) for girl child up to age 10; matures at age 21.",
    benefit_hi: "10 वर्ष तक की बालिका के लिए 8.2% ब्याज दर वाला बचत खाता; 21 वर्ष की आयु में परिपक्व।",
    eligibility:
      "Parents or legal guardian can open account for a girl child under 10 years of age. Maximum 2 accounts per family (1 per girl child). No income limit.",
    documents: ["बालिका का जन्म प्रमाण पत्र", "माता/पिता का आधार कार्ड", "माता/पिता का पैन कार्ड", "फोटो"],
    apply_en: "Open account at any post office or authorised bank with a minimum deposit of ₹250.",
    apply_hi: "किसी भी पोस्ट ऑफिस या अधिकृत बैंक में ₹250 की न्यूनतम जमा राशि से खाता खोलें।",
    tags: ["girl_child", "women", "all"],
  },

  {
    id: "pm_vishwakarma",
    name_en: "PM Vishwakarma Yojana",
    name_hi: "पीएम विश्वकर्मा योजना",
    benefit_en: "Recognition as 'Vishwakarma', free skill training, toolkit grant (₹15,000), and collateral-free loan up to ₹3 lakh at 5% interest.",
    benefit_hi: "विश्वकर्मा पहचान, मुफ्त कौशल प्रशिक्षण, ₹15,000 टूलकिट अनुदान और 5% ब्याज पर ₹3 लाख तक ऋण।",
    eligibility:
      "Traditional artisan or craftsperson working with hands and tools in one of 18 notified trades (carpenter, blacksmith, potter, tailor, goldsmith, etc.). Must be 18+ and not a government employee.",
    documents: ["आधार कार्ड", "मोबाइल नंबर (आधार लिंक्ड)", "बैंक पासबुक", "राशन कार्ड", "पेशे का स्व-घोषणा पत्र"],
    apply_en: "Register at pmvishwakarma.gov.in or visit nearest CSC / gram panchayat.",
    apply_hi: "pmvishwakarma.gov.in पर पंजीकरण करें या नजदीकी CSC / ग्राम पंचायत जाएं।",
    tags: ["artisan", "rural", "urban", "sc_st_obc", "bpl"],
  },

  {
    id: "pm_matru_vandana",
    name_en: "PM Matru Vandana Yojana (PMMVY)",
    name_hi: "प्रधानमंत्री मातृ वंदना योजना",
    benefit_en: "₹5,000 cash incentive (in 3 instalments) for first live birth; ₹6,000 for second child if girl.",
    benefit_hi: "पहले बच्चे के लिए ₹5,000 (3 किश्तों में); दूसरा बच्चा बेटी हो तो ₹6,000।",
    eligibility:
      "Pregnant and lactating women aged 19+ for first child (any pregnancy). Must register at Anganwadi / ASHA. Central government employees already covered under maternity benefit law are excluded.",
    documents: ["आधार कार्ड", "बैंक पासबुक", "MCP कार्ड (मातृ एवं शिशु सुरक्षा)", "निवास प्रमाण पत्र"],
    apply_en: "Register at your nearest Anganwadi Centre or apply online at pmmvy.wcd.gov.in.",
    apply_hi: "नजदीकी आंगनवाड़ी केंद्र पर पंजीकरण करें या pmmvy.wcd.gov.in पर ऑनलाइन आवेदन करें।",
    tags: ["women", "bpl", "rural", "girl_child"],
  },

  {
    id: "disability_pension_nsap",
    name_en: "Indira Gandhi National Disability Pension Scheme (IGNDPS)",
    name_hi: "इंदिरा गांधी राष्ट्रीय दिव्यांगता पेंशन योजना",
    benefit_en: "Monthly pension of ₹300 (central share) + state top-up, directly into bank account.",
    benefit_hi: "माहवारी ₹300 पेंशन (केंद्र का हिस्सा) + राज्य का अतिरिक्त अंशदान, सीधे बैंक खाते में।",
    eligibility:
      "Age 18–79 years. Must have 80% or more disability certified by a government doctor. Must belong to a BPL household as per SECC-2011.",
    documents: ["आधार कार्ड", "दिव्यांगता प्रमाण पत्र (80%+)", "BPL/राशन कार्ड", "बैंक पासबुक", "फोटो"],
    apply_en: "Apply at your Gram Panchayat / Ward Office or through the state social welfare department portal.",
    apply_hi: "ग्राम पंचायत / वार्ड कार्यालय में या राज्य के समाज कल्याण विभाग के पोर्टल पर आवेदन करें।",
    tags: ["disabled", "bpl", "rural", "urban"],
  },

  {
    id: "old_age_pension_ignoaps",
    name_en: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    name_hi: "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना",
    benefit_en: "Monthly pension: ₹200 (age 60–79) or ₹500 (age 80+) from centre, plus state top-up.",
    benefit_hi: "माहवारी पेंशन: ₹200 (60–79 वर्ष) या ₹500 (80+ वर्ष), राज्य का अतिरिक्त अंशदान भी।",
    eligibility:
      "Age 60 years or above. Must belong to a BPL household as per SECC-2011 or state BPL list.",
    documents: ["आधार कार्ड", "आयु प्रमाण पत्र (जन्म प्रमाण/स्कूल सर्टिफिकेट)", "BPL/राशन कार्ड", "बैंक पासबुक", "फोटो"],
    apply_en: "Apply at your Gram Panchayat / Ward Office or through nsap.nic.in.",
    apply_hi: "ग्राम पंचायत / वार्ड कार्यालय में आवेदन करें या nsap.nic.in पर ऑनलाइन करें।",
    tags: ["senior", "bpl", "rural", "urban"],
  },

  {
    id: "pm_svanidhi",
    name_en: "PM SVANidhi – PM Street Vendor's AtmaNirbhar Nidhi",
    name_hi: "पीएम स्वनिधि – पथ विक्रेता आत्मनिर्भर निधि",
    benefit_en: "Micro-credit: ₹10,000 (1st loan) → ₹20,000 → ₹50,000 on timely repayment. 7% interest subsidy.",
    benefit_hi: "माइक्रो क्रेडिट: ₹10,000 (पहला ऋण) → ₹20,000 → ₹50,000 समय पर चुकाने पर। 7% ब्याज सब्सिडी।",
    eligibility:
      "Street vendor who was vending in urban areas on or before March 24, 2020. Must have a Certificate of Vending / Letter of Recommendation from ULB or TVC.",
    documents: ["आधार कार्ड", "वेंडिंग सर्टिफिकेट / ULB पत्र", "बैंक पासबुक", "मोबाइल नंबर", "फोटो"],
    apply_en: "Apply online at pmsvanidhi.mohua.gov.in or through lending institutions (banks, MFIs, SHGs).",
    apply_hi: "pmsvanidhi.mohua.gov.in पर ऑनलाइन या नजदीकी बैंक/MFI के माध्यम से आवेदन करें।",
    tags: ["street_vendor", "urban", "bpl"],
  },

  {
    id: "kisan_credit_card",
    name_en: "Kisan Credit Card (KCC)",
    name_hi: "किसान क्रेडिट कार्ड",
    benefit_en: "Short-term crop loans up to ₹3 lakh at 4% effective interest (7% with 3% govt subvention). Flexible withdrawal via ATM/credit card.",
    benefit_hi: "₹3 लाख तक का फसल ऋण 4% प्रभावी ब्याज पर (7% दर – 3% सरकारी सब्सिडी)। ATM से निकासी की सुविधा।",
    eligibility:
      "Farmer (owner-cultivator, tenant farmer, share-cropper, or SHG/JLG of farmers). Fishermen and animal husbandry farmers also eligible. No income cap.",
    documents: ["आधार कार्ड", "जमीन के कागज़ (खतौनी/पट्टा)", "बैंक पासबुक", "पासपोर्ट साइज़ फोटो", "आवेदन पत्र"],
    apply_en: "Apply at any bank branch, cooperative bank, or RRB. Loan is sanctioned within 14 working days.",
    apply_hi: "किसी भी बैंक शाखा, सहकारी बैंक या RRB में आवेदन करें। 14 कार्यदिवस में स्वीकृति।",
    tags: ["farmer", "rural", "bpl", "all"],
  },

  {
    id: "ews_scholarship",
    name_en: "Central Sector Scholarship for EWS / General Category Students",
    name_hi: "EWS / सामान्य वर्ग छात्रों के लिए केंद्रीय क्षेत्र छात्रवृत्ति",
    benefit_en: "₹10,000/year (undergraduate) to ₹20,000/year (postgraduate) for meritorious EWS students.",
    benefit_hi: "मेधावी EWS छात्रों को ₹10,000 (स्नातक) से ₹20,000 (स्नातकोत्तर) प्रति वर्ष।",
    eligibility:
      "Belongs to Economically Weaker Section (EWS — annual family income ≤ ₹8 lakh). Scored above 80th percentile in Class 12 board exams. Enrolled in a regular degree course. Age ≤ 25 years.",
    documents: ["आधार कार्ड", "EWS प्रमाण पत्र", "12वीं की मार्कशीट", "बैंक पासबुक", "आय प्रमाण पत्र", "कॉलेज प्रवेश पत्र"],
    apply_en: "Apply via National Scholarship Portal at scholarships.gov.in before the annual deadline.",
    apply_hi: "scholarships.gov.in पर राष्ट्रीय छात्रवृत्ति पोर्टल के माध्यम से निर्धारित समयसीमा से पहले आवेदन करें।",
    tags: ["student", "ews_general", "girl_child"],
  },
];

export default schemes;
