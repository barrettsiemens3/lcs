# Low Country Shine — Website

Marketing site for **Low Country Shine** window cleaning, hosted on Netlify at
https://lowcountryshinehomeservices.com.

## How it works
- Plain HTML/CSS/JS. No build step, no dependencies.
- Every push to `main` on GitHub triggers an automatic Netlify deploy.
- The quote form uses **Netlify Forms**. Submissions appear in Netlify under
  *Forms → quote*, and you can turn on email notifications there.

## Files
| File | Purpose |
|------|---------|
| `index.html` | The home page (all sections) |
| `styles.css` | All styling (colors are at the top under `:root`) |
| `script.js` | Mobile menu and small interactions |
| `thanks.html` | Page shown after someone submits the quote form |
| `404.html` | "Page not found" page |
| `assets/` | Logo/favicon and social share image |
| `netlify.toml` | Netlify settings |

## Preview locally
```bash
python3 -m http.server 8080
```
Then open http://localhost:8080.
