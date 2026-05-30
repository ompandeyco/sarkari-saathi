const earnOpportunities = [
  {
    id: "csc_operator",
    title_hi: "CSC Operator बनें",
    title_en: "Become a CSC Operator",
    description_hi: "आपके पास smartphone/laptop है, गाँव या छोटे शहर में रहते हैं — यह आपके लिए perfect है। सरकार खुद training देती है।",
    description_en: "You have a smartphone/laptop and live in a village/town — this is perfect. Govt provides training.",
    earning_hi: "₹15,000 - 25,000/month",
    earning_en: "₹15,000 - 25,000/month",
    time_to_start_hi: "7-15 दिन",
    time_to_start_en: "7-15 days",
    education_hi: "10th pass",
    education_en: "10th pass",
    requirements_hi: ["Smartphone/Laptop", "Basic Internet", "Aadhaar Card", "Bank Account"],
    requirements_en: ["Smartphone/Laptop", "Basic Internet", "Aadhaar Card", "Bank Account"],
    tags: ["digital", "village", "small_town"],
    government_backed: true,
    steps: [
      {
        title_hi: "CSC portal पर register करें",
        title_en: "Register on CSC portal",
        link: "https://www.csc.gov.in/",
        link_label_en: "Open csc.gov.in",
        link_label_hi: "csc.gov.in खोलें",
        time_hi: "20 मिनट", 
        time_en: "20 mins"
      },
      {
        title_hi: "TEC certificate करें (free)",
        title_en: "Complete TEC certificate (free)",
        link: "https://www.cscentrepreneur.in/",
        time_hi: "2-3 दिन", 
        time_en: "2-3 days"
      },
      {
        title_hi: "Approval मिलने पर शुरू करें",
        title_en: "Start after getting approval",
        link: "https://www.csc.gov.in/services",
        time_hi: "7-15 दिन", 
        time_en: "7-15 days"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Setup और registration", note_en: "Setup and registration" },
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹3,000 - 5,000", note_hi: "शुरुआती customers", note_en: "Initial customers" },
        { period_hi: "3 महीने बाद", period_en: "After 3 months", amount: "₹8,000 - 12,000", note_hi: "Regular income शुरू", note_en: "Regular income starts" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹15,000 - 25,000", note_hi: "Full potential", note_en: "Full potential" }
      ]
    },
    best_for: ["want_own_business", "young_10th", "young_12th", "young_graduate", "adult_10th", "adult_graduate", "phone_internet", "shop_space", "village", "small_town"],
    schemes: ["pm_mudra"]
  },
  {
    id: "pm_internship",
    title_hi: "PM Internship Scheme",
    title_en: "PM Internship Scheme",
    description_hi: "बड़ी कंपनियों में सीधा काम सीखने का मौका। बिना किसी experience के भी apply कर सकते हैं।",
    description_en: "Direct chance to learn in top companies. Apply even without any prior experience.",
    earning_hi: "₹5,000/month (Stipend)",
    earning_en: "₹5,000/month (Stipend)",
    time_to_start_hi: "15-30 दिन",
    time_to_start_en: "15-30 days",
    education_hi: "12th / Graduate",
    education_en: "12th / Graduate",
    requirements_hi: ["Aadhaar", "Bank Account", "PAN Card", "Passport Photo"],
    requirements_en: ["Aadhaar", "Bank Account", "PAN Card", "Passport Photo"],
    tags: ["digital", "big_city", "small_town"],
    government_backed: true,
    steps: [
      {
        title_hi: "Portal पर account बनाएं",
        title_en: "Create account on portal",
        link: "https://pminternship.mca.gov.in/",
        link_label_en: "Open PM Internship Portal",
        link_label_hi: "PM Internship Portal खोलें",
        time_hi: "15 मिनट", 
        time_en: "15 mins"
      },
      {
        title_hi: "Profile और resume भरें",
        title_en: "Fill profile and resume",
        link: "https://pminternship.mca.gov.in/",
        time_hi: "1 घंटा", 
        time_en: "1 hour"
      },
      {
        title_hi: "Companies को apply करें",
        title_en: "Apply to companies",
        link: "https://pminternship.mca.gov.in/",
        time_hi: "रोज़ 30 मिनट", 
        time_en: "30 mins daily"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Application process", note_en: "Application process" },
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹5,000", note_hi: "Stipend", note_en: "Stipend" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹5,000+", note_hi: "Experience gained", note_en: "Experience gained" },
        { period_hi: "1 साल बाद", period_en: "After 1 year", amount: "Job Offer", note_hi: "Full-time job potential", note_en: "Full-time job potential" }
      ]
    },
    best_for: ["no_job", "studying_no_money", "young_12th", "young_graduate", "big_city", "small_town"],
    schemes: []
  },
  {
    id: "pmkvy_training",
    title_hi: "PMKVY स्किल ट्रेनिंग और जॉब",
    title_en: "PMKVY Skill Training & Job",
    description_hi: "सरकार से फ्री में काम सीखें और ट्रेनिंग पूरी होने पर पक्की नौकरी पाएं।",
    description_en: "Learn skills for free from govt and get a confirmed job after training.",
    earning_hi: "₹10,000 - 20,000/month",
    earning_en: "₹10,000 - 20,000/month",
    time_to_start_hi: "3-6 महीने (ट्रेनिंग के बाद)",
    time_to_start_en: "3-6 months (After training)",
    education_hi: "8th / 10th / 12th pass",
    education_en: "8th / 10th / 12th pass",
    requirements_hi: ["Aadhaar Card", "Mobile Number", "2 Passport Photos", "Bank Account"],
    requirements_en: ["Aadhaar Card", "Mobile Number", "2 Passport Photos", "Bank Account"],
    tags: ["training", "small_town", "village", "big_city"],
    government_backed: true,
    steps: [
      {
        title_hi: "नज़दीकी center खोजें",
        title_en: "Find nearest training center",
        link: "https://www.skillindiadigital.gov.in/",
        link_label_en: "Open Skill India Portal",
        link_label_hi: "Skill India Portal खोलें",
        time_hi: "10 मिनट", 
        time_en: "10 mins"
      },
      {
        title_hi: "Course enroll करें (free)",
        title_en: "Enroll in course (free)",
        link: "https://www.skillindiadigital.gov.in/",
        time_hi: "1 दिन", 
        time_en: "1 day"
      },
      {
        title_hi: "Training पूरी करें + job पाएं",
        title_en: "Complete training + get job",
        link: "https://www.skillindiadigital.gov.in/",
        time_hi: "3-6 महीने", 
        time_en: "3-6 months"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Registration & setup", note_en: "Registration & setup" },
        { period_hi: "3 महीने", period_en: "3 months", amount: "Free Training", note_hi: "Skill building", note_en: "Skill building" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹10,000 - 15,000", note_hi: "Entry-level job", note_en: "Entry-level job" },
        { period_hi: "1 साल बाद", period_en: "After 1 year", amount: "₹15,000 - 20,000", note_hi: "Experience gained", note_en: "Experience gained" }
      ]
    },
    best_for: ["no_job", "teen_10th", "young_10th", "young_12th", "adult_10th", "nothing", "village", "small_town", "big_city"],
    schemes: ["pmkvy"]
  },
  {
    id: "mgnrega_mate",
    title_hi: "मनरेगा मेट (MGNREGA Mate)",
    title_en: "MGNREGA Mate",
    description_hi: "गाँव में मनरेगा मजदूरों की हाजिरी और काम का हिसाब रखने का सरकारी काम।",
    description_en: "Govt job of maintaining attendance & records of MGNREGA workers in your village.",
    earning_hi: "₹8,000 - 12,000/month",
    earning_en: "₹8,000 - 12,000/month",
    time_to_start_hi: "10-20 दिन",
    time_to_start_en: "10-20 days",
    education_hi: "8th / 10th pass",
    education_en: "8th / 10th pass",
    requirements_hi: ["गाँव का निवासी प्रमाण", "Aadhaar Card", "Bank Account", "Job Card"],
    requirements_en: ["Village resident proof", "Aadhaar Card", "Bank Account", "Job Card"],
    tags: ["village", "physical"],
    government_backed: true,
    steps: [
      {
        title_hi: "ग्राम पंचायत में जाएं",
        title_en: "Visit Gram Panchayat office",
        link: "https://nrega.nic.in/",
        link_label_en: "Open NREGA Portal",
        link_label_hi: "NREGA Portal खोलें",
        time_hi: "1 दिन", 
        time_en: "1 day"
      },
      {
        title_hi: "Job Card के लिए apply करें",
        title_en: "Apply for Job Card",
        link: "https://nrega.nic.in/",
        time_hi: "15 दिन", 
        time_en: "15 days"
      },
      {
        title_hi: "काम के लिए request दें",
        title_en: "Request for work allocation",
        link: "https://nrega.nic.in/",
        time_hi: "15 दिन में मिलेगा", 
        time_en: "Within 15 days"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Application", note_en: "Application" },
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹4,000 - 6,000", note_hi: "Initial duty", note_en: "Initial duty" },
        { period_hi: "3 महीने बाद", period_en: "After 3 months", amount: "₹8,000 - 10,000", note_hi: "Regular pay", note_en: "Regular pay" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹10,000 - 12,000", note_hi: "Full earning", note_en: "Full earning" }
      ]
    },
    best_for: ["no_job", "job_low_salary", "adult_10th", "40plus", "village", "nothing"],
    schemes: ["mgnrega"]
  },
  {
    id: "ncs_jobs",
    title_hi: "NCS (National Career Service) Jobs",
    title_en: "NCS (National Career Service) Jobs",
    description_hi: "सरकार के पोर्टल पर अपने शहर में प्राइवेट और सरकारी नौकरियां खोजें।",
    description_en: "Find private and govt jobs in your city on the govt portal.",
    earning_hi: "₹12,000 - 30,000/month",
    earning_en: "₹12,000 - 30,000/month",
    time_to_start_hi: "10-30 दिन",
    time_to_start_en: "10-30 days",
    education_hi: "10th / 12th / Graduate",
    education_en: "10th / 12th / Graduate",
    requirements_hi: ["Resume/CV", "Aadhaar Card", "Mobile Number", "Email ID"],
    requirements_en: ["Resume/CV", "Aadhaar Card", "Mobile Number", "Email ID"],
    tags: ["digital", "jobs", "big_city", "small_town"],
    government_backed: true,
    steps: [
      {
        title_hi: "NCS portal पर register करें",
        title_en: "Register on NCS portal",
        link: "https://www.ncs.gov.in/",
        link_label_en: "Open NCS Portal",
        link_label_hi: "NCS Portal खोलें",
        time_hi: "20 मिनट", 
        time_en: "20 mins"
      },
      {
        title_hi: "Resume और skills add करें",
        title_en: "Add resume and skills",
        link: "https://www.ncs.gov.in/",
        time_hi: "1 घंटा", 
        time_en: "1 hour"
      },
      {
        title_hi: "Jobs खोजें और apply करें",
        title_en: "Search and apply for jobs",
        link: "https://www.ncs.gov.in/",
        time_hi: "रोज़", 
        time_en: "Daily"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Applying", note_en: "Applying" },
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹0", note_hi: "Interviews", note_en: "Interviews" },
        { period_hi: "2 महीने बाद", period_en: "After 2 months", amount: "₹12,000 - 20,000", note_hi: "First salary", note_en: "First salary" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹15,000 - 30,000", note_hi: "Stable income", note_en: "Stable income" }
      ]
    },
    best_for: ["no_job", "lost_job", "job_low_salary", "young_12th", "young_graduate", "adult_graduate", "big_city", "small_town", "phone_internet"]
  },
  {
    id: "drone_pilot",
    title_hi: "ड्रोन पायलट बनें",
    title_en: "Become a Drone Pilot",
    description_hi: "खेती और अन्य कामों के लिए ड्रोन उड़ाएं और अच्छी कमाई करें।",
    description_en: "Fly drones for farming and other purposes and earn well.",
    earning_hi: "₹25,000 - 40,000/month",
    earning_en: "₹25,000 - 40,000/month",
    time_to_start_hi: "2-3 महीने",
    time_to_start_en: "2-3 months",
    education_hi: "10th pass",
    education_en: "10th pass",
    requirements_hi: ["10th Pass Certificate", "Aadhaar Card", "Medical Fitness Certificate", "Passport Photo"],
    requirements_en: ["10th Pass Certificate", "Aadhaar Card", "Medical Fitness Certificate", "Passport Photo"],
    tags: ["tech", "village", "small_town"],
    government_backed: true,
    steps: [
      {
        title_hi: "DGCA अप्रूव्ड सेंटर खोजें",
        title_en: "Find DGCA approved center",
        link: "https://dgca.gov.in/",
        time_hi: "1 दिन", 
        time_en: "1 day"
      },
      {
        title_hi: "ड्रोन पायलट ट्रेनिंग पूरी करें",
        title_en: "Complete drone pilot training",
        link: "https://dgca.gov.in/",
        time_hi: "2-3 हफ्ते", 
        time_en: "2-3 weeks"
      },
      {
        title_hi: "लाइसेंस लें और काम शुरू करें",
        title_en: "Get license and start work",
        link: "https://dgca.gov.in/",
        time_hi: "1-2 महीने", 
        time_en: "1-2 months"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹0", note_hi: "Training", note_en: "Training" },
        { period_hi: "दूसरा महीना", period_en: "Second month", amount: "₹0", note_hi: "License", note_en: "License" },
        { period_hi: "3 महीने बाद", period_en: "After 3 months", amount: "₹15,000 - 20,000", note_hi: "Initial clients", note_en: "Initial clients" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹30,000+", note_hi: "Stable business", note_en: "Stable business" }
      ]
    },
    best_for: ["young_10th", "young_12th", "village", "small_town"]
  },
  {
    id: "jan_aushadhi",
    title_hi: "जन औषधि केंद्र खोलें",
    title_en: "Open Jan Aushadhi Kendra",
    description_hi: "सस्ती दवाइयों का मेडिकल स्टोर खोलें। सरकार ₹5 लाख तक की मदद देती है।",
    description_en: "Open a generic medicine store. Govt provides up to ₹5 lakh assistance.",
    earning_hi: "₹30,000 - 50,000+/month",
    earning_en: "₹30,000 - 50,000+/month",
    time_to_start_hi: "2-3 महीने",
    time_to_start_en: "2-3 months",
    education_hi: "D.Pharma / B.Pharma",
    education_en: "D.Pharma / B.Pharma",
    requirements_hi: ["D.Pharma/B.Pharma Degree", "Shop Space (120 sq ft)", "Aadhaar & PAN", "Bank Account"],
    requirements_en: ["D.Pharma/B.Pharma Degree", "Shop Space (120 sq ft)", "Aadhaar & PAN", "Bank Account"],
    tags: ["business", "shop_space"],
    government_backed: true,
    steps: [
      {
        title_hi: "जन औषधि पोर्टल पर जाएं",
        title_en: "Visit Jan Aushadhi portal",
        link: "https://janaushadhi.gov.in/",
        time_hi: "20 मिनट", 
        time_en: "20 mins"
      },
      {
        title_hi: "केंद खोलने के लिए अप्लाई करें",
        title_en: "Apply to open a kendra",
        link: "https://janaushadhi.gov.in/",
        time_hi: "1 दिन", 
        time_en: "1 day"
      },
      {
        title_hi: "अप्रूवल के बाद स्टोर सेटअप करें",
        title_en: "Setup store after approval",
        link: "https://janaushadhi.gov.in/",
        time_hi: "2 महीने", 
        time_en: "2 months"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "1-2 महीने", period_en: "1-2 months", amount: "₹0", note_hi: "Setup phase", note_en: "Setup phase" },
        { period_hi: "3 महीने बाद", period_en: "After 3 months", amount: "₹10,000 - 20,000", note_hi: "Initial sales", note_en: "Initial sales" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹20,000 - 30,000", note_hi: "Regular customers", note_en: "Regular customers" },
        { period_hi: "1 साल बाद", period_en: "After 1 year", amount: "₹40,000+", note_hi: "Established store", note_en: "Established store" }
      ]
    },
    best_for: ["want_own_business", "adult_graduate", "shop_space"]
  },
  {
    id: "naps_apprentice",
    title_hi: "नेशनल अप्रेंटिसशिप (NAPS)",
    title_en: "National Apprenticeship (NAPS)",
    description_hi: "कंपनियों में काम करते हुए सीखें और हर महीने स्टाइपेंड पाएं।",
    description_en: "Learn while working in companies and get monthly stipend.",
    earning_hi: "₹5,000 - 9,000/month",
    earning_en: "₹5,000 - 9,000/month",
    time_to_start_hi: "15-30 दिन",
    time_to_start_en: "15-30 days",
    education_hi: "10th / 12th / ITI",
    education_en: "10th / 12th / ITI",
    requirements_hi: ["Aadhaar", "Bank Account", "10th/12th/ITI Marksheet", "Passport Photo"],
    requirements_en: ["Aadhaar", "Bank Account", "10th/12th/ITI Marksheet", "Passport Photo"],
    tags: ["training", "jobs"],
    government_backed: true,
    steps: [
      {
        title_hi: "Portal पर register करें",
        title_en: "Register on portal",
        link: "https://www.apprenticeshipindia.gov.in/",
        time_hi: "20 मिनट", 
        time_en: "20 mins"
      },
      {
        title_hi: "Trade और location चुनें",
        title_en: "Select trade and location",
        link: "https://www.apprenticeshipindia.gov.in/",
        time_hi: "30 मिनट", 
        time_en: "30 mins"
      },
      {
        title_hi: "Company को apply करें",
        title_en: "Apply to company",
        link: "https://www.apprenticeshipindia.gov.in/",
        time_hi: "1-2 हफ्ते", 
        time_en: "1-2 weeks"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Registration", note_en: "Registration" },
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹0", note_hi: "Interviews", note_en: "Interviews" },
        { period_hi: "3 महीने बाद", period_en: "After 3 months", amount: "₹5,000 - 9,000", note_hi: "Stipend begins", note_en: "Stipend begins" },
        { period_hi: "1 साल बाद", period_en: "After 1 year", amount: "Job Offer", note_hi: "Full-time job", note_en: "Full-time job" }
      ]
    },
    best_for: ["no_job", "teen_10th", "young_10th", "young_12th"]
  },
  {
    id: "rozgar_mela",
    title_hi: "रोजगार मेला",
    title_en: "Rozgar Mela",
    description_hi: "विभिन्न कंपनियों में सीधे नौकरी पाने का मौका।",
    description_en: "Chance to get direct jobs in various companies.",
    earning_hi: "₹10,000 - 25,000/month",
    earning_en: "₹10,000 - 25,000/month",
    time_to_start_hi: "15-30 दिन",
    time_to_start_en: "15-30 days",
    education_hi: "10th / 12th / Graduate",
    education_en: "10th / 12th / Graduate",
    requirements_hi: ["Resume", "Aadhaar", "Educational Certificates", "Passport Photo"],
    requirements_en: ["Resume", "Aadhaar", "Educational Certificates", "Passport Photo"],
    tags: ["jobs", "offline"],
    government_backed: true,
    steps: [
      {
        title_hi: "आने वाले मेले की जानकारी लें",
        title_en: "Check upcoming mela details",
        link: "https://rozgarmela.gov.in/",
        time_hi: "15 मिनट", 
        time_en: "15 mins"
      },
      {
        title_hi: "रजिस्टर करें",
        title_en: "Register",
        link: "https://rozgarmela.gov.in/",
        time_hi: "30 मिनट", 
        time_en: "30 mins"
      },
      {
        title_hi: "मेले में जाकर इंटरव्यू दें",
        title_en: "Attend mela and interview",
        link: "https://rozgarmela.gov.in/",
        time_hi: "मेले के दिन", 
        time_en: "On mela day"
      }
    ],
    earningBreakdown: {
      weeks: [
        { period_hi: "पहला हफ्ता", period_en: "First week", amount: "₹0", note_hi: "Preparation", note_en: "Preparation" },
        { period_hi: "पहला महीना", period_en: "First month", amount: "₹0", note_hi: "Interviews", note_en: "Interviews" },
        { period_hi: "3 महीने बाद", period_en: "After 3 months", amount: "₹10,000 - 15,000", note_hi: "Job starts", note_en: "Job starts" },
        { period_hi: "6 महीने बाद", period_en: "After 6 months", amount: "₹15,000 - 25,000", note_hi: "Stable salary", note_en: "Stable salary" }
      ]
    },
    best_for: ["no_job", "lost_job", "young_12th", "young_graduate"]
  }
];

export default earnOpportunities;
