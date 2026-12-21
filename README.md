# dm.mk | Premium Products

A beautiful, responsive products web page for **dm.mk**, published via GitHub Pages on `dm.ringovinc.com`.

## Features
- Modern dark-theme UI with gradient accents
- Product grid with category filtering + search
- Quick-view product modal with add-to-cart
- Category browse section
- Newsletter & contact forms
- Fully responsive (mobile-friendly)
- Sticky header, smooth scroll, animated interactions

## Structure
```
index.html    # Main page
style.css     # Styles
script.js     # Interactivity
CNAME         # Custom domain: dm.ringovinc.com
```

## Deploy
1. Push to a GitHub repository.
2. Enable GitHub Pages (source: `gh-pages` branch or `main` / `docs`).
3. Add a CNAME DNS record for `dm.ringovinc.com` pointing to `<user>.github.io`.

## DNS
Add a CNAME record:
- Name: `dm`
- Value: `<your-github-username>.github.io`
- Type: CNAME

Then enable "Enforce HTTPS" in GitHub Pages settings once the domain is verified.
