## 1. CSS Compression Transitions (`style.css`)

- [x] 1.1 In `style.css`, add `transition: all 0.3s ease;` to `.lesson-header-bar` and `.book-lesson-header`.
- [x] 1.2 In `style.css`, add `transition: max-height 0.3s ease, opacity 0.3s ease, margin 0.3s ease; max-height: 50px; opacity: 1; overflow: hidden;` to `#libro-viewer-subtitle`.
- [x] 1.3 In `style.css`, create the `@media (min-width: 769px)` block. Inside it, define `.lesson-header-bar.is-stuck` to reduce padding, add a shadow, shrink the `#libro-viewer-title` font size, and set `#libro-viewer-subtitle` to `max-height: 0; opacity: 0; margin: 0;`.
- [x] 1.4 In `style.css`, inside the same media query, define `.book-lesson-header.is-stuck` to reduce padding, margins, and shrink the `h4` font size.

## 2. JavaScript Scroll Detection (`script.js`)

- [x] 2.1 In `script.js`'s `bookScrollListener`, add logic to check if the `.lesson-header-bar`'s `getBoundingClientRect().top` is `<= 70`. If true, add `.is-stuck`, else remove it.
- [x] 2.2 In `script.js`'s `bookScrollListener`, loop over all `.book-lesson-header` elements and check if their `getBoundingClientRect().top` is `<= 168`. If true, add `.is-stuck`, else remove it.

## 3. Verification and Testing

- [x] 3.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
