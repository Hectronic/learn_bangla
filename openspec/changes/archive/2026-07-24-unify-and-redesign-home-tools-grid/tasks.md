## 1. Unified Bento Layout (`index.html`)

- [x] 1.1 In `index.html` (under the welcome hero section, around line 215), completely delete both old section headers and grids (`.learning-methods-grid` and `.study-resources-grid`).
- [x] 1.2 Replace with a single header: "Práctica y Especialización Libre" (without emojis) and a single grid container `.home-tools-bento-grid`.
- [x] 1.3 In `.home-tools-bento-grid`, write the 7 card components (`.bento-card` or `.resource-card`) in order:
  - Card 1: Gimnasio de Números (`class="bento-card featured-gold"`)
  - Card 2: Gimnasio de Letras (`class="bento-card featured-green"`)
  - Card 3: El Alfabeto Bengalí (`class="bento-card hover-yellow"`)
  - Card 4: Vocabulario por Flashcards (`class="bento-card hover-red"`)
  - Card 5: Simulador de Chats (`class="bento-card hover-teal"`)
  - Card 6: Gramática de Supervivencia (`class="bento-card hover-purple"`)
  - Card 7: Cultura y Guías del País (`class="bento-card hover-green"`)
- [x] 1.4 Ensure all card titles, descriptions, and buttons are strictly free of raw emojis.

## 2. CSS Bento Grid Overhaul (`style.css`)

- [x] 2.1 In `style.css` (around line 550), delete old `.learning-methods-grid`, `.method-featured-card`, and `.study-resources-grid` style blocks completely.
- [x] 2.2 Create the `.home-tools-bento-grid` styling: `display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.5rem; margin-bottom: 3.5rem;`.
- [x] 2.3 Style the bento card widths using `grid-column` span queries:
  - `.featured-gold` and `.featured-green` (Row 1): `grid-column: span 6;` on desktop.
  - `.hover-yellow`, `.hover-red`, and `.hover-teal` (Row 2): `grid-column: span 4;` on desktop.
  - `.hover-purple` and `.hover-green` (Row 3): `grid-column: span 6;` on desktop.
- [x] 2.4 Style card layouts, badges (`.bento-card-badge`), icon wraps (`.bento-card-icon`), descriptions, hover elevations (`translateY(-5px)`), and themed color shadow glows.
- [x] 2.5 Ensure the bento grid scales fluidly down to tablet/mobile viewports inside `@media` media queries, auto-forcing `grid-column: span 12;` on smaller screens.

## 3. Verification and Testing

- [x] 3.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
