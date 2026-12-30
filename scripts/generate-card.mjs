import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const WISHES_PATH = path.join(ROOT, 'data', 'wishes.json');
const STATE_PATH = path.join(ROOT, 'data', 'celebration-state.json');
const ASSETS_DIR = path.join(ROOT, 'assets');
const LIVE_SVG_PATH = path.join(ASSETS_DIR, 'live-status-card.svg');
const POSTER_SVG_PATH = path.join(ASSETS_DIR, 'birthday-poster.svg');
const README_PATH = path.join(ROOT, 'README.md');

const BIRTHDAY_ISO = '2026-12-31T00:00:00+05:30';
const BIRTHDAY_MS = new Date(BIRTHDAY_ISO).getTime();

function escapeXml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeMdCell(str) {
  return String(str ?? '')
    .replaceAll('|', '\\|')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function wrapText(text, maxChars = 54, maxLines = 2) {
  const words = String(text ?? '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (lines.length < maxLines && current) lines.push(current);
  const joined = lines.join(' ');
  const full = words.join(' ');
  if (full.length > joined.length && lines.length > 0) {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/[.,;:\s]*$/, '') + '…';
  }
  return lines;
}

function formatCountdown(nowMs) {
  const diff = BIRTHDAY_MS - nowMs;
  if (diff <= 0) {
    return { live: true, label: 'BIRTHDAY LIVE 🎉', detail: 'Celebrating Dec 31, 2026 (IST)' };
  }
  const totalMins = Math.ceil(diff / 60000);
  const days = Math.floor(totalMins / (60 * 24));
  const hours = Math.floor((totalMins % (60 * 24)) / 60);
  const mins = totalMins % 60;
  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  parts.push(`${hours}h`, `${mins}m`);
  return { live: false, label: parts.join(' '), detail: 'Countdown to Midnight IST (Dec 31)' };
}

function formatIstTimestamp(date) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date) + ' IST';
  } catch {
    return date.toISOString();
  }
}

