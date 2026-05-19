// ============================================================
// SarkariSaathi — Chatbot Questions
// 8 questions | Bilingual (Hindi + English)
// ============================================================

const questions = [
  {
    id: "state",
    text_en: "Which state do you live in?",
    text_hi: "आप किस राज्य में रहते हैं?",
    options: [
      "Andhra Pradesh",
      "Assam",
      "Bihar",
      "Chhattisgarh",
      "Gujarat",
      "Haryana",
      "Himachal Pradesh",
      "Jharkhand",
      "Karnataka",
      "Kerala",
      "Madhya Pradesh",
      "Maharashtra",
      "Odisha",
      "Punjab",
      "Rajasthan",
      "Tamil Nadu",
      "Telangana",
      "Uttar Pradesh",
      "Uttarakhand",
      "West Bengal",
      "Delhi",
      "Other",
    ],
  },

  {
    id: "age",
    text_en: "What is your age group?",
    text_hi: "आपकी उम्र कितनी है?",
    options: [
      "Under 18",
      "18 – 25",
      "26 – 40",
      "41 – 59",
      "60 – 79",
      "80 or above",
    ],
  },

  {
    id: "gender",
    text_en: "What is your gender?",
    text_hi: "आपका लिंग क्या है?",
    options: [
      "Male",
      "Female",
      "Other",
    ],
  },

  {
    id: "occupation",
    text_en: "What is your main occupation?",
    text_hi: "आपका मुख्य पेशा क्या है?",
    options: [
      "Farmer",
      "Agricultural Labourer",
      "Artisan / Craftsperson",
      "Street Vendor",
      "Small Business Owner",
      "Daily Wage Worker",
      "Student",
      "Homemaker",
      "Government Employee",
      "Private Job",
      "Unemployed",
      "Other",
    ],
  },

  {
    id: "income",
    text_en: "What is your annual family income?",
    text_hi: "आपके परिवार की सालाना आमदनी कितनी है?",
    options: [
      "Below ₹1 lakh",
      "₹1 – 2 lakh",
      "₹2 – 5 lakh",
      "₹5 – 8 lakh",
      "Above ₹8 lakh",
    ],
  },

  {
    id: "category",
    text_en: "What is your social category?",
    text_hi: "आप किस सामाजिक वर्ग से हैं?",
    options: [
      "SC (Scheduled Caste)",
      "ST (Scheduled Tribe)",
      "OBC",
      "General / EWS",
      "Minority",
      "Don't know",
    ],
  },

  {
    id: "disability",
    text_en: "Do you have a disability?",
    text_hi: "क्या आप दिव्यांग हैं?",
    options: [
      "No disability",
      "40 – 79% disability",
      "80% or above",
    ],
  },

  {
    id: "girl_child",
    text_en: "Do you have a daughter below 10 years of age?",
    text_hi: "क्या आपकी 10 वर्ष से कम उम्र की बेटी है?",
    options: [
      "Yes",
      "No",
    ],
  },
];

export default questions;
