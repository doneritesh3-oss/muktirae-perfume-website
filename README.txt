VELORA — LUXURY 3D PERFUME WEBSITE (REDESIGN)

WHAT CHANGED
- Rebuilt the layout with a more premium editorial/luxury visual style.
- Your supplied vertical campaign video is displayed in a tall portrait frame so it is not stretched across the page.
- Fixed the Three.js module imports using an import map. This was the main reason the 3D model could fail to appear.
- Rebuilt the 3D perfume bottle with glass, perfume liquid, gold cap/collar and a floral-heart brand emblem on the front label.
- Added drag rotation, scroll zoom, auto-rotate and reset controls.
- Added a visible bottle preview underneath the 3D renderer as a fallback if WebGL/CDN loading fails.
- Responsive layout for mobile and desktop.

RUN ON WINDOWS / VS CODE
1. Extract this ZIP.
2. Open the extracted folder in VS Code (File > Open Folder).
3. Keep internet connected (Three.js and Google Fonts load from CDN).
4. Install the VS Code extension named Live Server if needed.
5. Right-click index.html > Open with Live Server.
6. Wait a few seconds for the 3D model to load. You should see “3D EXPERIENCE READY”.

IMPORTANT
- Do not open index.html by double-clicking; use Live Server or another local web server.
- The original uploaded campaign video is 720 x 1280 portrait video. The site preserves its aspect ratio; the website cannot invent extra resolution/detail that is not in the original clip.
- Product name, fragrance notes and ₹2,499 price are demo content.
- Add to Bag is a front-end demo only. No real checkout/payment/order processing is connected.
- A real payment gateway and inventory/order system need a secure backend.

BRANDING UPDATE
- The 3D bottle now displays the Muktirae logo artwork supplied by you.
- Logo asset: assets/muktirae-brand-mark.png
- Keep the assets folder beside index.html and script.js.

RESPONSIVE + FEATURE UPDATE
- Added dedicated layouts for small phones, larger phones, tablets and laptop/desktop widths.
- Added touch-friendly navigation menu and accessible expanded state.
- Added a fragrance mood finder with three interactive recommendations.
- Added 30 ml / 50 ml / 100 ml size selector with live demo pricing.
- Added wishlist toggle and demo shopping bag item counter.
- Muktirae supplied brand artwork remains on the 3D bottle texture.
- Test at several widths using browser DevTools device toolbar. Real-device testing is still recommended.
