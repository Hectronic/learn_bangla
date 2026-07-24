## 1. CSS Realignment & Stacking Context Resolution (`style.css`)

- [x] 1.1 In `style.css` (around line 4509), update `.book-lesson-section` and `.book-lesson-section.active-reading` to completely remove the `transform: scale(...)` rules, preserving only the `opacity` transition for focus reading.
- [x] 1.2 In `style.css`, modify `.lesson-header-bar` (around line 2580) to remove `position: sticky;`, `top`, and set `background: transparent;`, making it scroll statically on desktop.
- [x] 1.3 In `style.css` (around line 4727), change the `.book-sidebar` desktop `top` sticky offset back to `5rem;` and revert its vertical scroll viewport container constraint height to `max-height: calc(100vh - 8rem);`.
- [x] 1.4 In `style.css` (around line 4527), change the `.book-lesson-header` desktop `top` sticky offset back to `5rem;` so it sits flush directly beneath the main sticky navbar.

## 2. JavaScript Scroll Re-calibration (`script.js`)

- [x] 2.1 In `script.js`'s `bookScrollListener`, update the active lesson detection loop to check `rect.top <= 120` (to align with the new `5rem` / 80px sticky top offset).
- [x] 2.2 In `script.js`'s `bookScrollListener`, update the `.book-lesson-header` `.is-stuck` toggler calculation to check `getBoundingClientRect().top <= 81`.

## 3. Verification and Testing

- [x] 3.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
