# 05 — AI Review

## 1. How AI was used
AI (OpenCode assistant) was used for planning, implementation, debugging, refactoring, and review. All outputs were reviewed and verified against the actual code/files and TSIS requirements. Facts about the owner were supplied by the owner; AI was instructed not to invent private or unverified details.

## 2. Agentic review table
| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Replace the initial accent color with a more distinctive Lando-inspired lime/dark palette while keeping readability | accepted | Improved visual identity and matched the requested reference style without adding libraries | `src/css/style.css`, `src/index.html` (local redesign commit/TODO SHA) |
| R-02 | Add animated counters and a marquee for dynamic feel | accepted | Added motion with lightweight CSS/JS; respects `prefers-reduced-motion` | `src/index.html`, `src/css/style.css`, `src/js/main.js`, manual visual check |
| R-03 | Add a separate "Now" status block and extra hero badges | accepted (partially) | Useful, but kept compact to avoid clutter and mobile overflow | `src/index.html` hero meta/status line |
| R-04 | Introduce an external display font from Google Fonts for closer Lando look | rejected | Conflicts with project constraint/preference for no heavy web fonts and adds external dependency | Kept system font stack in `src/css/style.css` |
| R-05 | Auto-generate/project fake case-study metrics and testimonials | rejected | Would invent unverified claims; violates "do not invent facts" rule | Project cards use only confirmed repo links/descriptions |
| R-06 | Use WebGL/Rive-style animation similar to landonorris.com | rejected | Too heavy for static InfinityFree site and unnecessary for TSIS scope | Chose CSS/IntersectionObserver animations only |
| R-07 | Keep Turkish/Korean as bonus languages but ensure required KK/RU/EN remain complete | accepted | Meets requirement and preserves existing bonus work | `src/i18n/*.json`, language switcher in all pages |
| R-08 | Fix mojibake by rewriting locale JSON files in UTF-8 | corrected | Initial PowerShell write caused encoding corruption; fix required Python UTF-8 rewrite | `src/i18n/ru.json`, `kk.json`, `tr.json`, `ko.json`; key/mojibake scan PASS |
| R-09 | Move deployable site into `src/` and create TSIS submission structure | accepted | Aligns repository with submission guide | `src/`, `docs/`, `ai/`, `submission/`, root metadata files |

## 3. Human verification
- Owner provided personal facts (education, hobbies, plans, links, photo).
- Owner must confirm drafted subject/project descriptions before final submission.
- Owner must perform final deployment and post-deploy checks on InfinityFree HTTPS URL.
