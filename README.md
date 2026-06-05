# Vedant Wankhede — Portfolio

Dual-mode personal portfolio. **Marketeer Mode** shows outcomes and impact; **Developer Mode** shows technical depth as a fake VS Code IDE. The `</> Dev Mode` toggle in the top-right switches between them.

Static site, no build step. React + Babel from CDN.

## Structure
```
/             → redirects to /marketeer/
/marketeer/   → Marketeer Mode (warm cream + brutalist cards)
/developer/   → Developer Mode (dark IDE chrome)
```

## Files
**Marketeer (`marketeer/`)**
- `index.html` — entry point
- `MarketeerHero2.jsx` — hero, topbar, blobs, word-swap
- `MarketeerSections2.jsx` — metrics, pitch, campaigns, stack, film strip, footer
- `marketeer2.css` — standalone stylesheet
- `vedant-portrait.png` — portrait image

**Developer (`developer/`)**
- `index.html` — entry point
- `DevPanels2.jsx` — IDE chrome (title bar, explorer, editor, terminal, PR rail, status bar)
- `DevData2.jsx` — file contents, terminal sequences, PR data
- `DevArch2.jsx` — architecture canvas diagram
- `dev2.css` — dark-theme stylesheet

## Deploy on Vercel
Import repo → Framework: **Other** → leave Build/Output empty → Deploy.

Vercel serves `index.html` at `/`, which redirects into `/marketeer/`; the toggle then jumps to `/developer/`.
