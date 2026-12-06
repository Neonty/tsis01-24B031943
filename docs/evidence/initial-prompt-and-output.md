# Initial Prompt and First Usable Output (Evidence Record)

## Context
The initial prototype was generated in an earlier OpenCode session (`commit 8a30911`, 2026-12-06) before the `docs/evidence/` directory was created. As documented in `ai/exchange-01.md` and `ai/exchange-04.md`, the exact verbatim chat log from that first OpenCode turn was not exported separately, while the repository preserves the exact resulting first usable output in git history.

## Recorded initial prompt summary (from `ai/exchange-01.md`)
- Request: Plan and build a TSIS #01 static personal portfolio website with plain HTML/CSS/JS, multi-language support (`kk`, `ru`, `en`), and privacy-friendly public profile structure.
- Later recorded design prompt (from `ai/exchange-04.md`): `"https://landonorris.com/ can you come up with something like this desgign? ..."` -> `"go"`.

## First usable output (verified in Git history)
- Initial commit `8a30911` (`feat: add initial static portfolio site structure`):
  - Pages created: `index.html`, `education.html`, `subjects.html`, `projects.html`, `activities.html`, `privacy.html`
  - Styles & scripts: `css/style.css` (745 lines), `js/config.js` (27 lines), `js/main.js` (441 lines)
  - Translations: `i18n/en.json`, `i18n/kk.json`, `i18n/ru.json`, `i18n/tr.json`, `i18n/ko.json` (277 lines each)
  - Assets: `assets/favicon.svg`, `assets/images/profile-photo.png`, `assets/images/profile-placeholder.svg`, `assets/images/blog/grad-1..5.png`
- Subsequent refinements in Git history:
  - `290da91`: Added confirmed personal details and fixed locale translations
  - `bc987a1`: Added `moments.html` and consolidated `subjects` into `education.html`
  - `113d18c`: Reorganized into TSIS submission structure (`src/`, `docs/`, `ai/`, `submission/`)
  - `56fb882`, `716fc27`: Refined palette to burgundy (`#3a1820`) and gold (`#d4b37a`)
  - `401d4ae`: Added Mountains, Kok-Zhailau, and Big Almaty Lake Moments posts
