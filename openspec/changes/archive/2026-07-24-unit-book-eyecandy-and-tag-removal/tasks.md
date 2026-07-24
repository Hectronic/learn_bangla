## 1. Redundant Tag Clean-up

- [x] 1.1 In `index.html`, locate and completely remove the `<span class="lesson-badge-category" id="libro-category-tag">📖 Libro de Unidad</span>` element.
- [x] 1.2 In `script.js`, within `openUnitAsBook(unitId)`, locate and delete the `const tagEl = document.getElementById("libro-category-tag");` selection line and all its conditional assignments (`tagEl.textContent = ...`).

## 2. Textbook Visual Upgrades (Eye-Candy)

- [x] 2.1 In `style.css`, update `.book-container` to include a deep smooth card shadow (`box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);`).
- [x] 2.2 In `style.css`, update `.book-sidebar` to use a slate background (`background: #f8fafc;`) and update `.book-sidebar-link` with padding transitions, transparent border, and primary-glowing active state (`linear-gradient`, `box-shadow`).
- [x] 2.3 In `style.css`, replace `.book-lesson-section`'s dashed border with an elegant, transparent-to-transparent linear-gradient bottom border. Keep last-child bottom border disabled.
- [x] 2.4 In `style.css`, style the `.book-vocab-table-wrapper` and `.book-vocab-table` cells with zebra striping, custom hover highlights, and modern round speaker buttons.

## 3. Verification and Testing

- [x] 3.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
