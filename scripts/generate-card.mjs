import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const WISHES_PATH = path.join(ROOT, 'data', 'wishes.json');
const STATE_PATH = path.join(ROOT, 'data', 'celebration-state.json');
const ASSETS_DIR = path.join(ROOT, 'assets');
const LIVE_SVG_PATH = path.join(ASSETS_DIR, 'live-status-card.svg');
const POSTER_SVG_PATH = path.join(ASSETS_DIR, 'birthday-poster.svg');
const README_PATH = path.join(ROOT, 'README.md');

const HONOREE = 'Samapti Sinha Mahapatra';
const SUBJECT_BADGE = 'ZOOLOGY • PHYSICS WALLAH (PW)';
const TAGLINE = 'Strong basics + clear understanding = real confidence in studies.';
const BIRTHDAY_ISO = '2026-12-31T00:00:00+05:30';
const BIRTHDAY_MS = new Date(BIRTHDAY_ISO).getTime();

function findDroppedPhoto() {
  const candidates = ['maam-photo.jpg', 'maam-photo.jpeg', 'maam-photo.png', 'maam-photo.webp'];
  for (const name of candidates) {
    if (fs.existsSync(path.join(ASSETS_DIR, name))) {
      return `assets/${name}`;
    }
  }
  return null;
}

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
  const latestWish = wishes[0] || { emoji: '🎂', name: 'Students', message: `Happy Birthday, ${HONOREE} Ma'am!` };
  const statusPill = isLive ? '● LIVE CELEBRATION' : '● COUNTDOWN ACTIVE';
  const pillColor = isLive ? '#34d399' : '#fbbf24';
  const mainStat = isLive ? "IT'S BIRTHDAY TIME!" : countdown.label;
  const subStat = isLive ? 'Happy Birthday & Happy New Year 2027' : countdown.detail;
  const accentA = isLive ? '#fb7185' : '#38bdf8';
  const accentB = isLive ? '#fde047' : '#a78bfa';
  const accentC = '#2dd4bf';
  const quoteLines = wrapText(`${latestWish.emoji} "${latestWish.message}"`, 44, 2);
  const updatedText = formatIstTimestamp(now);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="330" viewBox="0 0 900 330" role="img" aria-label="Samapti Sinha Mahapatra Birthday Tribute Live Card">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090e1f"/>
      <stop offset="55%" stop-color="#141a38"/>
      <stop offset="100%" stop-color="#1d1035"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentA}"/>
      <stop offset="52%" stop-color="${accentB}"/>
      <stop offset="100%" stop-color="${accentC}"/>
    </linearGradient>
    <radialGradient id="glow1" cx="12%" cy="18%" r="45%">
      <stop offset="0%" stop-color="${accentA}" stop-opacity="0.26"/>
      <stop offset="100%" stop-color="${accentA}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="88%" cy="70%" r="45%">
      <stop offset="0%" stop-color="${accentB}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${accentB}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <style>
    .title { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-weight: 800; }
    .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
    .star { animation: twinkle 3.2s ease-in-out infinite; }
    .star-b { animation: twinkle 4.1s ease-in-out 1.1s infinite; }
    .ecg { stroke-dasharray: 320; stroke-dashoffset: 320; animation: drawPulse 3.5s linear infinite; }
    @keyframes twinkle { 0%, 100% { opacity: 0.28; } 50% { opacity: 0.96; } }
    @keyframes drawPulse {
      0% { stroke-dashoffset: 320; opacity: 0.25; }
      45% { stroke-dashoffset: 0; opacity: 1; }
      85% { stroke-dashoffset: 0; opacity: 0.9; }
      100% { stroke-dashoffset: -320; opacity: 0.2; }
    }
  </style>

  <rect width="900" height="330" rx="22" fill="url(#bg)"/>
  <rect width="900" height="330" rx="22" fill="url(#glow1)"/>
  <rect width="900" height="330" rx="22" fill="url(#glow2)"/>
  <rect x="1" y="1" width="898" height="328" rx="21" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>

  <!-- Decorative DNA Double Helix (Zoology motif) -->
  <g opacity="0.26" stroke-linecap="round">
    <path d="M778 26 C818 52, 818 82, 778 108 C738 134, 738 164, 778 190 C818 216, 818 246, 778 272" fill="none" stroke="${accentC}" stroke-width="2.6"/>
    <path d="M842 26 C802 52, 802 82, 842 108 C882 134, 882 164, 842 190 C802 216, 802 246, 842 272" fill="none" stroke="${accentA}" stroke-width="2.6"/>
    <line x1="786" y1="42" x2="834" y2="42" stroke="#fde047" stroke-width="1.8"/>
    <line x1="794" y1="68" x2="826" y2="68" stroke="#a78bfa" stroke-width="1.8"/>
    <line x1="784" y1="124" x2="836" y2="124" stroke="#fde047" stroke-width="1.8"/>
    <line x1="766" y1="150" x2="854" y2="150" stroke="#a78bfa" stroke-width="1.8"/>
    <line x1="786" y1="206" x2="834" y2="206" stroke="#fde047" stroke-width="1.8"/>
    <line x1="794" y1="232" x2="826" y2="232" stroke="#a78bfa" stroke-width="1.8"/>
  </g>

  <circle class="star" cx="690" cy="48" r="2.2" fill="#fde68a"/>
  <circle class="star-b" cx="732" cy="80" r="1.8" fill="#f9a8d4"/>
  <circle class="star" cx="655" cy="96" r="1.7" fill="#6ee7b7"/>

  <!-- Status Pill & Subject Badge -->
  <rect x="34" y="28" width="194" height="28" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)"/>
  <text x="50" y="47" font-size="11.5" font-weight="700" fill="${pillColor}" class="mono">${escapeXml(statusPill)}</text>

  <rect x="240" y="28" width="246" height="28" rx="14" fill="rgba(45,212,191,0.12)" stroke="rgba(45,212,191,0.34)"/>
  <text x="256" y="47" font-size="11" font-weight="700" fill="#5eead4" class="mono">${escapeXml(SUBJECT_BADGE)}</text>

  <!-- Main Heading -->
  <text x="34" y="100" font-size="33" fill="url(#titleGrad)" class="title">Happy Birthday, Samapti Sinha Mahapatra! 🎂</text>
  <text x="34" y="128" font-size="14" fill="#cbd5e1" class="sans">"${escapeXml(TAGLINE)}"</text>

  <!-- Animated ECG Pulse -->
  <path class="ecg" d="M34 156 H200 L216 138 L232 174 L248 144 L264 156 H430 L444 142 L458 168 L472 156 H640" fill="none" stroke="${accentC}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Stat Cards -->
  <rect x="34" y="186" width="300" height="80" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
  <text x="52" y="210" font-size="10.5" fill="#94a3b8" class="mono">${escapeXml(subStat.toUpperCase())}</text>
  <text x="52" y="244" font-size="24" font-weight="800" fill="#f8fafc" class="title">${escapeXml(mainStat)}</text>

  <rect x="350" y="186" width="128" height="80" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
  <text x="368" y="210" font-size="10.5" fill="#94a3b8" class="mono">WISHES</text>
  <text x="368" y="244" font-size="26" font-weight="800" fill="${accentA}" class="title">${wishCount}</text>

  <rect x="494" y="186" width="270" height="80" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.12)"/>
  <text x="512" y="209" font-size="10.5" fill="#94a3b8" class="mono">LATEST • ${escapeXml(latestWish.name.toUpperCase().slice(0, 18))}</text>
  <text x="512" y="230" font-size="12" fill="#e2e8f0" class="sans">${escapeXml(quoteLines[0] || '')}</text>
  <text x="512" y="248" font-size="12" fill="#e2e8f0" class="sans">${escapeXml(quoteLines[1] || '')}</text>

  <!-- Footer -->
  <text x="34" y="302" font-size="11.5" fill="#94a3b8" class="mono">Dec 31, 2026 • Auto-synced via GitHub Actions • Open an Issue to sign the wall</text>
  <text x="866" y="302" text-anchor="end" font-size="11.5" fill="#64748b" class="mono">${escapeXml(updatedText)}</text>
