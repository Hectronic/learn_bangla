## 1. CSS Readability & Hover Fixes

- [x] 1.1 In `style.css` (around line 4754), update the `.book-sidebar-link` text color to `#475569` (slate-600) to increase contrast.
- [x] 1.2 In `style.css` (around line 4772), modify `.book-sidebar-link:hover` to remove the `border-color` modification, ensuring the border stays completely transparent on hover and prevents 1-pixel jump line artifacts.

## 2. Verification and Testing

- [x] 2.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
