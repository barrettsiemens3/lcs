# Session Handoff
_Last updated: 2026-12-01_

## Project
Marketing website for **Low Country Shine**, a residential window cleaning business in
the South Carolina Lowcountry. It's a plain static site (HTML/CSS/JS, no build step, no
dependencies) in GitHub repo `barrettsiemens3/lcs`, to be hosted on **Netlify** with
auto-deploy from `main`. The domain `lowcountryshinehomeservices.com` is registered at
**Squarespace** and should point to Netlify (the domain stays at Squarespace; only DNS
records change).

## Current status
- An MVP homepage plus thank-you and 404 pages are built and pushed to `main`. Local
  and remote are both at `2960243`, and there are no uncommitted changes.
- Tested in headless Chromium: no console errors and no horizontal scroll at phone
  width (390px). All pages and assets return 200 when served from `public/`.
- **Not live yet** _(unconfirmed)_: the user planned to do the Netlify import and
  Squarespace DNS setup with Claude in Chrome on their own computer. Whether that
  finished is unknown, so ask the user.
- Most business details on the site are **placeholders** (see below).

## Done this session
- Built the site:
  - Sections: sticky header, hero, 6 service cards, "How it works", "Why us", service
    area, FAQ (`<details>`), quote form, footer
  - Floating "Get a Free Quote" button on phones
- Quote form uses **Netlify Forms** (`name="quote"`, honeypot `bot-field`,
  redirects to `/thanks.html`).
- Added the SEO basics:
  - Meta description and canonical URL
  - Open Graph image (`public/assets/og-image.png`, 1200×630, made with Playwright)
  - LocalBusiness JSON-LD
  - `robots.txt` and `sitemap.xml`
  - SVG favicon/logo
- Added `netlify.toml` with security headers, asset caching and a `/thanks` →
  `/thanks.html` rewrite.
- Moved all site files into `public/` and set `publish = "public"`, so repo-only files
  (README, `.claude/`) are never served on the live site.
- Created the `session-handoff` skill (`.claude/skills/session-handoff/SKILL.md`).
- Gave the user a step-by-step Claude in Chrome prompt for the Netlify and Squarespace
  setup (Netlify import → add domain with external DNS → Squarespace DNS records →
  HTTPS → form notifications).

## Decisions & preferences
- **Static HTML, no framework.** Simplest to host and edit, with no build step.
- **Publish only `public/`.** Keeps handoff notes and skills off the public web. Keep
  it this way.
- **Domain stays registered at Squarespace.** Use Netlify's external-DNS records rather
  than transferring the domain or switching to Netlify DNS. The user wants the Squarespace
  domain to serve the Netlify site.
- **Quote-only pricing.** No prices on the site until the user decides otherwise.
- **Don't publish unverified claims.** Insurance, background checks, the guarantee,
  payment methods and hours must be confirmed by the user before launch.
- Design palette (CSS variables in `public/styles.css` `:root`): navy `#0f2a3d`, marsh
  green `#2f5d50`, sand `#f6efe3`, gold `#d9a441`. Fonts: Fraunces (headings) and Inter
  (body).
- Commits so far use author "Low Country Shine <noreply@lowcountryshinehomeservices.com>"
  via `git -c user.name=... -c user.email=...`.

## Waiting on the user
- Did the Netlify + Squarespace setup via Claude in Chrome finish? Get the
  `.netlify.app` URL, and check whether DNS and HTTPS are verified.
- Real business phone number.
- Real contact email, including whether a mailbox exists on the domain.
- Actual towns served.
- Final service list. The domain says "home services", so they may offer more than
  windows (pressure washing, gutters, etc.).
- Confirmation of these claims, or edits to them:
  - "Fully insured"
  - "Background-checked"
  - 48-hour streak-free guarantee
  - Payment methods: cash, check, card
  - Hours: Mon–Sat 8am–6pm
- Optional: logo, real job photos (before/after), customer reviews, an "about the owner"
  blurb, and a pricing decision.

## Next steps
1. Ask the user whether the Netlify and Squarespace setup is done. If not, help
   troubleshoot from their screenshots. Cloud sessions can't control their browser.
2. Once they give business details, replace every placeholder (list below), commit and
   push to `main`. Netlify auto-deploys.
3. Remove or adjust any claims the user doesn't confirm.
4. Add real photos and reviews when provided. Consider a gallery or testimonials
   section.
5. After launch:
   - Make sure Netlify form notifications go to the user's email.
   - Submit `sitemap.xml` to Google Search Console.
   - Suggest a Google Business Profile.

## Placeholders / known issues
- **Phone** (fake, 555 number). Three formats to replace:
  - Display `(843) 555-0123` and link `tel:+18435550123` in `public/index.html` lines
    ~54, 76, 245, 304 and in `public/thanks.html` line ~22
  - JSON-LD `+1-843-555-0123` in `public/index.html` line ~30
- **Email** `hello@lowcountryshinehomeservices.com` (no confirmed mailbox) in
  `public/index.html` lines ~31 (JSON-LD), 246 and 305.
- **Service area** (guessed Charleston-area towns):
  - JSON-LD `areaServed` in `public/index.html` line ~32
  - The "Proudly serving the Lowcountry" list in the `#area` section
  - The hero eyebrow "Lowcountry, SC"
- **Unconfirmed claims** in `public/index.html`:
  - Hero badges (~line 78–80)
  - "Why us" list (~174–177)
  - FAQ payment answer (~231)
  - Hours (~247)
- `og-image.png` is generated art, not a real photo, so regenerate it if the
  branding changes.
- Line numbers are approximate. Search with `grep -n "555-0123\|hello@" public/*.html`.

## Environment & access notes
- Work happens in Claude Code cloud sessions. The repo was attached with `add_repo`
  (push access) and cloned to `/home/user/lcs`. Push with
  `git -c push.negotiate=true push -u origin main`. A "push negotiation failed" warning
  is harmless.
- The `gh` CLI token in the container is invalid, so use git over the session proxy or
  the repo tools instead of `gh`.
- There's no Netlify API access (no token provided) and no Claude in Chrome or computer
  control in cloud sessions. No computer folders were connected. Netlify and
  Squarespace account steps are done by the user (or by Claude in Chrome on their
  machine).
- Deploy flow: push to `main` → Netlify auto-builds from `netlify.toml`
  (publish `public/`, no build command).
- Local preview: `python3 -m http.server 8080 --directory public`. Playwright and
  Chromium are pre-installed for screenshots.
- Expected Netlify DNS records for Squarespace: `A @ → 75.2.60.5` and
  `CNAME www → <site>.netlify.app`. Use whatever Netlify's UI shows if it differs.
  Delete the Squarespace default A and CNAME records, but keep any MX/TXT email
  records.

## Key files
- `public/index.html`: entire homepage, including the JSON-LD business info and the
  quote form.
- `public/styles.css`: all styles (design tokens in `:root`, responsive rules at the
  bottom).
- `public/script.js`: mobile menu, footer year, hides the floating CTA near the form.
- `public/thanks.html`, `public/404.html`: simple pages that share `styles.css`.
- `public/assets/`: `favicon.svg` (logo mark) and `og-image.png` (social share).
- `public/robots.txt`, `public/sitemap.xml`: SEO.
- `netlify.toml`: publish dir, headers, `/thanks` rewrite.
- `README.md`: owner-facing overview.
- `.claude/skills/session-handoff/SKILL.md`: this handoff skill.
