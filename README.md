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

## In-store music
`music.js` plays Dino Ringov's Mixcloud mixes back to back for dm stores.
- Loads the mix list from the Mixcloud API (no upload step: new mixes appear automatically)
- Style filter (Deep House / Minimal / Tech House), shuffle, skip, up-next list
- Skips uploads shorter than 20 min or longer than 4 h, and titles matching `EXCLUDE` in `music.js`
- **Store mode**: open `https://dm.ringovinc.com/?store` on the store device, tap once to start;
  full screen, keeps the screen awake, plays continuously

## Structure
```
index.html    # Main page
style.css     # Styles
script.js     # Interactivity
music.js      # In-store music player (Mixcloud)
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