</svg>
`;
}

function buildPosterSvg({ wishes }) {
  const featured = wishes.slice(0, 3);
  const cardsSvg = featured.map((w, idx) => {
    const y = 290 + idx * 116;
    const lines = wrapText(w.message, 62, 2);
    return `
  <rect x="56" y="${y}" width="688" height="96" rx="16" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)"/>
  <text x="82" y="${y + 34}" font-size="16" font-weight="700" fill="#f8fafc" class="sans">${escapeXml(w.emoji)}  ${escapeXml(w.name)}${w.tag ? `  •  ${escapeXml(w.tag)}` : ''}</text>
  <text x="82" y="${y + 60}" font-size="13.5" fill="#cbd5e1" class="sans">${escapeXml(lines[0] || '')}</text>
  <text x="82" y="${y + 80}" font-size="13.5" fill="#cbd5e1" class="sans">${escapeXml(lines[1] || '')}</text>`;
  }).join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="700" viewBox="0 0 800 700" role="img" aria-label="Birthday Poster for Samapti Sinha Mahapatra">
  <defs>
    <linearGradient id="pbg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1021"/>
      <stop offset="52%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#31103f"/>
    </linearGradient>
    <linearGradient id="pgold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fda4af"/>
      <stop offset="50%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#5eead4"/>
    </linearGradient>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
  </style>
  <rect width="800" height="700" rx="28" fill="url(#pbg)"/>
  <rect x="20" y="20" width="760" height="660" rx="22" fill="none" stroke="rgba(253,224,71,0.34)" stroke-width="2" stroke-dasharray="8 6"/>
  <text x="400" y="84" text-anchor="middle" font-size="13" letter-spacing="3.5" fill="#fde047" class="mono">DECEMBER 31, 2026 • ${escapeXml(SUBJECT_BADGE)}</text>
  <text x="400" y="144" text-anchor="middle" font-size="42" font-weight="800" fill="url(#pgold)" class="sans">Happy Birthday</text>
  <text x="400" y="192" text-anchor="middle" font-size="31" font-weight="700" fill="#f8fafc" class="sans">${escapeXml(HONOREE)} Ma'am! 🎂</text>
  <text x="400" y="224" text-anchor="middle" font-size="13.5" fill="#cbd5e1" class="sans">"${escapeXml(TAGLINE)}"</text>
  <path d="M210 252 H350 L365 236 L380 268 L396 244 L410 252 H590" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
${cardsSvg}
  <text x="400" y="654" text-anchor="middle" font-size="13" fill="#cbd5e1" class="mono">${wishes.length} heartfelt ${wishes.length === 1 ? 'wish' : 'wishes'} collected • Wishing you a brilliant 2027!</text>
</svg>
`;
}

