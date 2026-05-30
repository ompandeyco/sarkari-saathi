const fs = require('fs');

let code = fs.readFileSync('src/components/ResultsScreen.jsx', 'utf8');

// 1. Add imports
code = code.replace(
  "import earnOpportunities from '../data/earnOpportunities.js';",
  "import earnOpportunities from '../data/earnOpportunities.js';\nimport BenefitCounter from './BenefitCounter';\nimport StoryGenerator from './StoryGenerator';\nimport { getApplied, saveApplied, fireConfetti, showToast, Toast } from '../utils/tracker';"
);

// 2. Modify SchemeCard definition to accept applied state
code = code.replace(
  "function SchemeCard({ scheme, lang, isExpanded, onToggle, delay }) {",
  "function SchemeCard({ scheme, lang, isExpanded, onToggle, delay, isApplied, onApplyToggle }) {"
);

// 3. Add green left border to SchemeCard if applied
code = code.replace(
  "style={{ ...S.card, background: pc.bg, animationDelay: `${delay}ms` }}",
  "style={{ ...S.card, background: pc.bg, animationDelay: `${delay}ms`, borderLeft: isApplied ? '4px solid #22C55E' : `1px solid ${BORDER}` }}"
);

// 4. Add Checkbox to bottom of SchemeCard
const cardBottomTarget = `<p style={S.applyText}>{lang === 'hi' ? scheme.apply_hi : scheme.apply_en}</p>
          </div>
        </div>
      </div>`;

const cardBottomReplace = `<p style={S.applyText}>{lang === 'hi' ? scheme.apply_hi : scheme.apply_en}</p>
          </div>
          <div style={{ marginTop: 16, borderTop: '1px solid #EEE', paddingTop: 16 }}>
            <button
              onClick={(e) => { e.stopPropagation(); onApplyToggle(scheme.id); }}
              style={{
                width: '100%', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', border: 'none',
                background: isApplied ? '#22C55E' : '#FFF',
                color: isApplied ? '#FFF' : '#666',
                border: isApplied ? 'none' : '1px solid #CCC',
              }}
            >
              {isApplied ? '✓ आवेदन किया / Applied' : (lang === 'hi' ? '✓ आवेदन किया / Applied' : '✓ आवेदन किया / Applied')}
            </button>
          </div>
        </div>
      </div>`;

code = code.replace(cardBottomTarget, cardBottomReplace);

// 5. Add state and handlers to ResultsScreen
code = code.replace(
  "const [mounted, setMounted] = useState(false);",
  `const [mounted, setMounted] = useState(false);
  const [appliedSchemes, setAppliedSchemes] = useState(getApplied());
  const handleApplyToggle = (id) => {
    setAppliedSchemes(prev => {
      const isNowApplied = !prev.includes(id);
      const newApplied = isNowApplied ? [...prev, id] : prev.filter(x => x !== id);
      saveApplied(newApplied);
      if (isNowApplied) {
        fireConfetti();
        showToast(lang === 'hi' ? 'शाबाश! 🎉 एक कदम आगे बढ़ गए।' : 'Great job! 🎉 One step closer.');
      }
      return newApplied;
    });
  };`
);

// 6. Replace total benefit part with BenefitCounter, add tracker, add StoryGenerator
const benefitTarget = `{found > 0 && totalBenefit > 0 && (
            <p style={S.estimatedBenefit}>
              {lang === 'hi' ? \`अनुमानित फायदा: ₹\${formattedBenefit}+\` : \`Estimated benefit: ₹\${formattedBenefit}+\`}
            </p>
          )}`;

const benefitReplace = `{found > 0 && totalBenefit > 0 && (
            <div style={{ width: '100%', marginTop: 16 }}>
              <BenefitCounter total={totalBenefit} lang={lang} />
              
              <div style={{ background: '#FFF', padding: 16, borderRadius: 12, marginTop: 16, border: '1px solid #EEE' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontWeight: 'bold' }}>
                  <span>📊 {lang === 'hi' ? 'आवेदन प्रगति' : 'Application Progress'}</span>
                  <span>{appliedSchemes.length} / {found} {lang === 'hi' ? 'योजनाएं' : 'Schemes'}</span>
                </div>
                <div style={{ height: 8, background: '#EEE', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ height: '100%', background: '#FF6B35', width: \`\${Math.min(100, (appliedSchemes.length / Math.max(1, found)) * 100)}%\`, transition: 'width 0.3s' }} />
                </div>
              </div>
            </div>
          )}`;

code = code.replace(benefitTarget, benefitReplace);

// 7. Update SchemeCard usages in ResultsScreen to pass isApplied and onApplyToggle
code = code.replace(
  /delay=\{stagger\(i \+ 1\)\} \/>/g,
  "delay={stagger(i + 1)} isApplied={appliedSchemes.includes(scheme.id)} onApplyToggle={handleApplyToggle} />"
);
code = code.replace(
  /delay=\{stagger\(i \+ 3\)\} \/>/g,
  "delay={stagger(i + 3)} isApplied={appliedSchemes.includes(scheme.id)} onApplyToggle={handleApplyToggle} />"
);

// 8. Add Story Generator button after the Scheme List (before Earn Section)
code = code.replace(
  "{/* EARN OPPORTUNITIES SECTION */}",
  "{found > 0 && <StoryGenerator lang={lang} results={results} totalBenefit={totalBenefit} schemes={schemes} />}\n        {/* EARN OPPORTUNITIES SECTION */}"
);

// 9. Add Toast to the bottom of return
code = code.replace(
  "</style>\n    </div>",
  "</style>\n      <Toast />\n    </div>"
);

fs.writeFileSync('src/components/ResultsScreen.jsx', code);
console.log('ResultsScreen modified successfully.');
