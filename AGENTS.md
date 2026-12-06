# Agent instructions

## Scope
- Project: static personal portfolio website (TSIS #01).
- Owner: Nurgazin Nurassyl (Information Systems, KBTU).
- Tech: plain HTML, CSS, vanilla JS, JSON i18n files. No build step, no backend, no frameworks.
- Deploy target: InfinityFree (`htdocs`), HTTPS public URL.

## Commands
- Local preview: `python -m http.server 4173` (serve repo root, open `/src/`)
- No build/lint/test toolchain is configured; verification is manual + browser checks.

## Conventions
- Keep the site static and privacy-friendly.
- Do not add secrets, credentials, private personal data, tracking, or unnecessary external scripts.
- Keep `src/` deployable as-is (upload its contents to `htdocs`).
- All visible text must be translatable via `src/i18n/*.json` and `data-i18n` / `data-i18n-attr`.
- Required languages: `kk`, `ru`, `en`. Bonus languages (`tr`, `ko`) may remain if complete.
- Preserve required automated-check markers:
  - `data-testid="lang-kk|lang-ru|lang-en"` on every main page
  - `<html lang="kk|ru|en">` updates on switch
  - `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"` (used across pages)
  - `<meta charset="UTF-8">`, viewport meta, meaningful `<title>`, image `alt` text
- Do not invent facts, grades, achievements, or private details. Mark uncertain content as TODO.

## Acceptance criteria
- Site works over HTTPS after deployment; no broken links/missing files/insecure assets.
- KK/RU/EN switch works on every main page and updates `<html lang>`.
- No horizontal scrolling at 375px width; responsive 360–1920px.
- Keyboard/focus visible, semantic structure, meaningful alt text.
- All required submission files exist with correct names/structure.
- README/AGENTS describe scope, commands, conventions, acceptance criteria.
- LICENSES.md lists source/owner/license for every reused asset.
- Public repository contains no secrets or private data.
