# 04 — Testing

## 1. Test strategy
- Manual & headless Chromium verification: navigation, language switching, persistence, responsive layout (`375px` and desktop), content, and links.
- Static checks: HTML marker presence, i18n key consistency across 5 locales, local asset reference existence, root/`src/` SHA-256 parity, and mojibake scan.
- Security/privacy checks: no secrets/private data, HTTPS-only external links, no tracking/forms.

## 2. Test environment
- OS: Windows
- Browser: Google Chrome headless verification + local Python HTTP preview (`python -m http.server 4173`)
- Date: 2026-12-06

## 3. Automated/static checks performed
| Check | Result | Notes |
|---|---|---|
| i18n key consistency across en/ru/kk/tr/ko | PASS | 282 flat keys each across all 10 JSON files (`i18n/` and `src/i18n/`) |
| `data-i18n` / `data-i18n-attr` keys exist in locales | PASS | Verified on all HTML pages including `moments.html` |
| Root vs `src/` byte parity | PASS | SHA-256 identical across HTML, CSS, JS, JSON, and blog assets |
| Local asset refs (`src/href`) resolve | PASS | Portrait, favicon, and all 30 Moments images exist locally |
| Mojibake scan (`\ufffd`, `В©`, `????`) | PASS | Fixed JSON UTF-8 encoding and `В©` in `activities/privacy/projects.html` |
| Required markers present | PASS | `lang-kk/ru/en` testids, `data-section`, charset, viewport, title, img alt |

## 4. Test cases summary
See `docs/tests.csv` (13 tests). Summary:
- T-01..T-03: language switch KK/RU/EN + `<html lang>` update — PASS (verified in headless Chromium + JS/DOM checks).
- T-04..T-06: required content sections/pages — PASS.
- T-07: language persistence across navigation/reload (`nurgazin.portfolio.language`) — PASS.
- T-08: privacy/storage check (only `localStorage` language key) — PASS.
- T-09: `375px` width no horizontal scrolling — PASS (verified in headless Chromium `t09-mobile.png`).
- T-10: privacy page content — PASS.
- T-11: public HTTPS links — PASS (zero `http://` links/assets).
- T-12: required automated-check markup markers — PASS.
- T-13: deployment/HTTPS public URL check — FAIL (not deployed to InfinityFree yet; pending upload of `src/` contents to `htdocs/`).

## 5. Issues found & fixes
| Issue | Found | Fix | Status |
|---|---|---|---|
| Mojibake (`????`) in RU/KK/TR/KO JSON and `В©` in HTML footers | During content update & final TSIS audit | Rewrote locale JSON as UTF-8; fixed `©` in `activities.html`, `privacy.html`, `projects.html` | Fixed |
| Missing i18n keys after home redesign and Moments posts | During redesign & post additions | Added `home.*` and `moments.post4*`/`post5*`/`post6*` keys across all 5 locales | Fixed |
| JS reveal init mismatch after refactor | During redesign | Replaced counter/init hook to match existing `main.js` structure | Fixed |

## 6. Remaining testing TODO (honest status)
- [ ] Upload `src/` contents to InfinityFree `htdocs/`, enable SSL, and re-test on the live public HTTPS URL (`T-13`).
- [ ] Have at least one other person test the deployed HTTPS site on mobile and desktop and record real feedback.
- [ ] Save live post-deploy screenshots (`deploy-*.png`) into `docs/evidence/`.