function buildLiveSvg({ state, countdown, wishes, now }) {
  const isLive = state.mode === 'birthday_live';
  const wishCount = wishes.length;
  const latestWish = wishes[0] || { emoji: '🎂', name: 'Class', message: 'Happy Birthday, Sampti Ma\'am!' };
  const statusPill = isLive ? '● LIVE CELEBRATION' : '● COUNTDOWN ACTIVE';
  const pillColor = isLive ? '#10b981' : '#f59e0b';
  const mainStat = isLive ? "IT'S BIRTHDAY TIME!" : countdown.label;
  const subStat = isLive ? 'Happy Birthday & Happy New Year 2027' : countdown.detail;
  const accentGradA = isLive ? '#fb7185' : '#38bdf8';
  const accentGradB = isLive ? '#fbbf24' : '#a78bfa';
  const accentGradC = isLive ? '#34d399' : '#2dd4bf';
  const quoteLines = wrapText(`${latestWish.emoji} "${latestWish.message}"`, 62, 2);
  const updatedText = formatIstTimestamp(now);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="310" viewBox="0 0 880 310" role="img" aria-label="Sampti Ma'am Birthday Tribute Live Card">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1021"/>
      <stop offset="50%" stop-color="#131936"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentGradA}"/>
      <stop offset="50%" stop-color="${accentGradB}"/>
      <stop offset="100%" stop-color="${accentGradC}"/>
    </linearGradient>
    <radialGradient id="glow1" cx="15%" cy="18%" r="48%">
      <stop offset="0%" stop-color="${accentGradA}" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="${accentGradA}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="88%" cy="82%" r="50%">
      <stop offset="0%" stop-color="${accentGradB}" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="${accentGradB}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <style>
    .title { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-weight: 800; }
    .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
    .star { animation: twinkle 3.2s ease-in-out infinite; }
    .star-b { animation: twinkle 4.1s ease-in-out 1.1s infinite; }
    .star-c { animation: twinkle 2.8s ease-in-out 0.6s infinite; }
    .ecg {
      stroke-dasharray: 280;
      stroke-dashoffset: 280;
      animation: drawPulse 3.4s linear infinite;
    }
    @keyframes twinkle {
      0%, 100% { opacity: 0.25; transform: scale(0.9); }
      50% { opacity: 0.95; transform: scale(1.15); }
    }
    @keyframes drawPulse {
      0% { stroke-dashoffset: 280; opacity: 0.25; }
      45% { stroke-dashoffset: 0; opacity: 1; }
      85% { stroke-dashoffset: 0; opacity: 0.9; }
      100% { stroke-dashoffset: -280; opacity: 0.2; }
    }
  </style>

  <!-- Background -->
  <rect width="880" height="310" rx="20" fill="url(#bg)"/>
  <rect width="880" height="310" rx="20" fill="url(#glow1)"/>
  <rect width="880" height="310" rx="20" fill="url(#glow2)"/>
  <rect x="1" y="1" width="878" height="308" rx="19" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>

  <!-- Twinkling Stars -->
  <circle class="star" cx="760" cy="48" r="2.2" fill="#fde68a"/>
  <circle class="star-b" cx="812" cy="76" r="1.8" fill="#f9a8d4"/>
  <circle class="star-c" cx="718" cy="84" r="1.6" fill="#93c5fd"/>
  <circle class="star" cx="655" cy="42" r="2" fill="#6ee7b7"/>
  <circle class="star-b" cx="834" cy="142" r="2.1" fill="#fde68a"/>
  <circle class="star-c" cx="690" cy="252" r="1.8" fill="#c4b5fd"/>

  <!-- Top Pill -->
  <rect x="34" y="28" width="194" height="28" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)"/>
  <text x="50" y="47" font-size="11.5" font-weight="700" fill="${pillColor}" class="mono">${escapeXml(statusPill)}</text>

  <!-- Top Right Date Tag -->
  <text x="846" y="47" text-anchor="end" font-size="12" fill="#94a3b8" class="mono">DEC 31, 2026 • IST</text>

  <!-- Main Title -->
  <text x="34" y="102" font-size="38" fill="url(#titleGrad)" class="title">Happy Birthday, Sampti Ma'am! 🎂</text>
  <text x="34" y="130" font-size="15" fill="#cbd5e1" class="sans">Automated Tribute Site • Live Signature Wall • Midnight IST Release Bot</text>

  <!-- Animated Bio / ECG Pulse Line -->
  <path class="ecg" d="M34 156 H190 L205 138 L220 172 L236 146 L250 156 H410 L422 144 L434 166 L446 156 H580" fill="none" stroke="${accentGradC}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Stat Card 1: Countdown / Live Status -->
  <rect x="34" y="182" width="320" height="72" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
  <text x="52" y="205" font-size="11" fill="#94a3b8" class="mono">${escapeXml(subStat.toUpperCase())}</text>
  <text x="52" y="236" font-size="24" font-weight="800" fill="#f8fafc" class="title">${escapeXml(mainStat)}</text>

  <!-- Stat Card 2: Wishes Signed -->
  <rect x="370" y="182" width="170" height="72" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
  <text x="388" y="205" font-size="11" fill="#94a3b8" class="mono">WISHES SIGNED</text>
  <text x="388" y="236" font-size="24" font-weight="800" fill="${accentGradA}" class="title">${wishCount}</text>

  <!-- Stat Card 3: Latest Wish Preview -->
  <rect x="556" y="182" width="290" height="72" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
  <text x="574" y="204" font-size="11" fill="#94a3b8" class="mono">LATEST FROM ${escapeXml(latestWish.name.toUpperCase().slice(0, 22))}</text>
  <text x="574" y="224" font-size="12" fill="#e2e8f0" class="sans">${escapeXml(quoteLines[0] || '')}</text>
  <text x="574" y="241" font-size="12" fill="#e2e8f0" class="sans">${escapeXml(quoteLines[1] || '')}</text>

  <!-- Footer -->
  <text x="34" y="286" font-size="11.5" fill="#94a3b8" class="mono">Auto-synced via GitHub Actions • Open an Issue to sign the wall</text>
  <text x="846" y="286" text-anchor="end" font-size="11.5" fill="#64748b" class="mono">Updated: ${escapeXml(updatedText)}</text>
</svg>
`;
}

function buildPosterSvg({ wishes }) {
  const featured = wishes.slice(0, 3);
  const cardsSvg = featured.map((w, idx) => {
    const y = 262 + idx * 116;
    const lines = wrapText(w.message, 62, 2);
    return `
  <rect x="56" y="${y}" width="688" height="96" rx="16" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)"/>
  <text x="82" y="${y + 34}" font-size="16" font-weight="700" fill="#f8fafc" class="sans">${escapeXml(w.emoji)}  ${escapeXml(w.name)}${w.tag ? `  •  ${escapeXml(w.tag)}` : ''}</text>
  <text x="82" y="${y + 60}" font-size="13.5" fill="#cbd5e1" class="sans">${escapeXml(lines[0] || '')}</text>
  <text x="82" y="${y + 80}" font-size="13.5" fill="#cbd5e1" class="sans">${escapeXml(lines[1] || '')}</text>`;
  }).join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="660" viewBox="0 0 800 660" role="img" aria-label="Printable Birthday Poster for Sampti Ma'am">
  <defs>
    <linearGradient id="pbg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#31103f"/>
    </linearGradient>
    <linearGradient id="pgold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fda4af"/>
      <stop offset="50%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#6ee7b7"/>
    </linearGradient>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
  </style>
  <rect width="800" height="660" rx="28" fill="url(#pbg)"/>
  <rect x="20" y="20" width="760" height="620" rx="22" fill="none" stroke="rgba(253,224,71,0.35)" stroke-width="2" stroke-dasharray="8 6"/>
  <text x="400" y="88" text-anchor="middle" font-size="14" letter-spacing="4" fill="#fde047" class="mono">DECEMBER 31, 2026 • SPECIAL EDITION</text>
  <text x="400" y="150" text-anchor="middle" font-size="44" font-weight="800" fill="url(#pgold)" class="sans">Happy Birthday</text>
  <text x="400" y="198" text-anchor="middle" font-size="34" font-weight="700" fill="#f8fafc" class="sans">Sampti Ma'am! 🎂</text>
  <path d="M210 226 H350 L365 210 L380 242 L396 218 L410 226 H590" fill="none" stroke="#6ee7b7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
${cardsSvg}
  <text x="400" y="618" text-anchor="middle" font-size="13" fill="#cbd5e1" class="mono">${wishes.length} heartfelt ${wishes.length === 1 ? 'wish' : 'wishes'} collected • Wishing you a brilliant 2027!</text>
</svg>
`;
}

