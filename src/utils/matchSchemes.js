import config from '../config.js';
import schemes from '../data/schemes.js';
import stateSchemes from '../data/stateSchemes.js';

export async function matchWithRAG(answers, lang) {
  try {
    const response = await fetch(
      `${config.API_URL}/match-schemes`,
      {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          profile: answers,
          lang: lang
        }),
        signal: AbortSignal.timeout(15000)
      }
    )
    if (!response.ok) throw new Error('Backend failed')
    const data = await response.json()
    return data
  } catch (error) {
    console.log('RAG unavailable, using local:', error)
    return null
  }
}

export default async function matchSchemes(answers, lang) {
  const allLocalSchemes = [...schemes, ...stateSchemes];

  try {
    const filters = {};
    if (answers.situation === 'student_earning') {
      filters.beneficiaryType = ["Students"];
    } else if (answers.situation === 'farmer_extra') {
      filters.beneficiaryType = ["Farmers"];
    } else if (answers.age_group === 'senior') {
      filters.beneficiaryType = ["Senior Citizens"];
    }

    const reqBody = {
      lang: lang === 'hi' ? 'hi' : 'en',
      query: "",
      keyword: "",
      filters: filters,
      sort: "relevance",
      from: 0,
      size: 50
    };

    const res = await fetch('https://api.myscheme.gov.in/search/v4/schemes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reqBody)
    });

    if (!res.ok) {
      throw new Error("MyScheme API failed with status: " + res.status);
    }

    const data = await res.json();
    
    let apiSchemes = [];
    if (data && data.data && data.data.hits && data.data.hits.items) {
      apiSchemes = data.data.hits.items.map(s => ({
        id: s.id || Math.random().toString(),
        name_hi: s.schemeNameHi || s.schemeName || s.title || "योजना",
        name_en: s.schemeName || s.title || "Scheme",
        benefit_hi: s.schemeShortDescriptionHi || s.schemeShortDescription || s.benefitDescriptionHi || s.benefitDescription || "लाभ",
        benefit_en: s.schemeShortDescription || s.description || s.benefitDescription || "Benefit",
        ministry_hi: s.ministryNameHi || s.nodalMinistryNameHi || "",
        ministry_en: s.ministryName || s.nodalMinistryName || "",
        tags: s.tags || [],
        url: s.schemeUrl || `https://www.myscheme.gov.in/schemes/${s.slug}`,
        isApi: true
      }));
    } else {
      throw new Error("Invalid API response format");
    }

    return {
      type: 'schemes',
      success: true,
      data: apiSchemes
    };

  } catch (error) {
    console.warn("Falling back to local schemes due to:", error.message);
    
    return {
      type: 'schemes',
      success: false,
      data: allLocalSchemes.map(s => ({
        ...s,
        isApi: false,
        url: s.url || '#'
      }))
    };
  }
}
