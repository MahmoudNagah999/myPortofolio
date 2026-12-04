# Mahmoud Nagah, portfolio

Static site (HTML + CSS, no build step). Hosted on GitHub Pages.

## Structure
- `index.html` the whole page
- `css/style.css` all styles and design tokens (colors at the top of the file)
- `favicon.svg` red hanko icon
- `Imgs/` put `home_img.jpg` here (used as the social share image)
- `myCV/` put `Mahmoud_Nagah_cv.pdf` here (the CV buttons link to it; keep this exact casing)

## Run locally
Option 1: double-click `index.html`.
Option 2 (closer to GitHub Pages): from this folder run
`python -m http.server 8000` then open http://localhost:8000
(or `npx serve`). Laravel Herd also serves a plain folder if you add it as a site.

## Deploy
Copy the files into the `myPortofolio` repo (keep your existing `Imgs/` and `myCV/`), then:
`git add . && git commit -m "Redesign portfolio" && git push`
