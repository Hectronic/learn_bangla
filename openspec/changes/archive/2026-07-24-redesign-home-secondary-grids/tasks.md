## 1. HTML Layout Upgrades (`index.html`)

- [x] 1.1 In `index.html` (under `.study-resources-grid`, around line 245), add the contextual hover classes to the `resource-card` elements:
    - Card 1 (El Alfabeto): change to `<div class="resource-card hover-yellow" onclick="switchTab('alfabeto')">`
    - Card 2 (Vocabulario): change to `<div class="resource-card hover-red" onclick="switchTab('vocabulario')">`
    - Card 3 (Simulador): change to `<div class="resource-card hover-teal" onclick="switchTab('conversaciones')">`
    - Card 4 (Gramática): change to `<div class="resource-card hover-purple" onclick="switchTab('gramatica')">`
    - Card 5 (Cultura): change to `<div class="resource-card hover-green" onclick="switchTab('cultura')">`

## 2. CSS Styles Overhaul (`style.css`)

- [x] 2.1 In `style.css` (around line 550), update the active gyms `.learning-methods-grid` and `.method-featured-card` elements. Add specific hover glows (gold shadow for Numbers, green shadow for Letters) and transition curves.
- [x] 2.2 In `style.css` (around line 656), change `.study-resources-grid`'s column definition to fully responsive: `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`.
- [x] 2.3 In `style.css`, add the contextual hover styles for each resource card type (`.hover-yellow:hover`, `.hover-teal:hover`, etc.) setting matching `border-color` and `box-shadow` glows.
- [x] 2.4 In `style.css` (around line 711), style the `.quiz-preview-card` to match the polished dark theme, and style its header badge to look like a gold/white retro stamp.

## 3. Verification and Testing

- [x] 3.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
