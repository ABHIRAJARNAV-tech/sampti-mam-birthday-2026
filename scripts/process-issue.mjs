import fs from 'node:fs';
import path from 'node:path';

const WISHES_PATH = path.join(process.cwd(), 'data', 'wishes.json');
const ALLOWED_EMOJIS = new Set(['🎂', '❤️', '🩺', '🌸', '✨', '🎉', '💐', '🌟', '🎓', '💖']);

function cleanText(raw, maxLen) {
  return String(raw ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function parseIssueForm(body) {
  const sections = {};
  const parts = String(body ?? '').split(/^###\s+/m);
  for (const part of parts) {
    const nl = part.indexOf('\n');
    if (nl === -1) continue;
    const heading = part.slice(0, nl).trim().toLowerCase();
    const value = part.slice(nl + 1).trim();
    if (!value || value === '_No response_') continue;
    sections[heading] = value;
  }
  return sections;
}

function pickValue(sections, keys) {
  for (const [heading, value] of Object.entries(sections)) {
    if (keys.some(k => heading.includes(k))) return value;
  }
  return '';
}

function setOutput(key, val) {
  const outFile = process.env.GITHUB_OUTPUT;
  if (!outFile) return;
  const safeVal = String(val).replace(/\r?\n/g, ' ');
  fs.appendFileSync(outFile, `${key}=${safeVal}\n`, 'utf8');
}

function main() {
  const issueNumber = Number(process.env.ISSUE_NUMBER || '0') || null;
  const issueAuthor = cleanText(process.env.ISSUE_AUTHOR || 'Guest', 40);
  const issueBody = process.env.ISSUE_BODY || '';

  if (!issueBody.trim()) {
    console.error('Empty issue body — skipping.');
    setOutput('added', 'false');
    setOutput('reason', 'Issue body was empty. Please use the Birthday Wish form template.');
    return;
  }

  const sections = parseIssueForm(issueBody);
  const rawName = pickValue(sections, ['your name', 'name']) || issueAuthor;
  const rawTag = pickValue(sections, ['batch', 'role', 'class']);
  const rawEmoji = pickValue(sections, ['sticker', 'emoji']);
  const rawMessage = pickValue(sections, ['message', 'wish']);

  const name = cleanText(rawName, 40);
  const tag = cleanText(rawTag, 45);
  const message = cleanText(rawMessage, 280);

  let emoji = '🎂';
  for (const candidate of ALLOWED_EMOJIS) {
    if (rawEmoji.includes(candidate)) {
      emoji = candidate;
      break;
    }
  }

  if (!name || !message || message.length < 3) {
    console.error('Validation failed: missing name or message.');
    setOutput('added', 'false');
    setOutput('reason', 'Please provide both your Name and a Birthday Message (at least 3 characters) using the form.');
    return;
  }

  const wishes = JSON.parse(fs.readFileSync(WISHES_PATH, 'utf8'));
  if (issueNumber && wishes.some(w => w.issueNumber === issueNumber)) {
    console.log(`Issue #${issueNumber} already recorded — skipping duplicate.`);
    setOutput('added', 'false');
    setOutput('reason', `Wish from issue #${issueNumber} is already on the Signature Wall.`);
    return;
  }

  const entry = {
    id: `wish-issue-${issueNumber || Date.now()}`,
    name,
    tag,
    emoji,
    message,
    createdAt: new Date().toISOString(),
    sample: false,
    issueNumber
  };

  wishes.unshift(entry);
  fs.writeFileSync(WISHES_PATH, JSON.stringify(wishes, null, 2) + '\n', 'utf8');

  console.log(`Added wish from ${name} (issue #${issueNumber ?? 'manual'})`);
  setOutput('added', 'true');
  setOutput('signer', name);
  setOutput('emoji', emoji);
  setOutput('total', String(wishes.length));
}

main();
