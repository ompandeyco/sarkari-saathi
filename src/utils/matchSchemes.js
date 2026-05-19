// ============================================================
// matchSchemes.js — Offline tag-based scheme matching engine
// Input:  answers { state, age, gender, occupation,
//                   income, category, disability, girl_child }
// Output: Array of scheme objects enriched with:
//         { priority, matchedTags, reason_hi, reason_en }
//         Sorted: high priority first, then medium
// ============================================================

import schemes from '../data/schemes.js';

// ── Human-readable reason per tag (bilingual) ────────────────
const TAG_REASONS = {
  farmer:        { en: 'You are a farmer / agricultural worker',    hi: 'आप किसान / कृषि मज़दूर हैं' },
  student:       { en: 'You are a student',                          hi: 'आप छात्र / छात्रा हैं' },
  bpl:           { en: 'Your income qualifies as BPL',               hi: 'आपकी आय BPL श्रेणी में है' },
  women:         { en: 'You are a woman',                            hi: 'आप महिला हैं' },
  disabled:      { en: 'You have a disability',                      hi: 'आप दिव्यांग हैं' },
  senior:        { en: 'You are a senior citizen (60+)',             hi: 'आप वरिष्ठ नागरिक हैं (60+)' },
  girl_child:    { en: 'You have a daughter below 10 years',         hi: 'आपकी 10 वर्ष से कम उम्र की बेटी है' },
  street_vendor: { en: 'You are a street vendor',                    hi: 'आप पथ विक्रेता हैं' },
  artisan:       { en: 'You are an artisan or craftsperson',         hi: 'आप कारीगर / शिल्पकार हैं' },
  sc_st_obc:     { en: 'You belong to SC / ST / OBC category',       hi: 'आप SC / ST / OBC वर्ग से हैं' },
  ews_general:   { en: 'You belong to EWS / General category',       hi: 'आप EWS / सामान्य वर्ग से हैं' },
  business:      { en: 'You run or want to start a small business',   hi: 'आप छोटा व्यवसाय करते हैं या शुरू करना चाहते हैं' },
  rural:         { en: 'This scheme covers rural areas',              hi: 'यह योजना ग्रामीण क्षेत्रों में लागू है' },
  urban:         { en: 'This scheme covers urban areas',              hi: 'यह योजना शहरी क्षेत्रों में लागू है' },
  all:           { en: 'This scheme is open to everyone',             hi: 'यह योजना सभी के लिए है' },
};

// ── Build active-tag set from user answers ───────────────────
function buildActiveTags(answers) {
  const { age, gender, occupation, income, category, disability, girl_child } = answers;
  const tags = new Set();

  // Always active
  tags.add('all');
  tags.add('rural');   // we don't ask rural/urban; include both
  tags.add('urban');

  // Occupation
  if (occupation === 'Farmer' || occupation === 'Agricultural Labourer') {
    tags.add('farmer');
  }
  if (occupation === 'Student') {
    tags.add('student');
  }
  if (occupation === 'Street Vendor') {
    tags.add('street_vendor');
  }
  if (occupation === 'Artisan / Craftsperson') {
    tags.add('artisan');
  }
  if (occupation === 'Small Business Owner' || occupation === 'Street Vendor') {
    tags.add('business');
  }

  // Income → BPL
  if (income === 'Below ₹1 lakh' || income === '₹1 – 2 lakh') {
    tags.add('bpl');
  }

  // Gender
  if (gender === 'Female') {
    tags.add('women');
  }

  // Disability
  if (disability === '40 – 79% disability' || disability === '80% or above') {
    tags.add('disabled');
  }

  // Age → Senior
  if (age === '60 – 79' || age === '80 or above') {
    tags.add('senior');
  }

  // Girl child
  if (girl_child === 'Yes') {
    tags.add('girl_child');
  }

  // Social category
  if (
    category === 'SC (Scheduled Caste)' ||
    category === 'ST (Scheduled Tribe)' ||
    category === 'OBC'
  ) {
    tags.add('sc_st_obc');
  }
  if (category === 'General / EWS') {
    tags.add('ews_general');
  }

  return tags;
}

