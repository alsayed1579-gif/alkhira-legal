# CLAUDE.md — alkhira-legal

## Repository Purpose

This repository hosts the static legal and policy pages for **تطبيق الخيرة القرآنية** (Al-Khira Al-Quraniyya) — an offline-first Quranic istikhara app by AlSayed. The repo is intentionally minimal: no build system, no package manager, no JavaScript framework.

## Repository Structure

```
alkhira-legal/
├── privacy-policy.html   # Arabic privacy policy page (RTL)
└── README.md             # Minimal repo description
```

## Tech Stack

- **Pure static HTML** — each page is a self-contained `.html` file with inline `<style>` blocks
- **No build step** — files are served as-is (e.g., via GitHub Pages)
- **No JavaScript** — pages are presentational only
- **Language**: Arabic (RTL), `lang="ar" dir="rtl"` on `<html>`

## Design System

All pages share a consistent visual language defined via inline CSS:

| Token | Light mode | Dark mode (`prefers-color-scheme: dark`) |
|-------|-----------|------------------------------------------|
| Background | `#FAF7F0` (warm cream) | `#0B1526` (dark navy) |
| Body text | `#1F2A26` | `#C8D8ED` |
| Headings (`h1`, `h2`) | `#0F4C3A` (dark green) | `#D6B56D` (gold) |
| Accent / border | `#D6B56D` (gold) | — |
| Links | `#0F4C3A` | `#D6B56D` |
| Muted text (dates, footer) | `#777` | `#8FAAC8` |

Typography: `-apple-system, "SF Arabic", "Geeza Pro", "Tahoma", sans-serif`  
Max content width: `800px`, centered with `margin: 0 auto`

## Writing New Legal Pages

When adding a new page (e.g., `terms.html`):

1. Copy the structure from `privacy-policy.html` — preserve the `<html lang="ar" dir="rtl">` attribute, the `<style>` block, and the `.footer` div.
2. Keep all styles inline in the `<style>` block — do **not** introduce external CSS files.
3. Maintain Arabic RTL text throughout; update `آخر تحديث` (last updated date) to today.
4. Use the same color tokens defined above — do not introduce new colors.
5. Preserve the dark-mode `@media (prefers-color-scheme: dark)` block.

## App Context (for accurate policy updates)

The app the pages describe:
- **Offline-first** — downloads its database once, then runs without internet
- **No accounts, no login, no subscriptions**
- **localStorage only** — all user data (history, notes, settings) stays on device
- **No third-party SDKs** — no Firebase, Google Analytics, AdMob, or Crashlytics
- **No ads, no in-app purchases**
- **Sensitive permissions requested**: internet (initial DB download only), optional storage (user-triggered PDF export)
- **Religious content**: istikhara results classified per Ayatollah Sayed Muhammad Taqi Al-Modarresi
- **Contact**: alsayed1579@gmail.com

## Development Workflow

No build or test commands exist. The workflow is:

```bash
# Edit a file
# Preview locally by opening the HTML file in a browser
# Commit and push
git add <file>
git commit -m "..."
git push -u origin <branch>
```

Active development branch: `claude/claude-md-docs-yBWp1`  
Main branch: `main`

## Conventions

- **Arabic first** — all user-visible text is in Arabic; do not add English to page content
- **Self-contained files** — each `.html` file must work standalone with zero external dependencies
- **No framework creep** — do not introduce npm, bundlers, or JS libraries
- **Date format in pages**: `DD شهر YYYY` (Arabic month names), e.g., `14 مايو 2026`
- **Update the date** — always update `آخر تحديث` when editing page content
- **Commit messages** in English, imperative mood, e.g., `Update privacy policy contact section`
