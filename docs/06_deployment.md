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
- [x] Owner reviewed content and public contact settings.
- [ ] Confirm final public HTTPS URL after InfinityFree upload (TODO).

## 3. Deployment steps
1. Log in to InfinityFree control panel (`https://dash.infinityfree.com/`), create/select your free subdomain hosting account, and open **File Manager** (or connect via FTP).
2. Open `htdocs/` and remove any default placeholder file (such as `index2.html`).
3. Upload all files/folders from local `src/` (or use **Upload & Unzip** with `src-deploy.zip`):
   - `index.html`, `education.html`, `subjects.html`, `projects.html`, `activities.html`, `moments.html`, `privacy.html`
   - `css/`, `js/`, `i18n/`, `assets/`
4. Ensure `index.html` is at the web root (`htdocs/index.html`, not `htdocs/src/index.html`).
5. Enable a free InfinityFree SSL certificate under **SSL Certificates**, install it, and verify the public `https://` URL.

## 4. Post-deploy verification (pending live upload)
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
`localStorage` may retain an old language value (`nurgazin.portfolio.language`) from earlier tests. For a clean test, use an incognito window or clear that `localStorage` key.
