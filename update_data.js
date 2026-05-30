import fs from 'fs';

// Update earnOpportunities.js
const oppPath = 'd:/omproject/sarkari-saathi/src/data/earnOpportunities.js';
let oppContent = fs.readFileSync(oppPath, 'utf8');

const oppUpdates = {
  'csc_operator': { en: 'Open csc.gov.in', hi: 'csc.gov.in खोलें' },
  'pm_internship': { en: 'Open PM Internship Portal', hi: 'PM Internship Portal खोलें' },
  'pmkvy_training': { en: 'Open Skill India Portal', hi: 'Skill India Portal खोलें' },
  'mgnrega_mate': { en: 'Open NREGA Portal', hi: 'NREGA Portal खोलें' },
  'ncs_jobs': { en: 'Open NCS Portal', hi: 'NCS Portal खोलें' }
};

for (const [id, labels] of Object.entries(oppUpdates)) {
  const regex = new RegExp(`(id:\\s*["']${id}["'][\\s\\S]*?steps:\\s*\\[\\s*\\{[\\s\\S]*?)(link:\\s*["'][^"']+["'],)`);
  oppContent = oppContent.replace(regex, `$1$2\n        link_label_en: "${labels.en}",\n        link_label_hi: "${labels.hi}",`);
}

fs.writeFileSync(oppPath, oppContent);

// Update schemes.js
const schemePath = 'd:/omproject/sarkari-saathi/src/data/schemes.js';
let schemeContent = fs.readFileSync(schemePath, 'utf8');

const schemeLinks = {
  "pm_kisan": "https://pmkisan.gov.in/",
  "ayushman_bharat": "https://beneficiary.nha.gov.in/",
  "pm_awas_gramin": "https://pmaymis.gov.in/",
  "mgnrega": "https://nrega.nic.in/",
  "pm_mudra": "https://www.mudra.org.in/",
  "nsp_scholarship": "https://scholarships.gov.in/",
  "pm_ujjwala": "https://www.pmuy.gov.in/",
  "sukanya_samriddhi": "https://www.indiapost.gov.in/",
  "pm_vishwakarma": "https://pmvishwakarma.gov.in/",
  "pm_matru_vandana": "https://pmmvy.wcd.gov.in/",
  "disability_pension_nsap": "https://nsap.nic.in/",
  "old_age_pension_ignoaps": "https://nsap.nic.in/",
  "pm_svanidhi": "https://pmsvanidhi.mohua.gov.in/",
  "kisan_credit_card": "https://www.nabard.org/",
  "ews_scholarship": "https://scholarships.gov.in/",
  "pm_jandhan": "https://pmjdy.gov.in/",
  "atal_pension": "https://www.npscra.nsdl.co.in/",
  "pm_jjby": "https://jansuraksha.gov.in/",
  "pm_sby": "https://jansuraksha.gov.in/",
  "pmkvy": "https://www.skillindiadigital.gov.in/",
  "standup_india": "https://www.standupmitra.in/",
  "bbbp": "https://wcd.nic.in/",
  "pm_fby": "https://pmfby.gov.in/",
  "soil_health_card": "https://soilhealth.dac.gov.in/",
  "nrlm": "https://aajeevika.gov.in/"
};

for (const [id, link] of Object.entries(schemeLinks)) {
  const regex = new RegExp(`(id:\\s*["']${id}["'][\\s\\S]*?)(deadline:\\s*["'][^"']+["'])`);
  schemeContent = schemeContent.replace(regex, `$1$2,\n    apply_link: "${link}"`);
}

fs.writeFileSync(schemePath, schemeContent);
