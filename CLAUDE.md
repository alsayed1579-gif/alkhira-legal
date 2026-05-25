# CLAUDE.md — alkhira-legal

## Purpose

This repository hosts static legal and policy HTML pages for the **الخيرة القرآنية** (Quranic Istikhara) mobile app, developed by AlSayed. There is no build system, no framework, and no server — files are served as-is (e.g., via GitHub Pages or a static host).

## Repository Structure

```
alkhira-legal/
├── privacy-policy.html   # Arabic privacy policy page (RTL)
└── README.md             # Minimal project title
```

## File Conventions

### HTML pages
- Language: Arabic (`lang="ar" dir="rtl"`) — all user-visible text must be in Arabic.
- Charset: UTF-8.
- Self-contained: all CSS is inline inside `<style>` tags; no external stylesheets, scripts, or fonts are loaded.
- Color palette:
  - Dark green: `#0F4C3A` (headings, links)
  - Gold/accent: `#D6B56D` (borders, dark-mode headings)
  - Light background: `#FAF7F0`
  - Dark background: `#0B1526`
  - Body text (light): `#1F2A26`
  - Body text (dark): `#C8D8ED`
- Dark mode is handled with `@media (prefers-color-scheme: dark)`.
- Body max-width is `800px`, centered, with `24px` padding.

### Privacy policy content
The app's data-handling commitments (never change these without product intent):
- No personal data collected.
- All user data stored locally via `localStorage` only.
- No third-party SDKs (no Firebase, Google Analytics, AdMob, Crashlytics).
- No ads, no in-app purchases, no behavioural tracking.
- Internet permission is used solely to download the database on first launch; the app then works offline.
- Contact: alsayed1579@gmail.com

## Development Workflow

1. Edit HTML files directly — no compilation step required.
2. Preview locally by opening the file in a browser (`open privacy-policy.html`).
3. Verify both light and dark mode rendering (use browser DevTools > force color scheme).
4. Commit and push to the `main` branch (or the active feature branch).

## Adding New Legal Pages

- Copy the structure of `privacy-policy.html` (head, CSS variables, body layout).
- Keep the same color palette and RTL direction.
- Update the `<title>` and the `<h1>` in Arabic.
- Add a "آخر تحديث" (last updated) date paragraph beneath the `<h1>`.
- Link to the new page from any relevant app store listing or in-app link.

## Key Conventions

- **Arabic-only UI text.** Do not add English text inside the page body.
- **No external dependencies.** No CDN links, no JS frameworks, no external images.
- **Maintain the "last updated" date** (`آخر تحديث: DD MMMM YYYY`) at the top of every policy page whenever content changes.
- **No data collection claims must stay accurate.** If the app ever adds analytics or third-party SDKs, the privacy policy must be updated to reflect that before the app ships.
- **RTL layout.** Never set `direction: ltr` on any container without explicit justification.

## Git

- Main branch: `main`
- Feature branches: `claude/<description>` convention
- Commit messages should be concise and in English describing what changed (e.g., `Add privacy policy`, `Update data-deletion section`).
