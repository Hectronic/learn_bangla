## 1. CSS Root & Double Sticky Layout Fix

- [x] 1.1 In `style.css` (around line 34), modify `html, body` to replace `overflow-x: hidden;` with `overflow-x: clip;` to fix the browser sticky descendant scroll container bug.
- [x] 1.2 In `style.css`, update `.lesson-header-bar` to implement the sticky Unit Book Header:
    - Set `position: sticky; top: 4.375rem; background: var(--bg-color); z-index: 50; transition: background var(--transition-fast);`.
- [x] 1.3 In `style.css`, update `.book-sidebar` (around line 4540) to change `top: 5rem;` to `top: 10.5rem;` to stack the vertical lesson menu sidebar directly beneath the sticky Unit Header on desktop.
- [x] 1.4 In `style.css`'s `@media (max-width: 768px)` media query, reset `.lesson-header-bar` to `position: static; background: transparent;` to bypass sticky stacking on mobile and maintain screen space.

## 2. Verification and Testing

- [x] 2.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly with zero regressions.
