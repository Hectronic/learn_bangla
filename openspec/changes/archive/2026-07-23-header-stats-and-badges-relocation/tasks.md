## 1. HTML Relocation

- [x] 1.1 In `index.html`, add the `.header-user-stats-bar` block inside `<header class="main-header">`'s `.header-container` (between `.logo` and `.main-nav`). Put the elements with exact IDs `user-streak`, `user-xp`, and `user-badges` inside it.
- [x] 1.2 In `index.html`, locate `#aprendizaje-hub-screen` and completely delete the `.user-stats-panel` container and all its internal `.stat-card` children.

## 2. CSS Styling & Responsiveness

- [x] 2.1 In `style.css`, append styles for `.header-user-stats-bar`, `.header-stat-card`, `.header-stat-icon`, and `.header-stat-value` to create a sleek, compact top dashboard widget.
- [x] 2.2 In `style.css`, style `.header-badge-container` to render `.gold-badge-icon` as neat compact text pills and `.badge-placeholder` as subtle italicized text.
- [x] 2.3 In `style.css`'s `@media (max-width: 992px)` media query, enable wrapping on `.header-container { flex-wrap: wrap; }` and adjust `.header-user-stats-bar` to take full width `width: 100%; justify-content: center; margin-top: 0.5rem;` so it centers beautifully under the mobile navbar.

## 3. Verification and Testing

- [x] 3.1 Verify existing E2E assertions in `tests/e2e/learn_bangla.spec.js` or update them as needed. Since they check `#user-streak` and `#user-xp` visibility, verify that our relocated header stats remain fully readable by the browser.
- [x] 3.2 Run `npm run test:e2e` to verify that all 32 Playwright integration tests pass 100% cleanly.
