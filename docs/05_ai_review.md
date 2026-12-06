# 05 — AI Review

## 1. How AI was used
AI assistants (OpenCode and Google Antigravity) were used across planning, implementation, debugging, refactoring, content updates, and requirements review. All outputs were reviewed and verified against the actual code/files and TSIS requirements. Personal facts and photos were supplied by the owner; AI was instructed not to invent private or unverified details.

## 2. Agentic review table
| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Shift from the initial dark/lime palette to a warmer burgundy (`#3a1820`) and gold (`#d4b37a`) editorial palette | accepted | Improved visual cohesion with the portrait and maintained strong contrast without extra libraries | Commits `56fb882`, `716fc27`; `src/css/style.css` |
| R-02 | Add animated counters, marquee, and scroll-snap photo carousels on Moments | accepted | Added engaging motion and multi-photo browsing with vanilla JS/CSS; respects `prefers-reduced-motion` | `src/index.html`, `src/moments.html`, `src/js/main.js` |
| R-03 | Add an Instagram-style music toggle on the Mountains Moments post | rejected | No licensed audio asset in repo and external embed scripts conflict with static privacy rules | Removed from scope; `src/moments.html` kept static & zero-tracker |
| R-04 | Introduce an external display font from Google Fonts | rejected | Conflicts with preference for zero external dependencies and offline/shared-hosting reliability | Kept system font stack in `src/css/style.css` |
| R-05 | Auto-generate fake case-study metrics and placeholder dates | rejected | Would fabricate unverified claims; owner supplied exact dates/locations (`March/April/November 2026`) | `src/moments.html`, `src/i18n/*.json` |
| R-06 | Use WebGL/Rive-style animation similar to landonorris.com | rejected | Too heavy for static InfinityFree hosting and unnecessary for TSIS scope | Chose CSS + `IntersectionObserver` only |
| R-07 | Keep Turkish/Korean as bonus languages while guaranteeing 100% KK/RU/EN parity | accepted | Meets required languages and keeps bonus work complete across all 282 translation keys | `src/i18n/*.json`; Python key-parity check PASS |
| R-08 | Fix mojibake by rewriting locale JSON files in UTF-8 and replacing `В©` in HTML footers | corrected | Initial PowerShell edits caused UTF-8 corruption; corrected in JSON and `activities/privacy/projects.html` | `src/i18n/*.json`, `src/*.html`; mojibake scan PASS |
| R-09 | Move deployable site into `src/` and align submission docs/PDFs with TSIS guide | accepted | Matches `htdocs` deployment layout and traceability requirements | `src/`, `docs/`, `ai/`, `submission/`, root metadata |

## 3. Human verification
- Owner provided personal facts (education, hobbies, plans, links, portrait, and Moments photos) and confirmed email visibility.
- Owner must perform final InfinityFree upload, verify HTTPS in browser, capture live deploy screenshots, and run peer testing.
