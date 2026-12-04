# Low Country Shine — Website

Marketing site for **Low Country Shine** window cleaning, hosted on **GitHub Pages** at
https://lowcountryshinehomeservices.com. (It moved from Netlify in Dec 2026 after the
Netlify account was suspended.)

## How it works
- Plain HTML/CSS/JS. No build step, no dependencies.
- GitHub Pages publishes the `docs/` folder of `main` (Settings → Pages → "Deploy from
  a branch", `main` / `/docs`). Every push redeploys within a minute or two; check
  progress under the repo's *Actions* tab.
- The quote form posts to **Web3Forms**, which emails each request to the address the
  access key was created with (info@lowcountryshinehomeservices.com). The key is the
  `access_key` hidden field in `docs/index.html`.

## Files
Only the `docs/` folder is published to the web. Everything else in the repo
(README, Claude skills, handoff notes) stays private to the repo.

| File | Purpose |
|------|---------|
| `docs/index.html` | The home page (all sections) |
| `docs/styles.css` | All styling (colors are at the top under `:root`) |
| `docs/script.js` | Mobile menu and small interactions |
| `docs/thanks.html` | Page shown after someone submits the quote form |
| `docs/404.html` | "Page not found" page |
| `docs/assets/` | Logo/favicon and social share image |
| `docs/.nojekyll` | Tells GitHub Pages to serve files as-is |
| `netlify.toml` | Old Netlify settings, kept in case the site moves back |
| `.claude/skills/` | Claude Code skills for working on this repo |

## Preview locally
```bash
python3 -m http.server 8080 --directory docs
```
Then open http://localhost:8080.
