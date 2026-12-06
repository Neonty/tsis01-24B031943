# TSIS #01 — Personal Website (Portfolio)

## Student
- Name: Nurgazin Nurassyl
- Student ID: TODO
- Group: TODO

## Links
- Website (HTTPS): https://TODO-INFINITYFREE-URL/
- Repository: https://github.com/TODO-USERNAME/tsis01-TODO-STUDENT-ID
- Release tag: `v1.0` (TODO: create before submission)
- Demo video: see `submission/04_Demo.txt` (TODO)

## Scope
A static personal portfolio website for Nurgazin Nurassyl. It presents public information only: introduction, education, completed subjects, projects, hobbies/activities, future plans, and public contact/professional links.

The site is intentionally small and static (no backend, no forms, no login, no tracking, no secrets). It is designed for deployment on InfinityFree by uploading the contents of `src/` to `htdocs`.

### Required languages
- Kazakh (`kk`) — required
- Russian (`ru`) — required
- English (`en`) — required

### Bonus languages
- Turkish (`tr`)
- Korean (`ko`)

## How to run
No build step is required.

### Local preview
From the repository root:
```bash
python -m http.server 4173
```
Then open `http://127.0.0.1:4173/src/` (or serve `src/` as the document root).

### Deploy (InfinityFree)
1. Upload the **contents** of `src/` to InfinityFree `htdocs/`.
2. Confirm the public URL works over HTTPS.
3. Test KK/RU/EN on desktop and mobile after upload.

## Repository map
```text
tsis01-<StudentID>/
  README.md
  AGENTS.md
  LICENSES.md
  submission.json
  src/                      website files (upload contents to htdocs)
    index.html
    education.html
    subjects.html
    projects.html
    activities.html
    privacy.html
    css/style.css
    js/config.js
    js/main.js
    i18n/*.json
    assets/...
  docs/
    01_requirements.md
    02_content_privacy.md
    03_design.md
    04_testing.md
    05_ai_review.md
    06_deployment.md
    07_reflection.md
    08_checkpoints.md
    requirements.csv
    tests.csv
    diagrams/
    evidence/
  ai/
    exchange-01.md ... exchange-06.md
  submission/
    01_Report.pdf           (TODO: build/export)
    02_Source.txt
    03_AI_Evidence.pdf      (TODO: build/export)
    04_Demo.txt
    05_presentation.pptx    (TODO)
```

## Notes
- The website uses the required `data-testid` language buttons (`lang-kk`, `lang-ru`, `lang-en`) on every main page.
- Switching language updates visible text and `<html lang>`.
- Main content blocks are marked with `data-section` (`hero`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`).
- No private personal data is published (no phone number, home address, grades, private documents, or private photos).

> This repository is public. Never commit passwords, tokens, test logins, or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
