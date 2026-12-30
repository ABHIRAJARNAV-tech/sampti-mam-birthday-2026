<div align="center">

![Samapti Sinha Mahapatra Birthday Tribute Live Card](./assets/live-status-card.svg)

<!-- STATUS_BADGE_START -->
> **⏳ Countdown to Midnight IST (Dec 31):** `1h 45m` remaining · **Samapti Sinha Mahapatra** (ZOOLOGY • PHYSICS WALLAH (PW)) · Wishes: **3**
<!-- STATUS_BADGE_END -->

**[Open Live Tribute Site](https://abhirajarnav-tech.github.io/sampti-mam-birthday-2026/)** · **[Sign the Birthday Wall](https://github.com/ABHIRAJARNAV-tech/sampti-mam-birthday-2026/issues/new?template=birthday-wish.yml)** · **[PW Store](https://store.pw.live/pages/samapti-sinha-mam)** · **[YouTube](https://www.youtube.com/@samaptisinhamahapatra123)**

</div>

---

## Features (v2.0 — Zoology • PW Edition)

Honoring **Samapti Sinha Mahapatra** (**Zoology Educator, Physics Wallah / PW**) on **December 31, 2026**:

- **Interactive Birthday Cake** — 5 flickering candles you can tap individually or blow out all at once, triggering smoke puffs, a built-in Web Audio API "Happy Birthday" chime, and dual fireworks!
- **1080×1350 PNG Poster Studio** — generate and download an Instagram/WhatsApp-ready birthday poster right in your browser (3 themes, custom wish, optional photo).
- **Easy Photo Support (No Login/Scraping)** — tap the **📷** icon on the live site to pick any photo locally from your phone/PC, **OR** drop `assets/maam-photo.jpg` (`.png` / `.webp`) into this repo and GitHub Actions deploys it automatically!
- **Zoology "Thank You" Flashcards** — 6 interactive flip-cards linking NCERT Zoology units to teacher gratitude.
- **2-Way Signature Wall** — post instantly on-screen (no login) *or* click **Post Forever (GitHub)** to open a pre-filled Issue Form that our bot automatically publishes!
- **5-Question Quiz & Secret ECG Easter Egg** — plus a **Preview Dec 31** toggle (`?celebrate=true`).

---

## GitHub Actions Automations (Zero Servers)

1. **Midnight IST Birthday Release Bot** (`.github/workflows/birthday-midnight-release.yml`)
   - Runs at `30 18 30 12 *` UTC (**00:00 IST on Dec 31, 2026**).
   - Switches `data/celebration-state.json` to `birthday_live`, updates the live DNA/ECG SVG card, and publishes GitHub Release `v2026.12.31-birthday` with posters attached.
2. **Issue-to-Signature-Wall Bot** (`.github/workflows/sign-wall.yml`)
   - Sanitizes new **Birthday Wish** issues, updates `data/wishes.json`, SVGs, and this README table, posts a thank-you reply, and closes the issue.
3. **Live Animated SVG Card Sync** (`.github/workflows/countdown-sync.yml`)
   - Regenerates `assets/live-status-card.svg` and `assets/birthday-poster.svg` every 30 minutes on Dec 30–31 and on wish updates.
4. **Validation & GitHub Pages Deploy** (`.github/workflows/deploy-pages.yml`)
   - Runs `scripts/validate.mjs` and deploys the app + live JSON/SVG assets + optional `assets/maam-photo.*` to GitHub Pages.

---

## Adding Ma'am's Photo Permanently (Optional)

Instagram blocks automated photo downloads without login. To display her photo permanently for everyone:
1. Save a photo you have permission to use as **`assets/maam-photo.jpg`** (or `.png` / `.webp`).
2. Upload it to this repository's `assets/` folder on GitHub (via **Add file → Upload files**).
3. GitHub Actions automatically detects it, sets `"hasPhoto": true`, and deploys it to the hero portrait, flip card, and PNG Poster Studio!

---

## Signature Wall

<!-- WISHES_START -->
| Sticker | Name | Batch / Role | Message |
| :---: | :--- | :--- | :--- |
| 🎂 | **Abhiraj** | Creator • NEET 2028 | Happy Birthday, Samapti Sinha Mahapatra Ma'am! Thank you for making Zoology simple, logical, and genuinely fun to learn. Wishing you good health and a brilliant 2027! |
| 🩺 | **Sample Student A** *(sample)* | Sample • Arjuna NEET | Strong basics + clear understanding = real confidence in Zoology! Thank you for always motivating us, Ma'am. Tap '+ Write a Wish' to add your real note! |
| ✨ | **Sample Student B** *(sample)* | Sample • Yakeen NEET | A Dec 31 birthday means the whole world counts down with fireworks! Wishing endless smiles and proud moments to our favorite PW Zoology teacher! |
<!-- WISHES_END -->
