import earnOpportunities from '../data/earnOpportunities.js';

export default async function matchEarning(answers) {
  const fallbackData = {
    type: 'earn',
    data: {
      best_match: earnOpportunities[0],
      opportunities: earnOpportunities.slice(1),
      quick_wins: []
    }
  };

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) return fallbackData;

  try {
    const systemPrompt = `You are India's best career advisor for youth and unemployed people. Return ONLY valid JSON.`;
    
    const userPrompt = `User profile:
${JSON.stringify(answers)}

Return a comprehensive JSON with:
{
  "best_match": {
    "title_hi": "", "title_en": "",
    "earning_hi": "", "earning_en": "",
    "why_perfect_hi": "", "why_perfect_en": "",
    "requirements_hi": ["", ""], "requirements_en": ["", ""],
    "steps": [
      {
        "title_hi": "", "title_en": "",
        "link": "real URL",
        "time_hi": "", "time_en": ""
      }
    ],
    "time_to_start_hi": "", "time_to_start_en": "",
    "education_needed": "",
    "government_backed": true,
    "earningBreakdown": {
      "weeks": [{
        "period_hi": "", "period_en": "",
        "amount": "",
        "note_hi": "", "note_en": ""
      }]
    }
  },
  "opportunities": [
    // 8 items with exact same structure as best_match
  ],
  "quick_wins": [
    // 3 things they can start THIS WEEK with zero investment
    // Exact same structure as best_match
  ]
}

Make sure:
- teen (15-18): only legal age-appropriate options
- student_earning: part time + online options
- educated_unemployed: internships + jobs
- farmer_extra: agriculture tech options  
- village location: offline-friendly options
- no_smartphone: no digital-only options
- Each opportunity has REAL official link in steps
- Earning amounts realistic for India 2025`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) throw new Error('Gemini API error');

    const data = await response.json();
    let text = data.candidates[0].content.parts[0].text;
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(text);

    return {
      type: 'earn',
      data: parsed
    };
  } catch (err) {
    console.error("Gemini Live Search Error:", err);
    return fallbackData;
  }
}
