## 1. Hero Section Redesign & Mega CTA

- [x] 1.1 In `index.html`, rewrite `.hero-section` to a `.hero-redesigned` structure.
- [x] 1.2 Replace the standard "Iniciar Camino" button with a massive `.btn-mega-cta` element featuring subtitle text and glowing hover effects.
- [x] 1.3 Remove the "Camino de Aprendizaje" card from the `.learning-methods-grid` since it is now the primary hero CTA.

## 2. Passport Card Styling

- [x] 2.1 In `index.html`, update `.bangladesh-card` to `.passport-card`. Add a visual seal/stamp (`<div class="passport-seal"></div>`).
- [x] 2.2 In `style.css`, add the `.passport-card` styles to create a premium, dotted-border, official-looking asset.

## 3. Global Footer Integration

- [x] 3.1 In `index.html`, add `<footer class="site-footer">...</footer>` right after the `<main class="content-container">` closing tag. Include the `hectoralvarez.me` attribution link.
- [x] 3.2 In `style.css`, style `.site-footer` to be elegant, centered, and visually distinct (using soft colors, padding, and clean typography).

## 4. Verification and Testing

- [x] 4.1 Check `tests/e2e/learn_bangla.spec.js` (Test 1 "SPA: Navegación...") to ensure it clicks the new `.btn-mega-cta` instead of the old button class to enter the learning hub.
- [x] 4.2 Run `npm run test:e2e` to verify all 32 Playwright E2E tests pass 100% cleanly.
