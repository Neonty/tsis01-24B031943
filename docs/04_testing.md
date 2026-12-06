# 04 — Testing

## 1. Test strategy
- Manual browser testing (primary): navigation, language switching, persistence, responsive layout, content, links.
- Static checks: HTML marker presence, i18n key consistency, local asset reference existence, mojibake scan.
- Security/privacy checks: no secrets/private data, HTTPS-only external links, no tracking/forms.
- Automated browser audit: TODO (Lighthouse/Playwright screenshots to be added as evidence).

## 2. Test environment
- OS: Windows
- Browser: TODO (fill exact browser/version used for final run)
- Local server: `python -m http.server 4173` (serving portfolio root)
- Date: 2026-12-06

## 3. Automated/static checks performed
| Check | Result | Notes |
|---|---|---|
| i18n key consistency across en/ru/kk/tr/ko | PASS | 186 keys each; no missing/extra keys |
| `data-i18n` / `data-i18n-attr` keys exist in locales | PASS | No missing keys |
| Local asset refs (`src/href`) resolve | PASS | No missing local refs |
| Mojibake scan (`�`, broken dash/copyright markers) | PASS | Fixed prior JSON/HTML encoding issues |
| Required markers present | PASS | lang testids, data-section, charset, viewport, title, img alt |

## 4. Manual test cases
See `docs/tests.csv` (13 tests). Summary:
- T-01..T-03: language switch KK/RU/EN + html lang update — PASS.
- T-04..T-06: required content sections/pages — PASS.
- T-07: language persistence across navigation/reload — PASS.
- T-08: privacy/storage check (only localStorage language) — PASS.
- T-09: 375px no horizontal scrolling — PASS (also checked 360px earlier).
- T-10: privacy page content — PASS.
- T-11: public HTTPS links — PASS.
- T-12: required automated-check markup markers — PASS.
- T-13: deployment/HTTPS public URL check — FAIL (pending deployment; local preview only).

## 5. Issues found & fixes
| Issue | Found | Fix | Status |
|---|---|---|---|
| Mojibake (`????`) in RU/KK/TR/KO JSON and some HTML symbols | During content update | Rewrote locale JSON as UTF-8; fixed © and em dashes | Fixed |
| Missing i18n keys after home redesign | During redesign | Added new `home.*` keys to all 5 locale JSON files | Fixed |
| JS reveal init mismatch after refactor | During redesign | Replaced counter/init hook to match existing `main.js` structure | Fixed |

## 6. Remaining testing TODO
- [ ] Run final checks on deployed InfinityFree HTTPS URL.
- [ ] Test KK/RU/EN on real mobile device and desktop browser.
- [ ] Capture evidence screenshots into `docs/evidence/` with filenames referenced by `tests.csv`.
- [ ] Have at least one other person do manual testing and record feedback.
- [ ] Run Lighthouse and attach report/screenshot.
