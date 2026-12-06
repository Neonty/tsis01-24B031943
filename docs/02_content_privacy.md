# 02 — Content Inventory & Privacy

## 1. Content inventory
| Section | Content | Source | Owner confirmation | Status |
|---|---|---|---|---|
| Intro/Hero | Name, IS student at KBTU, .NET backend focus, portrait | Owner-provided info/photo | Confirmed | Published |
| Education | KBTU (Information Systems, SITE, 2024–2028, 3rd year), Magzhan Zhumabayev school (Aktobe region, 2013–2024) | Owner-provided | Confirmed | Published |
| Subjects | 9 completed subjects + short descriptions | Owner-provided list; descriptions drafted | Descriptions need owner review | Published (review TODO) |
| Projects | Horoscope, To-Do List, Unity Platformer with public GitHub links | Public GitHub repos | Links confirmed | Published |
| Activities | Competitive programming, game dev, chess, boxing, anime/TV/games favorites, Tumar Orchestra/dombra | Owner-provided | Confirmed | Published |
| Achievements | ICPC 1/4 3rd degree diploma, 1000+ problems, Itransition internship (Dec 2026) | Owner-provided | Confirmed | Published |
| Plans | Army 1 year, then .NET developer; no master's; FAANG goal after 1–2 years; game projects 3–5 years | Owner-provided | Confirmed | Published |
| Contact | Telegram, GitHub, LinkedIn, LeetCode, Codeforces public links | Owner-provided | Confirmed | Published |
| Privacy | Public-only statement, localStorage language preference note | Project policy | N/A | Published |

## 2. Data classification
| Data | Class | Published | Notes |
|---|---|---|---|
| Name, major, university, school, public links | Public | Yes | Portfolio purpose |
| Portrait photo | Personal/publicly shared by owner | Yes | Owner permission required/confirmed by owner |
| Email/phone/address | Private | No | Not published; email shown as "available on request via Telegram" |
| Grades/transcripts/documents | Private | No | Never publish |
| Login credentials/tokens/API keys | Secret | No | Never commit |
| Language preference (`portfolio-language`) | Low-sensitivity local setting | Stored locally | localStorage only, no server tracking |

## 3. Privacy risks & controls
| Risk | Control |
|---|---|
| Accidental private data in content | No phone/address/grades/docs; manual review before release |
| Secrets in repo history | No backend/secrets; `.env` not used; scan before commit |
| Tracking without notice | No analytics/forms/cookies; only localStorage language preference |
| Third-party asset/license issues | `LICENSES.md` records reused assets; no external JS/fonts |
| Private photo misuse | Only owner-provided photo; no other personal photos |

## 4. Retention / removal
- Site contains only public portfolio content.
- Owner can remove/update any content by editing source and redeploying.
- To "reset" stored language preference: clear browser localStorage key `portfolio-language`.

## 5. Pre-publish checklist
- [x] No passwords/tokens/test logins/hosting credentials.
- [x] No phone number/home address/grades/private documents.
- [x] No private photos beyond owner-provided portrait.
- [x] Privacy note page present.
- [ ] Owner confirms subject/project descriptions are accurate (TODO).
