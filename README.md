# Ebbcard website

Static landing page for Ebbcard (development codename QuiCard), served by GitHub Pages at https://ebbcard.com.

- Plain HTML + CSS, no build step, no backend. Edit `index.html` and push to `main`.
- `CNAME` holds the custom domain; keep it, or Pages drops the domain on the next deploy.
- This repo is cloned into `web/` of the main app repo, which git-ignores it. The two repos are independent.
- Commits here use the GitHub noreply address (set in this repo's local git config, never `--global`).

Preview locally: `python3 -m http.server 8000` in this directory.
