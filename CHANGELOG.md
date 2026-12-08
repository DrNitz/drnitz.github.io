# Changelog

## Unreleased — 20 Nov 2026

### Fixed / reworked
- **Privacy & legal:** rewrote the Nnotes policy to be truthful about ad-supported data processing; added Play Data Safety categories, children/COPPA section, retention/deletion/opt-out and a compliant upstream MIT notice with Stanford/Lane CC BY-SA 4.0 credit. Removed literal Markdown artifacts from the live policy.
- **Canonicalization:** moved all canonical, OG/Twitter, sitemap and robots URLs from `drnitz.github.io` to the live custom domain `https://drnitz.com/`; added the previously missing site policy page to the sitemap.
- **Product copy:** reconciled the Nnotes and Anraksha descriptions with the shipped Play app and the "in development" status of Anraksha; refreshed P2P Companion stats; fixed mislabeled GitHub links.
- **Tooling:** removed five one-off Python scripts that destroyed OG tags, duplicated canonicals or reversed image processing on re-run; removed the unrelated 3D contribution workflow and junk `help.md`.

### Renamed
- **MedEdu → Anraksha by Dr.Nitz.** The clinical education initiative is now served from `anraksha/index.html` at the folder-style URL `/anraksha/`, with the tagline *Primum non nocere — First, do no harm.* Page title, wordmark, hero, metadata, sitemap, README, About docs and navigation all use the new name. Old `.html` URLs were deliberately removed rather than redirected; `assets/medu.css` became `assets/anraksha.css`.
- **All pages now use folder-style URLs:** `/nnotes/`, `/nnotes/privacy/` and `/privacy/` (each is an `index.html` in its own folder). Canonical/OG URLs, the sitemap, all navigation, README, CONTRIBUTING and About doc links were updated. No redirects were left behind. The Nnotes privacy URL in Google Play Console must be updated to `https://drnitz.com/nnotes/privacy/`.

### Added
- **Hypertension masterclass** at `/anraksha/hypertension/`: a 30-slide, guideline-based clinical topic built from the `ppt-master` deck. Ships the downloadable `.pptx`, full written notes (`.md`) and the presenter clinical guide (`.md`), plus eight selected diagrams as accessible SVGs. Adds `MedicalWebPage`, `MedicalCondition`, `BreadcrumbList` and `FAQPage` structured data.
- `llms.txt` at the site root mapping the site and the hypertension topic for AI answer engines; `robots.txt` now explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended).
- Reusable topic/article styles in `assets/anraksha.css` (breadcrumb, prose, figure grid, data tables, FAQ list, download cards, byline, disclaimer) for future Anraksha topics.
- `LICENSE` with MIT terms for this repo plus third-party attributions.
- `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `.gitignore` and this changelog.
- Page-specific social metadata, `og:image` on Nnotes, and a second privacy-policy cross-link in the footer.

### Improved
- Accessibility: `<main>` landmarks, labelled navigation and icon links, keyboard-accessible Nnotes demo, real `<h3>` feature headings, ARIA tabs, reduced-motion support, decorative images hidden from assistive tech.
- Contrast: all text colours on light pages now pass WCAG AA (lowest ratio 4.75:1).
- Robustness: pinned `vanta@0.5.24` and removed `@latest`; SRI hashes on all CDN scripts; guarded GSAP/Vanta calls; removed inline `onerror` handlers; off-screen dock links leave the tab order.
- Documentation: site README now covers setup and deployment; Play listing doc aligned with the live app.

### Notes
- Changes have been committed and pushed to `main`; GitHub Pages deploys automatically.
- HTTPS enforcement on the custom domain and Search Console verification remain manual GitHub/Google settings.
