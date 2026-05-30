const fetch = require('node-fetch'); // If node 18+, fetch is global

async function testAPI() {
  try {
    const res = await fetch('https://api.myscheme.gov.in/search/v4/schemes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        "lang": "en",
        "query": "",
        "keyword": "",
        "filters": {},
        "sort": "relevance",
        "from": 0,
        "size": 1
      })
    });
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (e) {
    console.error(e);
  }
}

testAPI();
