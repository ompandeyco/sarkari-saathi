import fs from 'fs';

let code = fs.readFileSync('src/data/schemes.js', 'utf8');

const deadlines = ['always_open', 'monthly_renewal', '2025-03-31'];

let idx = 0;
code = code.replace(/tags: \[(.*?)\]/g, (match, tags) => {
  const d = deadlines[idx % 3];
  idx++;
  return `tags: [${tags}],\n    deadline: '${d}'`;
});

// Calculate current date plus days
const d1 = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
const d2 = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

code = code.replace(/id: "pm_kisan",[\s\S]*?deadline: '.*?'/, (match) => match.replace(/deadline: '.*?'/, `deadline: '${d1}'`));
code = code.replace(/id: "pm_mudra",[\s\S]*?deadline: '.*?'/, (match) => match.replace(/deadline: '.*?'/, `deadline: '${d2}'`));

fs.writeFileSync('src/data/schemes.js', code);
console.log('Schemes updated with deadlines.');
