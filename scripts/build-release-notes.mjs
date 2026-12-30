import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const WISHES_PATH = path.join(ROOT, 'data', 'wishes.json');
const outPath = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'release-notes.md');

const wishes = JSON.parse(fs.readFileSync(WISHES_PATH, 'utf8'));
const realWishes = wishes.filter(w => !w.sample);
const listToShow = realWishes.length ? realWishes : wishes;

const lines = [
  "# 🎂 Janamdin Mubarak Ho, Samapti Sinha Mahapatra Ma'am! (31 Dec 2026)",
  '',
  '**Zoology Educator • Physics Wallah (PW)**  ',
  '*"Strong basics + clear understanding = asli confidence!"*',
  '',
  'Theek **raat 12:00 baje IST (18:30 UTC Dec 30)** GitHub Actions bot dwara auto-publish kiya gaya 🎉',
  '',
  `Wall pe total wishes: **${wishes.length}** (${realWishes.length} asli, ${wishes.length - realWishes.length} sample)`,
  '',
  '## 💌 Dil Se Wishes Snapshot',
  '',
  ...listToShow.map(w => `> ${w.emoji} "${w.message}"  \n> — **${w.name}**${w.tag ? ` (${w.tag})` : ''}\n`),
  '---',
  '',
  'Apni wish add karni hai? Bas **Birthday Wish** issue submit karo — humara bot apne aap wall pe laga dega!'
];

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n') + '\n', 'utf8');
console.log(`Hinglish release notes written to ${outPath}`);
