const fs = require('fs');

let code = fs.readFileSync('src/components/ResultsScreen.jsx', 'utf8');

// 1. Imports
code = code.replace(
  "import { getApplied, saveApplied, fireConfetti, showToast, Toast } from '../utils/tracker';",
  "import { getApplied, saveApplied, fireConfetti, showToast, Toast } from '../utils/tracker';\nimport SchemeComparisonTool from './SchemeComparisonTool';\nimport SuccessStories from './SuccessStories';\nimport QuickStatusCheck from './QuickStatusCheck';"
);

// 2. SchemeCard changes
// Add compare props and logic
code = code.replace(
  "function SchemeCard({ scheme, lang, isExpanded, onToggle, delay, isApplied, onApplyToggle }) {",
  "function SchemeCard({ scheme, lang, isExpanded, onToggle, delay, isApplied, onApplyToggle, isCompared, onCompareToggle }) {"
);

// Add deadline badge
code = code.replace(
  "const priorityText = COPY.priority[scheme.priority] || COPY.priority.medium;",
  `const priorityText = COPY.priority[scheme.priority] || COPY.priority.medium;
  
  let deadlineBadge = null;
  if (scheme.deadline) {
    if (scheme.deadline === 'always_open') deadlineBadge = { text: lang === 'hi' ? '🟢 हमेशा खुली' : '🟢 Always Open', bg: '#D1FAE5', color: '#065F46' };
    else if (scheme.deadline === 'monthly_renewal') deadlineBadge = { text: lang === 'hi' ? '🔵 हर महीने नई' : '🔵 Monthly', bg: '#DBEAFE', color: '#1E40AF' };
    else {
      const daysLeft = Math.ceil((new Date(scheme.deadline) - new Date()) / (1000 * 60 * 60 * 24));
      if (daysLeft <= 3 && daysLeft >= 0) deadlineBadge = { text: lang === 'hi' ? '🔴 आज बंद हो सकती है!' : '🔴 Closing Soon!', bg: '#FEE2E2', color: '#991B1B' };
      else if (daysLeft <= 30 && daysLeft >= 0) deadlineBadge = { text: lang === 'hi' ? \`🟠 जल्दी करें - \${daysLeft} दिन बाकी\` : \`🟠 Hurry - \${daysLeft} days left\`, bg: '#FFEDD5', color: '#9A3412' };
    }
  }`
);

code = code.replace(
  "<span style={S.cardNameEn}>{scheme.name_en}</span>",
  `<span style={S.cardNameEn}>{scheme.name_en}</span>
          {deadlineBadge && (
            <span style={{ background: deadlineBadge.bg, color: deadlineBadge.color, padding: '4px 8px', borderRadius: 4, fontSize: 11, fontWeight: 'bold', display: 'inline-block', marginTop: 4 }}>
              {deadlineBadge.text}
            </span>
          )}`
);

// Add Compare Button on SchemeCard next to Apply button
code = code.replace(
  "{isApplied ? '✓ आवेदन किया / Applied' : (lang === 'hi' ? '✓ आवेदन किया / Applied' : '✓ आवेदन किया / Applied')}\n            </button>\n          </div>",
  `{isApplied ? '✓ आवेदन किया / Applied' : (lang === 'hi' ? '✓ आवेदन किया / Applied' : '✓ आवेदन किया / Applied')}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onCompareToggle(scheme); }}
              style={{
                width: '100%', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', border: '1px solid #FF6B35',
                background: isCompared ? '#FF6B35' : '#FFF',
                color: isCompared ? '#FFF' : '#FF6B35',
                marginTop: 8
              }}
            >
              {isCompared ? (lang === 'hi' ? 'तुलना के लिए चुना गया' : 'Selected for Comparison') : (lang === 'hi' ? 'तुलना करें' : 'Compare')}
            </button>
          </div>`
);

// 3. ResultsScreen state and sorting
code = code.replace(
  "const [activeFilter, setActiveFilter] = useState('All');",
  `const [activeFilter, setActiveFilter] = useState('All');
  const [compareSchemes, setCompareSchemes] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  
  const handleCompareToggle = (scheme) => {
    setCompareSchemes(prev => {
      if (prev.find(s => s.id === scheme.id)) return prev.filter(s => s.id !== scheme.id);
      if (prev.length >= 3) {
        showToast(lang === 'hi' ? 'आप अधिकतम 3 योजनाएं चुन सकते हैं' : 'You can select up to 3 schemes');
        return prev;
      }
      return [...prev, scheme];
    });
  };`
);

// Update sorting of filteredResults to put urgent deadlines first
code = code.replace(
  "const filteredResults = activeFilter === 'All' \n    ? results \n    : results.filter(s => s.tags.includes(activeFilter));",
  `let filteredResults = activeFilter === 'All' 
    ? results 
    : results.filter(s => s.tags.includes(activeFilter));
    
  filteredResults = [...filteredResults].sort((a, b) => {
    const getUrgency = (s) => {
      if (!s.deadline || s.deadline === 'always_open' || s.deadline === 'monthly_renewal') return 999;
      const daysLeft = Math.ceil((new Date(s.deadline) - new Date()) / (1000 * 60 * 60 * 24));
      if (daysLeft <= 3 && daysLeft >= 0) return 1;
      if (daysLeft <= 30 && daysLeft >= 0) return 2;
      return 999;
    };
    return getUrgency(a) - getUrgency(b);
  });`
);

// 4. Update SchemeCard usages to pass compare props
code = code.replace(
  /onApplyToggle=\{handleApplyToggle\} \/>/g,
  "onApplyToggle={handleApplyToggle} isCompared={!!compareSchemes.find(x => x.id === scheme.id)} onCompareToggle={handleCompareToggle} />"
);

// 5. Inject QuickStatusCheck
code = code.replace(
  "</div>\n          </div>\n        )}", // End of actionBox
  `</div>\n          </div>\n        )}
        
        {found > 0 && <QuickStatusCheck lang={lang} />}`
);

// 6. Inject SuccessStories
code = code.replace(
  "{/* EARN OPPORTUNITIES SECTION */}",
  `<SuccessStories lang={lang} />
        {/* EARN OPPORTUNITIES SECTION */}`
);

// 7. Inject Compare floating bar and modal
code = code.replace(
  "<Toast />\n    </div>",
  `<Toast />
      
      {compareSchemes.length >= 2 && (
        <div style={{ position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', background: '#333', color: '#fff', padding: '12px 24px', borderRadius: 50, display: 'flex', alignItems: 'center', gap: 16, zIndex: 9998, boxShadow: '0 4px 20px rgba(0,0,0,0.3)', whiteSpace: 'nowrap' }}>
          <span style={{ fontWeight: 'bold' }}>{compareSchemes.length} {lang === 'hi' ? 'योजनाएं चुनीं' : 'schemes selected'}</span>
          <button 
            onClick={() => setShowCompareModal(true)}
            style={{ background: '#FF6B35', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 20, fontWeight: 'bold', cursor: 'pointer' }}
          >
            {lang === 'hi' ? 'तुलना देखें →' : 'See comparison →'}
          </button>
        </div>
      )}
      
      {showCompareModal && (
        <SchemeComparisonTool 
          lang={lang} 
          selectedSchemes={compareSchemes} 
          onClose={() => setShowCompareModal(false)} 
        />
      )}
    </div>`
);

fs.writeFileSync('src/components/ResultsScreen.jsx', code);
console.log('ResultsScreen modified successfully with Features 4, 5, 6, 7.');
