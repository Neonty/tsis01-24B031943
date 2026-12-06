# 06 — Deployment

## 1. Target
- Hosting: InfinityFree
- Deploy directory: `htdocs/`
- Source to upload: **contents of `src/`** (not the repository root)

## 2. Pre-deploy checklist
- [x] Static files only (HTML/CSS/JS/JSON/assets).
- [x] No secrets/private data.
- [x] Relative asset paths.
- [x] UTF-8 encoding.
- [ ] Final owner review of text accuracy (TODO).
- [ ] Confirm final public HTTPS URL (TODO).

## 3. Deployment steps
1. Log in to InfinityFree control panel / file manager (or FTP).
2. Open `htdocs/`.
3. Upload all files/folders from local `src/`:
   - `index.html`, `education.html`, `subjects.html`, `projects.html`, `activities.html`, `privacy.html`
   - `css/`, `js/`, `i18n/`, `assets/`
4. Ensure `index.html` is at the web root (`htdocs/index.html`).
5. Open the public HTTPS URL and test.

## 4. Post-deploy verification (TODO: capture evidence)
- [ ] Site loads over HTTPS.
- [ ] KK/RU/EN switch works on every main page.
- [ ] `<html lang>` changes when switching language.
- [ ] Navigation works across pages.
- [ ] Images load (profile photo, favicon).
- [ ] No broken links/missing files.
- [ ] No insecure `http://` assets.
- [ ] Mobile (375px) has no horizontal scrolling.
- [ ] Desktop layout renders correctly.

## 5. Evidence
Add screenshots/logs to `docs/evidence/`:
- `deploy-home.png`
- `deploy-kk.png`
- `deploy-ru.png`
- `deploy-en.png`
- `deploy-mobile.png`
- `deploy-https.png` (address bar showing HTTPS)

## 6. Known deployment note
`localStorage` may retain an old language value from previous versions. For a clean test, use a fresh browser profile or clear `portfolio-language`.