// ── Main export ──────────────────────────────────────────────
export default async function matchSchemes(answers) {
  const activeTags = buildActiveTags(answers);

  // Tags that shouldn't inflate priority score
  const INFRA_TAGS = new Set(['all', 'rural', 'urban']);

  const results = [];

  for (const scheme of schemes) {
    const matchedTags = scheme.tags.filter((t) => activeTags.has(t));
    if (matchedTags.length === 0) continue;

    // Only non-infrastructure tags count toward priority
    const scoreTags = matchedTags.filter((t) => !INFRA_TAGS.has(t));
    const score = scoreTags.length;

    let priority;
    if (score >= 2)                           priority = 'high';
    else if (score === 1)                      priority = 'medium';
    else /* matched only via all/rural/urban */ priority = 'medium';

    // Build reason strings from scored tags
    const reasonTags = scoreTags.length > 0 ? scoreTags : matchedTags;
    const reason_en = reasonTags
      .map((t) => TAG_REASONS[t]?.en)
      .filter(Boolean)
      .join(' • ');
    const reason_hi = reasonTags
      .map((t) => TAG_REASONS[t]?.hi)
      .filter(Boolean)
      .join(' • ');

    results.push({
      ...scheme,
      priority,
      matchedTags: scoreTags,
      reason_en,
      reason_hi,
    });
  }

  // Sort: high → medium
  results.sort((a, b) => {
    if (a.priority === b.priority) return 0;
    return a.priority === 'high' ? -1 : 1;
  });

  const topResults = results.slice(0, 10);

  // Gemini API Integration
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    console.log('Skipping Gemini API: No valid key found. Using offline matches.');
    return topResults;
  }

  try {
    console.log('Calling Gemini API for smarter ranking...');
    const candidateSchemes = topResults.map(s => ({
      id: s.id,
      eligibility: s.eligibility
    }));

    const prompt = `System: You are an Indian government scheme eligibility expert. Respond ONLY with valid JSON. No explanation, no markdown, no extra text.

User profile: ${JSON.stringify(answers)}
Candidate schemes: ${JSON.stringify(candidateSchemes)}
Return only this JSON format:
{
  "matches": [
    { 
      "id": "scheme_id",
      "priority": "high/medium/low",
      "reason_hi": "one line in simple Hindi why they qualify",
      "reason_en": "one line in English why they qualify"
    }
  ]
}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 1000
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API failed with status: ${response.status}`);
    }

    const data = await response.json();
    let text = data.candidates[0].content.parts[0].text;
    
    // Clean up potential markdown wrapping
    if (text.startsWith('\`\`\`json')) {
      text = text.replace(/^\`\`\`json/, '').replace(/\`\`\`$/, '').trim();
    } else if (text.startsWith('\`\`\`')) {
      text = text.replace(/^\`\`\`/, '').replace(/\`\`\`$/, '').trim();
    }

    const parsed = JSON.parse(text);

    // Merge Gemini responses
    const mergedResults = [];
    for (const match of parsed.matches) {
      const original = topResults.find(s => s.id === match.id);
      if (original) {
        mergedResults.push({
          ...original,
          priority: match.priority,
          reason_hi: match.reason_hi,
          reason_en: match.reason_en
        });
      }
    }

    // Include any schemes Gemini missed but were in topResults
    const mergedIds = new Set(mergedResults.map(s => s.id));
    for (const s of topResults) {
      if (!mergedIds.has(s.id)) {
        mergedResults.push(s);
      }
    }

    // Re-sort: high -> medium -> low
    const pScore = { high: 0, medium: 1, low: 2 };
    mergedResults.sort((a, b) => {
      const scoreA = pScore[a.priority] ?? 3;
      const scoreB = pScore[b.priority] ?? 3;
      return scoreA - scoreB;
    });

    console.log('Gemini API call successful.');
    return mergedResults;

  } catch (err) {
    console.error('Gemini API Error, falling back to offline logic:', err);
    return topResults;
  }
}
