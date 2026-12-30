<div align="center">

![Sampti Ma'am Birthday Tribute Live Card](./assets/live-status-card.svg)

<!-- STATUS_BADGE_START -->
> **⏳ Countdown to Midnight IST (Dec 31):** `1h 56m` remaining · Wishes signed: **3**
<!-- STATUS_BADGE_END -->

**[Sign the Birthday Wall](https://github.com/ABHIRAJARNAV-tech/sampti-mam-birthday-2026/issues/new?template=birthday-wish.yml)** · **[Open Live Tribute Site](https://abhirajarnav-tech.github.io/sampti-mam-birthday-2026/)** · **[View Poster SVG](./assets/birthday-poster.svg)**

</div>

---

## Automated Features in This Repo

This repository isn't just a static birthday card — it runs **4 zero-server GitHub Actions automations**:

1. **Midnight IST Birthday Release Bot** (`.github/workflows/birthday-midnight-release.yml`)
   - Fires automatically at **`30 18 30 12 *` UTC** (= **00:00 IST on December 31, 2026**).
   - Flips the tribute site & live SVG card into **`birthday_live`** mode.
   - Compiles all wishes into formatted release notes and publishes GitHub Release **`v2026.12.31-birthday`**.
2. **Issue-to-Signature-Wall Bot** (`.github/workflows/sign-wall.yml`)
   - Students & friends simply click **[Sign the Birthday Wall](https://github.com/ABHIRAJARNAV-tech/sampti-mam-birthday-2026/issues/new?template=birthday-wish.yml)** and submit the form.
   - A safe Node parser sanitizes the input, appends the wish to [`data/wishes.json`](./data/wishes.json), updates the animated SVG card, poster SVG, and this README table, posts a thank-you reply, and closes the issue automatically.
3. **Live Animated SVG Countdown Sync** (`.github/workflows/countdown-sync.yml`)
   - Regenerates [`assets/live-status-card.svg`](./assets/live-status-card.svg) (ECG heartbeat line + twinkling stars + live IST countdown + latest wish snippet) and [`assets/birthday-poster.svg`](./assets/birthday-poster.svg) on schedule and whenever wishes change.
4. **Validation & GitHub Pages Deploy** (`.github/workflows/deploy-pages.yml`)
   - Runs automated checks (`node scripts/validate.mjs`) for JSON schema, XSS safety, and SVG integrity, then deploys the interactive tribute app (`site/index.html`) to GitHub Pages.

---

## Signature Wall

<!-- WISHES_START -->
| Sticker | Name | Batch / Role | Message |
| :---: | :--- | :--- | :--- |
| 🎂 | **Abhiraj** | Creator • NEET 2028 | Happy Birthday, Sampti Ma'am! Thank you for inspiring us and making tough concepts feel genuinely enjoyable. Wishing you the happiest birthday and a brilliant 2027! |
| 🩺 | **Sample Student A** *(sample)* | Sample • NEET Batch | May your year ahead be filled with good health, laughter, and proud student moments. Sign the wall via GitHub Issues to replace or add real wishes! |
| ✨ | **Sample Student B** *(sample)* | Sample • Class 11 | Dec 31 birthdays are truly iconic — the whole world literally counts down with fireworks! Wishing you endless happiness, Ma'am. |
<!-- WISHES_END -->

> Want to replace the sample entries? Edit [`data/wishes.json`](./data/wishes.json) or open a new **Birthday Wish** issue!

---

## Local Commands

```bash
# Regenerate live SVG cards, celebration-state.json, and README markers
node scripts/generate-card.mjs

# Preview celebration mode locally
FORCE_CELEBRATE=true node scripts/generate-card.mjs

# Build birthday release notes markdown
node scripts/build-release-notes.mjs

# Run validation checks
node scripts/validate.mjs
```

---

## Repository Layout

```text
├── .github/
│   ├── ISSUE_TEMPLATE/birthday-wish.yml   # Structured form for classmates
│   └── workflows/                         # 4 automated GitHub Actions workflows
├── assets/
│   ├── live-status-card.svg               # Auto-updated animated README card
│   └── birthday-poster.svg                # Shareable poster SVG
├── data/
│   ├── wishes.json                        # Source of truth for wishes
│   └── celebration-state.json             # Countdown / birthday_live metadata
├── scripts/
│   ├── generate-card.mjs                  # SVG + README + state updater
│   ├── process-issue.mjs                  # Safe Issue-form sanitizer
│   ├── build-release-notes.mjs            # Release markdown compiler
│   └── validate.mjs                       # Automated CI checks
└── site/
    └── index.html                         # Interactive tribute web app (Pages)
```
