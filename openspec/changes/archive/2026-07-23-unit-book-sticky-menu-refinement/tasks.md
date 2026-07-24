## 1. CSS Sticky Adjustments (Desktop & Mobile)

- [x] 1.1 In `style.css`, change `.book-sidebar`'s sticky top offset on desktop from `7.5rem` to `5rem` to reduce vertical gaps under the site header.
- [x] 1.2 In `style.css`'s `@media (max-width: 768px)` media query, refactor `.book-sidebar` to display as a sticky horizontal swiping strip:
    - Set `display: flex; flex-direction: row; gap: 0.5rem; overflow-x: auto; position: sticky; top: 3.75rem; z-index: 90; background: var(--card-bg); border-bottom: 1px solid var(--border-color); padding: 0.75rem 1rem; border-right: none; max-height: none; height: auto;`.
- [x] 1.3 In `style.css`'s `@media (max-width: 768px)` media query, hide `.book-sidebar-title` (`display: none;`) and update `.book-sidebar-link` to `width: auto; flex-shrink: 0; padding: 0.5rem 0.75rem; font-size: 0.8rem;` so they form a beautiful swipeable pill bar.

## 2. Verification and Testing

- [x] 2.1 Update E2E test `16` in `tests/e2e/learn_bangla.spec.js` to assert that on mobile, the `.book-sidebar` horizontal bar is visible and clickable (instead of checking that the sidebar is hidden).
- [x] 2.2 Run `npm run test:e2e` to verify all 32+ E2E tests pass 100% cleanly without regressions.
