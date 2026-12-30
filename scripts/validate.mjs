import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Validate wishes.json
const wishesPath = path.join(ROOT, 'data', 'wishes.json');
check(fs.existsSync(wishesPath), 'Missing data/wishes.json');
if (fs.existsSync(wishesPath)) {
  const wishes = JSON.parse(fs.readFileSync(wishesPath, 'utf8'));
  check(Array.isArray(wishes), 'data/wishes.json must be an array');
  const seenIds = new Set();
  for (const [i, w] of wishes.entries()) {
    check(typeof w.id === 'string' && w.id.length > 0, `Wish[${i}] missing string id`);
    check(!seenIds.has(w.id), `Duplicate wish id: ${w.id}`);
    seenIds.add(w.id);
    check(typeof w.name === 'string' && w.name.trim().length > 0 && w.name.length <= 40, `Wish[${i}] invalid name`);
    check(typeof w.message === 'string' && w.message.trim().length >= 3 && w.message.length <= 280, `Wish[${i}] invalid message`);
    check(!/<script|javascript:|onerror=/i.test(w.name + ' ' + w.message + ' ' + (w.tag || '')), `Wish[${i}] contains unsafe pattern`);
  }
}

// 2. Validate celebration-state.json
const statePath = path.join(ROOT, 'data', 'celebration-state.json');
check(fs.existsSync(statePath), 'Missing data/celebration-state.json');
if (fs.existsSync(statePath)) {
  const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
  check(state.mode === 'countdown' || state.mode === 'birthday_live', 'Invalid state.mode');
  check(!Number.isNaN(new Date(state.birthdayIso).getTime()), 'Invalid state.birthdayIso');
}

// 3. Validate SVG assets
for (const svgFile of ['assets/live-status-card.svg', 'assets/birthday-poster.svg', 'assets/zoology-emblem.svg']) {
  const p = path.join(ROOT, svgFile);
  check(fs.existsSync(p), `Missing ${svgFile}`);
  if (fs.existsSync(p)) {
    const content = fs.readFileSync(p, 'utf8');
    check(content.startsWith('<svg') && content.trim().endsWith('</svg>'), `${svgFile} is not valid root SVG`);
    check(!/<script/i.test(content), `${svgFile} must not contain <script>`);
  }
}

// 4. Validate web app exists
const siteIndex = path.join(ROOT, 'site', 'index.html');
check(fs.existsSync(siteIndex), 'Missing site/index.html');

if (errors.length) {
  console.error('Validation failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('All repository checks passed!');
