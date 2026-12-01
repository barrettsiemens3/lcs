# Low Country Shine — Website

Marketing site for **Low Country Shine** window cleaning, hosted on Netlify at
https://lowcountryshinehomeservices.com.

## How it works
- Plain HTML/CSS/JS. No build step, no dependencies.
- Every push to `main` on GitHub triggers an automatic Netlify deploy.
- The quote form uses **Netlify Forms**. Submissions appear in Netlify under
  *Forms → quote*, and you can turn on email notifications there.

## Files
Only the `public/` folder is published to the web. Everything else in the repo
(README, Claude skills, handoff notes) stays private to the repo.

| File | Purpose |
|------|---------|
| `public/index.html` | The home page (all sections) |
| `public/styles.css` | All styling (colors are at the top under `:root`) |
| `public/script.js` | Mobile menu and small interactions |
| `public/thanks.html` | Page shown after someone submits the quote form |
| `public/404.html` | "Page not found" page |
| `public/assets/` | Logo/favicon and social share image |
| `netlify.toml` | Netlify settings (publishes `public/`) |
| `.claude/skills/` | Claude Code skills for working on this repo |

## Preview locally
```bash
python3 -m http.server 8080 --directory public
```
Then open http://localhost:8080.
