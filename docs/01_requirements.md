# 01 — Requirements

## 1. Audience
- Primary: course instructor/evaluator reviewing TSIS #01.
- Secondary: recruiters or peers viewing Nurgazin Nurassyl's public portfolio.
- Tertiary: the site owner (Nurassyl), who needs a simple site to maintain and update.

## 2. Goals
- Present Nurassyl's public profile: education, subjects, projects, hobbies/activities, plans, and contact links.
- Meet TSIS #01 requirements: static site, KK/RU/EN, responsive, accessible, privacy-safe, deployed over HTTPS.
- Provide clear evidence-friendly structure (`data-testid` language buttons, `data-section` markers, semantic pages).

## 3. Scope
### In scope
- Static multi-page website (`index`, `education`, `subjects`, `projects`, `activities`, `moments`, `privacy`).
- Languages: Kazakh, Russian, English (required) + Turkish, Korean (bonus, complete).
- Client-side i18n via JSON dictionaries (`src/i18n/*.json`).
- Language persistence in `localStorage` (preference only).
- Responsive layout (360–1920px), keyboard/focus styles, alt text, semantic landmarks.
- Public links only: Telegram, GitHub, LinkedIn, LeetCode, Codeforces.

### Out of scope
- Backend, database, authentication, admin panel.
- Forms, comments, analytics/tracking, cookies beyond localStorage language preference.
- Private data (phone, address, grades, private docs/photos).
- Heavy frameworks/build pipeline.

## 4. Constraints
- Deadline: 2026-12-06 23:59 (UTC+5).
- Hosting: InfinityFree, public HTTPS URL.
- Stack: plain HTML/CSS/vanilla JS.
- No secrets/private data in repository.

## 5. Risks
| Risk | Impact | Mitigation |
|---|---|---|
| Incorrect personal facts | Academic/integrity issue | Owner confirms facts; uncertain items marked TODO |
| Missing deployment/HTTPS evidence | Submission incomplete | Deploy early, test after upload, capture screenshots |
| Translation inconsistency/missing keys | Broken UX in KK/RU/EN | Shared key structure, EN fallback, static key check |
| Private data accidentally published | Privacy violation | Privacy checklist; no forms/tracking; public links only |
| Large/slow assets | Poor mobile performance | Compressed image, system fonts, no external libraries |
| Automated marker mismatch | Test failure | Keep required `data-testid`, `html lang`, `data-section`, metadata |

## 6. Backlog / acceptance
- Source of truth: `docs/requirements.csv` (8 FR, 8 NFR, 8 US, 13 AC, 2 iterations).
- Traceability: `docs/tests.csv` maps tests to ACs.

## 7. Iterations
- Iteration 1: core structure/content, KK/RU/EN i18n, responsive/accessible base, privacy.
- Iteration 2: visual redesign (Lando-inspired), required test markers/metadata checks, deployment/submission packaging.