function updateReadme({ state, countdown, wishes }) {
  if (!fs.existsSync(README_PATH)) return;
  let readme = fs.readFileSync(README_PATH, 'utf8');

  const statusLine = state.mode === 'birthday_live'
    ? `> **🎉 IT'S BIRTHDAY TIME!** Mode: \`birthday_live\` · Wishes signed: **${wishes.length}**${state.releaseTag ? ` · Release: \`${state.releaseTag}\`` : ''}`
    : `> **⏳ Countdown to Midnight IST (Dec 31):** \`${countdown.label}\` remaining · Wishes signed: **${wishes.length}**`;

  const statusRegex = /<!-- STATUS_BADGE_START -->[\s\S]*?<!-- STATUS_BADGE_END -->/;
  if (statusRegex.test(readme)) {
    readme = readme.replace(
      statusRegex,
      `<!-- STATUS_BADGE_START -->\n${statusLine}\n<!-- STATUS_BADGE_END -->`
    );
  }

  const rows = wishes.map(w => {
    const label = w.sample ? ' *(sample)*' : '';
    const issueLink = w.issueNumber ? ` (#${w.issueNumber})` : '';
    return `| ${escapeMdCell(w.emoji)} | **${escapeMdCell(w.name)}**${label} | ${escapeMdCell(w.tag || '—')} | ${escapeMdCell(w.message)}${issueLink} |`;
  });

  const tableBlock = [
    '| Sticker | Name | Batch / Role | Message |',
    '| :---: | :--- | :--- | :--- |',
    ...(rows.length ? rows : ['| 🎉 | *No wishes yet* | — | Open a GitHub Issue to be the first! |'])
  ].join('\n');

  const wishesRegex = /<!-- WISHES_START -->[\s\S]*?<!-- WISHES_END -->/;
  if (wishesRegex.test(readme)) {
    readme = readme.replace(
      wishesRegex,
      `<!-- WISHES_START -->\n${tableBlock}\n<!-- WISHES_END -->`
    );
  }

  fs.writeFileSync(README_PATH, readme, 'utf8');
}

function main() {
  const now = new Date();
  const wishes = JSON.parse(fs.readFileSync(WISHES_PATH, 'utf8'));
  const prevState = fs.existsSync(STATE_PATH)
    ? JSON.parse(fs.readFileSync(STATE_PATH, 'utf8'))
    : {};

  const countdown = formatCountdown(now.getTime());
  const forceCelebrate = process.env.FORCE_CELEBRATE === 'true';
  const mode = (forceCelebrate || countdown.live || prevState.mode === 'birthday_live')
    ? 'birthday_live'
    : 'countdown';

  const nextState = {
    honoree: "Sampti Ma'am",
    birthdayIso: BIRTHDAY_ISO,
    birthdayLabel: 'December 31, 2026 (IST)',
    mode,
    wishCount: wishes.length,
    releaseTag: process.env.RELEASE_TAG || prevState.releaseTag || null,
    lastUpdatedIso: now.toISOString()
  };

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.writeFileSync(STATE_PATH, JSON.stringify(nextState, null, 2) + '\n', 'utf8');
  fs.writeFileSync(LIVE_SVG_PATH, buildLiveSvg({ state: nextState, countdown, wishes, now }), 'utf8');
  fs.writeFileSync(POSTER_SVG_PATH, buildPosterSvg({ wishes }), 'utf8');
  updateReadme({ state: nextState, countdown, wishes });

  console.log(`Generated live card (mode=${mode}, wishes=${wishes.length}, countdown=${countdown.label})`);
}

main();
