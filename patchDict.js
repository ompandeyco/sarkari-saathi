import fs from 'fs';

let code = fs.readFileSync('src/data/schemes.js', 'utf8');

const docDict = {
  "आधार कार्ड": "Aadhaar Card",
  "राशन कार्ड": "Ration Card",
  "राशन कार्ड (BPL)": "Ration Card (BPL)",
  "BPL/राशन कार्ड": "BPL/Ration Card",
  "बैंक पासबुक": "Bank Passbook",
  "बैंक खाता": "Bank Account",
  "पैन कार्ड": "PAN Card",
  "फोटो": "Photo",
  "पासपोर्ट साइज़ फोटो": "Passport Size Photo",
  "पासपोर्ट फोटो": "Passport Photo",
  "मोबाइल नंबर": "Mobile Number",
  "मोबाइल नंबर (आधार लिंक्ड)": "Mobile Number (Aadhaar Linked)",
  "निवास प्रमाण पत्र": "Domicile Certificate",
  "जाति प्रमाण पत्र": "Caste Certificate",
  "आय प्रमाण पत्र": "Income Certificate",
  "जमीन के कागज़ (खतौनी)": "Land Documents (Khatauni)",
  "जमीन की रसीद": "Land Receipt",
  "जमीन के कागज़ (खतौनी/पट्टा)": "Land Documents (Khatauni/Patta)",
  "जमीन का विवरण": "Land Details",
  "परिवार के सभी सदस्यों का विवरण": "Details of all family members",
  "जॉब कार्ड (मनरेगा)": "Job Card (MGNREGA)",
  "व्यवसाय का प्रमाण": "Business Proof",
  "बैंक स्टेटमेंट (6 महीने)": "Bank Statement (6 months)",
  "पिछली कक्षा की मार्कशीट": "Previous Class Marksheet",
  "स्कूल/कॉलेज का प्रमाण पत्र": "School/College Certificate",
  "बालिका का जन्म प्रमाण पत्र": "Girl Child Birth Certificate",
  "माता/पिता का आधार कार्ड": "Parents Aadhaar Card",
  "माता/पिता का पैन कार्ड": "Parents PAN Card",
  "पेशे का स्व-घोषणा पत्र": "Self-declaration of profession",
  "MCP कार्ड (मातृ एवं शिशु सुरक्षा)": "MCP Card (Mother & Child Protection)",
  "MCP कार्ड": "MCP Card",
  "दिव्यांगता प्रमाण पत्र (80%+)": "Disability Certificate (80%+)",
  "आयु प्रमाण पत्र (जन्म प्रमाण/स्कूल सर्टिफिकेट)": "Age Proof",
  "वेंडिंग सर्टिफिकेट / ULB पत्र": "Vending Certificate / ULB Letter",
  "आवेदन पत्र": "Application Form",
  "EWS प्रमाण पत्र": "EWS Certificate",
  "12वीं की मार्कशीट": "12th Marksheet",
  "कॉलेज प्रवेश पत्र": "College Admission Letter",
  "सहमति पत्र (Auto-debit)": "Consent Form (Auto-debit)",
  "पहचान पत्र": "Identity Card",
  "प्रोजेक्ट रिपोर्ट": "Project Report",
  "स्कूल प्रवेश प्रमाण पत्र": "School Admission Certificate",
  "आंगनवाड़ी पंजीकरण": "Anganwadi Registration",
  "शैक्षिक प्रमाण पत्र": "Educational Certificate",
  "बुवाई का प्रमाण": "Proof of Sowing",
  "माता-पिता का आधार कार्ड": "Parents Aadhaar Card"
};

code = code.replace(/documents:\s*\[(.*?)\]/g, (match, docList) => {
  const evalDocs = eval(`[${docList}]`);
  const enDocs = evalDocs.map(d => docDict[d] || d);
  const hiDocsStr = evalDocs.map(d => `"${d}"`).join(', ');
  const enDocsStr = enDocs.map(d => `"${d}"`).join(', ');
  return `documents: [${hiDocsStr}],\n    documents_en: [${enDocsStr}]`;
});

fs.writeFileSync('src/data/schemes.js', code);
console.log('Schemes.js translated successfully.');
