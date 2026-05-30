import fs from 'fs';

let code = fs.readFileSync('src/components/ResultsScreen.jsx', 'utf8');

// The issue was I wrote \`\${delay}ms\` instead of `${delay}ms`.
// Let's fix these manually since there are only a few.
code = code.replace(/\\\`\\\$\\{delay\\}ms\\\`/g, '`${delay}ms`');
code = code.replace(/\\\`\\\$\\{readiness\\.score\\}%\\\`/g, '`${readiness.score}%`');
code = code.replace(/\\\`1px solid \\\$\\{BORDER\\}\\\`/g, '`1px solid ${BORDER}`');
code = code.replace(/\\\`1px solid \\\$\\{pc\\.badge\\}\\\`/g, '`1px solid ${pc.badge}`');
code = code.replace(/\\\`1px solid \\\$\\{SUCCESS\\}\\\`/g, '`1px solid ${SUCCESS}`');
code = code.replace(/\\\`🟠 जल्दी करें - \\\$\\{daysLeft\\} दिन बाकी\\\`/g, '`🟠 जल्दी करें - ${daysLeft} दिन बाकी`');
code = code.replace(/\\\`🟠 Hurry - \\\$\\{daysLeft\\} days left\\\`/g, '`🟠 Hurry - ${daysLeft} days left`');

fs.writeFileSync('src/components/ResultsScreen.jsx', code);
console.log('Fixed escape sequences');
