# Mahek · Mountain Ice landing page

Vite + React, with Motion (formerly Framer Motion) for scroll animation and React Three Fiber for the 3D bottle.

## Run it

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, cPanel, S3…). Paths are relative, so it also works from a sub-folder.

## Where to change things

| What | File |
|---|---|
| Price, MRP, offer end date, WhatsApp number, delivery line | `src/config.js` |
| Scroll story timing, bottle positions, sky colours | `src/story.js` |
| Story chapter text (hero, notes) | `src/components/ScrollStory.jsx` |
| Gifting / Unboxing / Heritage cards | `src/components/StackCards.jsx` |
| 3D bottle shape and materials | `src/three/Bottle.jsx` |
| Bottle label artwork | `src/three/labelTexture.js` |
| Colours, fonts, layout | `src/styles.css` |

Photos and videos are served from `assets/web/` (the original files stay in `assets/`).

## Page structure

1. **Scroll story**: the 3D bottle is pinned while five chapters play (intro, top notes, heart notes, base notes, final call to action). Mountains and ice cubes move at different depths (parallax), and the sky warms from ice to amber.
2. **Stacked cards**: Gifting, Unboxing, Heritage. Each card pins and stacks over the last (desktop); on phones they're a normal list.
3. Horizontal-parallax gallery, order form (sends the order to WhatsApp), FAQ, final call to action, footer.

Devices without WebGL get a photo instead of the 3D bottle.

Earlier static versions are kept in `versions/` for reference.