function updateReadme({ state, countdown, wishes }) {
  if (!fs.existsSync(README_PATH)) return;
  let readme = fs.readFileSync(README_PATH, 'utf8');

  const statusLine = state.mode === 'birthday_live'
    ? `> **🎉 IT'S BIRTHDAY TIME!** Honoring **${HONOREE}** (${SUBJECT_BADGE}) · Wishes: **${wishes.length}**${state.releaseTag ? ` · Release: \`${state.releaseTag}\`` : ''}`
    : `> **⏳ Countdown to Midnight IST (Dec 31):** \`${countdown.label}\` remaining · **${HONOREE}** (${SUBJECT_BADGE}) · Wishes: **${wishes.length}**`;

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

  const photoFile = findDroppedPhoto();

  const nextState = {
    honoree: HONOREE,
    shortName: "Samapti Ma'am",
    subject: 'Zoology',
    platform: 'Physics Wallah (PW)',
    tagline: TAGLINE,
    birthdayIso: BIRTHDAY_ISO,
    birthdayLabel: 'December 31, 2026 (IST)',
    mode,
    wishCount: wishes.length,
    hasPhoto: Boolean(photoFile),
    photoFile,
    releaseTag: process.env.RELEASE_TAG || prevState.releaseTag || null,
    lastUpdatedIso: now.toISOString()
  };

  fs.mkdirSync(ASSETS_DIR, { recursive: true });
  fs.writeFileSync(STATE_PATH, JSON.stringify(nextState, null, 2) + '\n', 'utf8');
  fs.writeFileSync(LIVE_SVG_PATH, buildLiveSvg({ state: nextState, countdown, wishes, now }), 'utf8');
  fs.writeFileSync(POSTER_SVG_PATH, buildPosterSvg({ wishes }), 'utf8');
  updateReadme({ state: nextState, countdown, wishes });

  console.log(`Generated live card (mode=${mode}, wishes=${wishes.length}, countdown=${countdown.label}, photo=${photoFile || 'emblem'})`);
}

main();
