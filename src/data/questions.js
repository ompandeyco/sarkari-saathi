const questions = [
  {
    id: "problem",
    bot_prefix_hi: "नमस्ते! 🙏 मैं आपकी situation समझना चाहता हूं। पहले बताइए —",
    bot_prefix_en: "Hello! 🙏 I want to understand your situation. First tell me —",
    text_hi: "अभी आपकी ज़िंदगी में सबसे बड़ी problem क्या है?",
    text_en: "What is the biggest problem in your life right now?",
    options: [
      { value: "no_job", hi: "नौकरी नहीं है, पैसे नहीं आ रहे", en: "No job, no income coming in" },
      { value: "job_low_salary", hi: "नौकरी है पर तनख्वाह बहुत कम है", en: "Have job but salary is too low" },
      { value: "studying_no_money", hi: "पढ़ रहा/रही हूं, खर्चे नहीं निकलते", en: "Studying but can't cover expenses" },
      { value: "farming_not_enough", hi: "खेती है पर उससे घर नहीं चलता", en: "Have farm but it's not enough" },
      { value: "want_own_business", hi: "खुद का काम शुरू करना है, पता नहीं कहाँ से शुरू करूं", en: "Want to start own work but don't know where to begin" },
      { value: "lost_job", hi: "पहले काम था, अब नहीं है", en: "Had work before, don't have it now" }
    ]
  },
  {
    id: "age_education",
    bot_prefix_hi: "समझ गया। और बताइए —",
    bot_prefix_en: "Understood. Tell me more —",
    text_hi: "आपकी उम्र और पढ़ाई?",
    text_en: "Your age and education?",
    options: [
      { value: "teen_10th", hi: "15-18 साल, 10वीं से कम", en: "15-18 years, below 10th" },
      { value: "young_10th", hi: "18-25 साल, 10वीं पास", en: "18-25 years, 10th pass" },
      { value: "young_12th", hi: "18-25 साल, 12वीं पास", en: "18-25 years, 12th pass" },
      { value: "young_graduate", hi: "18-25 साल, Graduate", en: "18-25 years, Graduate" },
      { value: "adult_10th", hi: "25-40 साल, 10वीं/12वीं पास", en: "25-40 years, 10th/12th pass" },
      { value: "adult_graduate", hi: "25-40 साल, Graduate", en: "25-40 years, Graduate" },
      { value: "40plus", hi: "40 साल से ऊपर", en: "Above 40 years" }
    ]
  },
  {
    id: "has",
    bot_prefix_hi: "ठीक है। अब बताइए —",
    bot_prefix_en: "Okay. Now tell me —",
    text_hi: "आपके पास अभी क्या है जिससे शुरुआत हो सके?",
    text_en: "What do you currently have to start with?",
    options: [
      { value: "phone_internet", hi: "स्मार्टफोन और इंटरनेट", en: "Smartphone and internet" },
      { value: "phone_no_internet", hi: "फोन है पर internet कम चलता है", en: "Have phone but limited internet" },
      { value: "vehicle", hi: "गाड़ी या बाइक है", en: "Have vehicle or bike" },
      { value: "land", hi: "ज़मीन है (खेत या प्लॉट)", en: "Have land (farm or plot)" },
      { value: "shop_space", hi: "दुकान या घर में जगह है", en: "Have shop or space at home" },
      { value: "nothing", hi: "कुछ नहीं, बस मेहनत करने को तैयार हूं", en: "Nothing, but ready to work hard" }
    ]
  },
  {
    id: "location",
    bot_prefix_hi: "बढ़िया। एक आखिरी सवाल —",
    bot_prefix_en: "Great. One last question —",
    text_hi: "आप कहाँ रहते हैं और कितना कमाना चाहते हैं?",
    text_en: "Where do you live and how much do you want to earn?",
    options: [
      { value: "village", hi: "गाँव में", en: "Village" },
      { value: "small_town", hi: "छोटे शहर में", en: "Small town" },
      { value: "big_city", hi: "बड़े शहर में", en: "Big city" }
    ]
  },
  {
    id: "target_earning",
    bot_prefix_hi: "और महीने में कितना target है?",
    bot_prefix_en: "And what's your monthly target?",
    text_hi: "आप कितना कमाना चाहते हैं?",
    text_en: "How much do you want to earn?",
    options: [
      { value: "5k_10k", hi: "₹5,000 - 10,000", en: "₹5,000 - 10,000" },
      { value: "10k_25k", hi: "₹10,000 - 25,000", en: "₹10,000 - 25,000" },
      { value: "25k_plus", hi: "₹25,000 से ज़्यादा", en: "More than ₹25,000" }
    ]
  }
];

export default questions;
