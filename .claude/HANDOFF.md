# Session Handoff
_Last updated: 2026-12-04 (moved hosting from Netlify to GitHub Pages)_

## Project
Marketing website for **Low Country Shine**, a residential window cleaning business in
the South Carolina Lowcountry. It's a plain static site (HTML/CSS/JS, no build step, no
dependencies) in GitHub repo `barrettsiemens3/lcs`, to be hosted on **Netlify** with
auto-deploy from `main`. The domain `lowcountryshinehomeservices.com` is registered at
**Squarespace** and should point to Netlify (the domain stays at Squarespace; only DNS
records change).

## Current status
- **Netlify account suspended (found 2026-12-04).** The site `lcs-hpbh` went 404 and the
  user can't log in. User may appeal to Netlify support; we moved hosting anyway.
- **Moving to GitHub Pages.** The site folder was renamed `docs/` → `docs/` so Pages can
  publish `main` / `/docs` with no workflow. (A workflow push was rejected: the Keychain
  token lacks the `workflow` scope.) `docs/.nojekyll` skips Jekyll. The repo
  `barrettsiemens3/lcs` is public, so Pages is free.
- User still needs to: (1) repo Settings → Pages → Source "Deploy from a branch", `main` / `/docs`, custom domain
  `lowcountryshinehomeservices.com`, Enforce HTTPS; (2) Squarespace DNS: replace
  `A @ → 75.2.60.5` with GitHub's four A records (185.199.108.153, .109.153, .110.153,
  .111.153) and set `CNAME www → barrettsiemens3.github.io`; (3) get a Web3Forms access
  key for info@lowcountryshinehomeservices.com and put it in the form's `access_key`
  field (placeholder `YOUR_WEB3FORMS_ACCESS_KEY` until then; the form shows a
  "call or email us" message if sending fails).
- Quote form now uses **Web3Forms** (JS fetch in `script.js` joins the service checkboxes
  into one line, then goes to `/thanks`). Netlify Forms is gone.
- GitHub Pages can't send the custom security headers from `netlify.toml`; accepted.
- Domain email is on Google Workspace (MX → aspmx.l.google.com). Keep those records.
- Pushing from the user's Mac works: GitHub credentials are stored in the macOS Keychain
  (HTTPS remote). `gh` and `node` are not installed.

## Done this session
- 2026-12-01: Added the user's logo (lighthouse / sun / palmetto badge, navy on cream):
  - `assets/logo.webp` + `logo.png` (navy, transparent), `logo-cream.webp` (footer),
    `logo-sm.webp` (header), palmetto + crescent icons (`favicon-32.png`,
    `apple-touch-icon.png`, `icon-512.png`). Old `favicon.svg` removed.
  - Hero now shows the logo in a sand arch badge (hidden under 960px). Thanks/404 pages
    show the logo. New `og-image.png` uses the logo.
  - The source image was a 1024px webp with cream paper background; cutouts were made
    with Pillow by mapping luminance to alpha.
- Replaced placeholders: phone (559) 217-2330, email info@lowcountryshinehomeservices.com,
  towns Bluffton and Hilton Head Island, hours Mon–Fri 8am–5pm, payment cash / check /
  Venmo / Zelle. JSON-LD has logo, openingHours and paymentAccepted.
- Services are now: exterior windows (main service), interior windows, pressure
  washing, soft washing, gutter cleaning, solar panel cleaning. Quote form checkboxes match.
- Removed unconfirmed claims: fully insured, background-checked, 48-hour streak
  guarantee, credit cards, "satisfaction guaranteed", "payment due on completion".
- Earlier: built the MVP site, Netlify Forms quote form, SEO basics, `netlify.toml`,
  publish-only-`public/` (now `docs/`), and the `session-handoff` skill.

## Decisions & preferences
- **Static HTML, no framework.** Simplest to host and edit, with no build step.
- **Publish only `docs/`** (was `docs/` until 2026-12-04). Keeps handoff notes and skills off the public web. Keep
  it this way.
- **Domain stays registered at Squarespace.** Use Netlify's external-DNS records rather
  than transferring the domain or switching to Netlify DNS. The user wants the Squarespace
  domain to serve the Netlify site.
- **Quote-only pricing.** No prices on the site until the user decides otherwise.
- **Don't publish unverified claims.** Insurance, background checks, the guarantee,
  payment methods and hours must be confirmed by the user before launch.
- **Design (revamped 2026-12-01):** premium, modern, quietly patriotic. Navy, white and a touch
  of gold only (the old sand and marsh green are gone). Tokens are in `docs/styles.css` `:root`:
  navy `#081a33` / `#0c2546` / `#12325c`, gold `#c9a24c` (gradient `#f0d896 → #a8812f`), mist
  `#f4f6fa`. Fonts: Instrument Serif (display, italic gold accents) + Manrope (body/UI).
  Patriotic motifs are abstract: a star-field "canton" and faint stripes in the hero, the
  standard section, town cards and footer, plus 5-point gold stars. No red.
  - Signature interaction: the hero "glass" is a canvas of salt/pollen haze over the white
    logo. Mouse hover (or touch drag) wipes it, with an auto demo swipe on first view. At 50%
    clean it fades out and shows a "Fog it up again" button.
  - Sections: top bar, glass header, hero, services marquee, bento services (windows
    featured), "Pride you can see through" standard, 3 steps, town cards, FAQ, navy quote
    section with chip checkboxes, striped footer.
  - Footer motto "Proudly local. Proudly American." was added as brand voice. Remove it if the
    user objects.
- Commits so far use author "Low Country Shine <noreply@lowcountryshinehomeservices.com>"
  via `git -c user.name=... -c user.email=...`.

## Waiting on the user
- Confirm Netlify form notifications go to info@lowcountryshinehomeservices.com.
- Claims the user did not confirm were removed. Re-add any that are true: insured,
  background-checked, streak guarantee, satisfaction guarantee.
- Optional: real job photos (before/after), customer reviews, an "about the owner"
  blurb, a pricing decision.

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
- No placeholders left. Check with
  `grep -rn "555\|843\|hello@\|Charleston" docs`.
- The logo reads "Window Cleaning" while the site also offers pressure/soft washing,
  gutters and solar. That's fine since windows are the main service.
- The phone number has a 559 (California) area code. The user supplied it, so it's correct.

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
  (publish `docs/`, no build command).
- Local preview: `python3 -m http.server 8080 --directory docs`. Playwright and
  Chromium are pre-installed for screenshots.
- Expected Netlify DNS records for Squarespace: `A @ → 75.2.60.5` and
  `CNAME www → <site>.netlify.app`. Use whatever Netlify's UI shows if it differs.
  Delete the Squarespace default A and CNAME records, but keep any MX/TXT email
  records.

## Key files
- `docs/index.html`: entire homepage, including the JSON-LD business info and the
  quote form.
- `docs/styles.css`: all styles (design tokens in `:root`, responsive rules at the
  bottom).
- `docs/script.js`: mobile menu, footer year, hides the floating CTA near the form.
- `docs/thanks.html`, `docs/404.html`: simple pages that share `styles.css`.
- `docs/assets/`: `favicon.svg` (logo mark) and `og-image.png` (social share).
- `docs/robots.txt`, `docs/sitemap.xml`: SEO.
- `netlify.toml`: publish dir, headers, `/thanks` rewrite.
- `README.md`: owner-facing overview.
- `.claude/skills/session-handoff/SKILL.md`: this handoff skill.
