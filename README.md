# Taher Ali — Personal Website

A custom-built, responsive portfolio for [Taher Ali](https://github.com/taherali181). The site is a dependency-free static build designed for fast loading and simple deployment to GitHub Pages.

**Live site:** [taherali181.github.io](https://taherali181.github.io/)

## Local preview

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Structure

- `index.html` — content and semantic structure
- `styles.css` — responsive visual system and motion
- `script.js` — progressive reveals, pointer effects, signal canvas, and navigation
- `assets/` — favicon and social sharing artwork

## Deploy

The included GitHub Actions workflow publishes the site to GitHub Pages whenever `main` is updated. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
