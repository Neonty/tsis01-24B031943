# 03 — Design

## 1. Architecture (static)
- **Type:** static multi-page website.
- **Pages:** `index.html`, `education.html`, `subjects.html` (redirect to `education.html`), `projects.html`, `activities.html`, `moments.html`, `privacy.html`.
- **Styling:** `css/style.css` (mobile-first, CSS variables, responsive breakpoints, carousel and reveal styles).
- **Behavior:** `js/config.js` (language/page config, `nurgazin.portfolio.language` localStorage key) + `js/main.js` (i18n loading, fallback, localStorage, DOM translation, reveal/counters, carousels, reverse-chronological Moments feed sorting).
- **Content/i18n:** `i18n/*.json` dictionaries (`kk`, `ru`, `en` required + `tr`, `ko` bonus); HTML contains English fallback text and `data-i18n`/`data-i18n-attr`.
- **Assets:** `assets/favicon.svg`, `assets/images/profile-photo.jpg`, and `assets/images/blog/*` (PNG/WebP photos and project screenshots).

## 2. Design direction
- Initially explored a high-contrast dark/lime layout inspired by landonorris.com, then refined into a warm burgundy (`#3a1820` / `#4a1f2a`), gold (`#d4b37a`), and cream (`#f6efe8`) palette for better balance between bold contrast and editorial readability.
- Lightweight static architecture: fast load, system font stack, CSS marquee/reveal/counters, and native scroll-snap carousels with zero external frameworks.

## 3. Key design decisions (trade-offs)
1. **Static multi-page site (no framework/build)**
   - Trade-off: more repeated HTML (header/footer) vs. zero build complexity, easy InfinityFree deployment, easy grading.
   - Why: matches TSIS constraints and keeps maintenance simple.
2. **Client-side JSON i18n with English fallback**
   - Trade-off: requires JS for language switching; initial HTML includes fallback text vs. simple file-based translation workflow.
   - Why: adding language = JSON file + config entry; no backend needed.
3. **Lando-inspired bold visual style, but lightweight**
   - Trade-off: less "flashy" than real Webflow/Rive animation vs. fast load, accessibility, works on shared hosting.
   - Why: CSS marquee/reveal/counters give motion without libraries/videos.
4. **Local profile photo (owner-provided)**
   - Trade-off: personal image adds identity but requires privacy/permission care.
   - Why: owner supplied photo and approved use; no other private images.
5. **Bonus TR/KO languages kept**
   - Trade-off: extra maintenance work vs. better i18n demonstration.
   - Why: already implemented; required KK/RU/EN remain complete.

## 4. Accessibility & responsiveness
- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, headings.
- Visible focus styles, keyboard-operable language buttons/links.
- `alt` text for portrait; decorative elements marked appropriately.
- `prefers-reduced-motion` disables marquee/reveal/counter animation.
- Responsive at 360–1920px; mobile nav/language switcher fits 360px.

## 5. Automated-check markers
- `data-testid="lang-kk|lang-ru|lang-en"` on every main page.
- `<html lang>` updated by JS (`kk`, `ru`, `en`, also `tr`, `ko` when selected).
- `data-section` markers: `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- `<meta charset="UTF-8">`, viewport meta, meaningful `<title>`, image alt.

## 6. Diagrams / wireframes
- Editable sources in `docs/diagrams/`:
  - `use-case.mmd`
  - `component.mmd`
  - `sitemap.mmd`
  - `wireframe-desktop.mmd`
  - `wireframe-mobile.mmd`
