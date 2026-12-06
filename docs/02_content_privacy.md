# 02 — Content Inventory & Privacy

## 1. Content inventory
| Section | Content | Source | Owner confirmation | Status |
|---|---|---|---|---|
| Intro/Hero | Name, IS student at KBTU, .NET backend focus, portrait | Owner-provided info/photo | Confirmed | Published |
| Education | KBTU (Information Systems, SITE, 2024–2028, 3rd year), Magzhan Zhumabayev school (Aktobe region, 2013–2024), EPAM Systems .NET training | Owner-provided | Confirmed | Published |
| Subjects | 9 completed subjects + short descriptions | Owner-provided list; descriptions drafted | Confirmed by owner | Published |
| Projects | Horoscope, To-Do List, Unity Platformer with public GitHub links | Public GitHub repos | Links confirmed | Published |
| Activities | Competitive programming, game dev, chess, boxing, anime/TV/games favorites, Tumar Orchestra/dombra | Owner-provided | Confirmed | Published |
| Moments | 6 photo posts (Big Almaty Lake, EPAM certificates, To-Do List architecture screenshots, Kok-Zhailau, Mountains, Graduation) | Owner-provided photos/screenshots | Confirmed & permitted | Published |
| Achievements | ICPC 1/4 3rd degree diploma, 1000+ problems, Itransition internship (Dec 2026) | Owner-provided | Confirmed | Published |
| Plans | Army 1 year, then .NET developer; no master's; FAANG goal after 1–2 years; game projects 3–5 years | Owner-provided | Confirmed | Published |
| Contact | Public email (`nurgazinnurasyl7@gmail.com`), Telegram, GitHub, LinkedIn, LeetCode, Codeforces public links | Owner-provided | Confirmed | Published |
| Privacy | Public-only statement, localStorage language preference note | Project policy | N/A | Published |

## 2. Data classification
| Data | Class | Published | Notes |
|---|---|---|---|
| Name, major, university, school, public links | Public | Yes | Portfolio purpose |
| Public contact email (`nurgazinnurasyl7@gmail.com`) | Public contact | Yes | Intentionally published by owner on Contact panel |
| Portrait and Moments photos | Personal/publicly shared by owner | Yes | Owner permission confirmed for portfolio use |
| Phone number/home address/IIN | Private | No | Never published |
| Grades/transcripts/ID documents | Private | No | Never published |
| Login credentials/tokens/API keys | Secret | No | Never committed |
| Language preference (`nurgazin.portfolio.language`) | Low-sensitivity local setting | Stored locally | `localStorage` only, no server tracking |

## 3. Privacy risks & controls
| Risk | Control |
|---|---|
| Accidental private data in content | No phone/address/grades/docs; manual review before release |
| Secrets in repo history | No backend/secrets; `.env` not used; scan before commit |
| Tracking without notice | No analytics/forms/cookies; only localStorage language preference |
| Third-party asset/license issues | `LICENSES.md` records reused assets; no external JS/fonts |
| Private photo misuse | Only owner-provided portrait and Moments photos used with permission; no private ID documents |

## 4. Retention / removal
- Site contains only public portfolio content.
- Owner can remove/update any content by editing source and redeploying.
- To "reset" stored language preference: clear browser localStorage key `nurgazin.portfolio.language`.

## 5. Pre-publish checklist
- [x] No passwords/tokens/test logins/hosting credentials.
- [x] No phone number/home address/grades/private documents.
- [x] Personal photos limited to owner-approved portrait and Moments posts.
- [x] Privacy note page present.
- [x] Owner confirmed published email and Moments content.
