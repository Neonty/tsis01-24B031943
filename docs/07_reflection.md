# 07 — Reflection

## What I built
For TSIS #01 I built a static personal portfolio website for Nurgazin Nurassyl. The site presents public information only: a short introduction, education, completed subjects, projects, hobbies and extracurricular activities, future plans, and public contact links. The implementation uses plain HTML, CSS, and vanilla JavaScript with JSON translation files, so it can be deployed on InfinityFree without a build step. The repository was also reorganized to match the course submission template, including `src/`, `docs/`, `ai/`, `submission/`, and required metadata files.

## What went well
The strongest part of the project was keeping the solution simple but structured. Separating content (`HTML`), presentation (`CSS`), behavior (`JS`), and translations (`i18n/*.json`) made it easier to update the site after feedback. The language system works across all main pages, remembers the selected language in `localStorage`, and updates `<html lang>`. After the content was personalized, the site looked more real because it included confirmed facts: KBTU Information Systems, the Magzhan Zhumabayev school, Tumar Orchestra, and public GitHub/LinkedIn/LeetCode/Codeforces links.

## Challenges
The main technical challenge was encoding. Some Kazakh/Russian/Korean/Turkish text became mojibake (`????`) after a PowerShell-based write. I fixed this by rebuilding the JSON locale files using UTF-8 Python scripts and rechecking keys across all languages. Another challenge was balancing design and constraints: the user wanted a dynamic style inspired by landonorris.com, but the project still needed to stay static, lightweight, accessible, and easy to host. I used CSS animations, a marquee, reveal effects, and animated counters instead of heavy libraries or video.

## What I learned
I learned that a small static project still needs engineering discipline: clear requirements, traceability, privacy checks, and evidence. I also learned to treat AI suggestions as drafts, not truth. The useful suggestions were accepted (visual direction, lightweight motion, structure cleanup), but risky suggestions were rejected (external fonts, heavy animation, invented facts).

## Next steps
Before final submission, the owner needs to confirm drafted descriptions, deploy to InfinityFree over HTTPS, capture evidence screenshots, record real AI exchanges/checkpoints, and export the final PDF/PPT deliverables.
