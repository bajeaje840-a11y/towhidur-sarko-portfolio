# Towhidur Rahman Woalid — SARKO Portfolio

A fast, minimal, mobile-first multi-page static portfolio website built for **Towhidur Rahman Woalid** (`@rahmanwoalid`, Brand: **SARKO**) — **Designer. Teacher. Builder. Creator.**

No framework, no build step, no tracking scripts, no cookies banner needed. Ready to push to GitHub and auto-deploy on Vercel.

---

## Pages

- `index.html` — Hero (portrait + orbit badge + `"Brand: SARKO"`), marquee ticker, real-number proof strip (`5+`, `5.00`, `3`, `600`), compact 4/3/2 selected work grid, services preview, 5-step process, WhatsApp CTA band.
- `work.html` — Filterable work grid (`All`, `Software`, `Video`, `Web`, `Content`), interactive case-study `<dialog>` modal with live/download/GitHub links, and your 4 real brands row.
- `services.html` — Three crafts (`01 Graphic Design`, `02 Motion & Video`, `03 UI/UX & Growth`), three packages (`Starter`, `Creator`, `Brand / Website` — all quote-first on WhatsApp with no invented prices), 5-step process, toolbox icon chips, expandable FAQ.
- `about.html` — `Designer. Teacher. Builder. Creator.`, portrait with orbit ring, education & 600-hour govt freelancing training (with org logos & privacy redaction notice), teaching details, why-work-with-me 3 points, marketplaces (text chips only), and brands.
- `contact.html` — WhatsApp-first contact, 30-second project brief form with inline validation that opens WhatsApp pre-filled (stores nothing), and direct links.
- `404.html` — On-brand not-found page.

---

## Key Features & Design Decisions

- **Colour & Theme**: Warm cream/paper base (`#F7F3EB`), deep green-black ink (`#111C17`), confident orange accent (`#E85D26`), plus per-project colour families on each card. Clean dark theme (`#0C1310`) persists in `localStorage` and respects `prefers-color-scheme` with zero flash of wrong theme.
- **Hanging Lamp Pull-Cord**: Fixed top-right interactive cord with rubber-band spring physics (`requestAnimationFrame`), drag/pull or tap/click only (no gyroscope), keyboard accessible (`Enter` / `Space`).
- **Compact Cards**: 4 work cards per row on desktop (`>=1024px`), 3 on tablet (`640–1023px`), 2 side-by-side on phone (`<640px`).
- **Performance**: Zero render-blocking external webfonts, `transform`/`opacity` animations only, `IntersectionObserver` reveals, `prefers-reduced-motion` support, automatic low-power / Save-Data degradation (disables backdrop blur and ambient glow).
- **SEO & Accessibility**: Skip link, ARIA labels, semantic HTML5, unique titles/descriptions, canonical URLs, Open Graph + Twitter Card tags (`1200×630`), JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, `vercel.json`.

---

## Project Structure

```text
/
├── index.html
├── work.html
├── services.html
├── about.html
├── contact.html
├── 404.html
├── style.css
├── app.js
├── vercel.json
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── favicon.svg
    ├── og-preview-1200x630.jpg
    ├── brand/
    │   ├── towhidur-portrait.jpg
    │   ├── sarko-elevate-logo.jpg
    │   ├── skill-by-woalid-logo.jpg
    │   ├── sarko-home-tution-logo.jpg
    │   └── melody-of-sarko-logo.jpg
    ├── work-covers/
    │   ├── cover-sarkocut-v3.svg
    │   ├── cover-secret-message.svg
    │   ├── cover-sarkorecover.svg
    │   ├── cover-virtual-office-v3.svg
    │   ├── cover-sugar-mills-v3.svg
    │   ├── cover-bangla-cartoon-v4.svg
    │   ├── cover-home-tution-v3.svg
    │   └── cover-sarko-elevate-v3.svg
    ├── services/
    │   ├── svc-graphic.svg
    │   ├── svc-motion.svg
    │   ├── svc-uiux.svg
    │   ├── pkg-starter.svg
    │   ├── pkg-creator.svg
    │   └── pkg-brand.svg
    ├── tools/
    │   ├── photoshop.svg
    │   ├── illustrator.svg
    │   ├── after-effects.svg
    │   ├── premiere-pro.svg
    │   ├── capcut.svg
    │   ├── figma.svg
    │   ├── html-css-js.svg
    │   ├── seo.svg
    │   └── digital-marketing.svg
    └── about/
        ├── govt-logo.png
        ├── elearning-mark.png
        ├── why-alignment-v2.svg
        ├── why-brands-v2.svg
        ├── why-all-in-one-v2.svg
        ├── proof-location.svg
        ├── proof-online.svg
        └── proof-training.svg
```

---

## How to Replace Images (if updating later)

All images currently come directly from your attached `portfolio-images.zip` (never AI-generated or redrawn). To update any image later, simply overwrite the file using the **exact same filename**:

- **Portrait**: `assets/brand/towhidur-portrait.jpg` (recommended `4:5` or `3:4`, face centered around upper-middle; adjust `object-position` in `.portrait-frame img` in `style.css` if your framing changes).
- **Brand logos**: `assets/brand/sarko-elevate-logo.jpg`, `skill-by-woalid-logo.jpg`, `sarko-home-tution-logo.jpg`, `melody-of-sarko-logo.jpg` (square `1:1`, shown as circles).
- **Work covers**: `assets/work-covers/cover-*.svg` (or replace with `.jpg`/`.webp` and update the matching `src` in `work.html`, `index.html`, and `CASES` inside `app.js`).
- **Social preview**: `assets/og-preview-1200x630.jpg` (`1200×630` JPG).
- **Certificate Privacy Rule**: If you ever add a certificate photo to `about.html`, **redact/hide your National ID number, serial number, and parents' names first**. Never upload an unredacted original.

---

## How to Edit Content

- **Colors & spacing**: edit CSS variables under `:root` and `[data-theme="dark"]` at the top of `style.css`.
- **Case-study modal text & links**: edit the `CASES` object in `app.js`.
- **WhatsApp number**: update `WA_NUMBER` in `app.js` and the `https://wa.me/8801604148900` links in the HTML files.
- **Cache busting**: whenever you edit `style.css` or `app.js`, bump `?v=2.0` to `?v=2.1` in the HTML files.

---

## Deploy to Vercel via GitHub

1. Unzip this folder on your computer.
2. Create a new GitHub repository (or open your existing `towhidur-portfolio` repo).
3. Push all files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Launch redesigned SARKO portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
4. In **Vercel Dashboard** → **Add New Project** → import the repository:
   - Framework Preset: **Other**
   - Build Command: *(leave empty)*
   - Output Directory: *(leave empty / `.`)*
5. Click **Deploy**. Every future push to `main` automatically deploys live!
