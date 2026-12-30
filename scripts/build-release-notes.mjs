import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const WISHES_PATH = path.join(ROOT, 'data', 'wishes.json');
const outPath = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'release-notes.md');

const wishes = JSON.parse(fs.readFileSync(WISHES_PATH, 'utf8'));
const realWishes = wishes.filter(w => !w.sample);
const listToShow = realWishes.length ? realWishes : wishes;

const lines = [
  '# 🎂 Happy Birthday, Samapti Sinha Mahapatra Ma\'am! (Dec 31, 2026)',
  '',
  '**Zoology Educator • Physics Wallah (PW)**  ',
  '*"Strong basics + clear understanding = real confidence in studies."*',
  '',
  'Published automatically at **00:00 IST (18:30 UTC Dec 30)** by GitHub Actions 🎉',
  '',
  `Total wishes collected on the wall: **${wishes.length}** (${realWishes.length} signed, ${wishes.length - realWishes.length} sample)`,
  '',
  '## 💌 Birthday Wishes Snapshot',
  '',
  ...listToShow.map(w => `> ${w.emoji} "${w.message}"  \n> — **${w.name}**${w.tag ? ` (${w.tag})` : ''}\n`),
  '---',
  '',
  'Want to add your own wish? Open a **Sign the Birthday Wall** issue in this repository and the bot publishes it automatically!'
];

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
console.log(`Release notes written to ${outPath}`);
