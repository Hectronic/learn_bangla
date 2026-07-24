## 1. HTML Layout Overhaul (`index.html`)

- [x] 1.1 In `index.html`, rewrite the inside of `.passport-card` to support multiple slide divisions (`.passport-slide`) and indicator dots (`.carousel-indicators`).
- [x] 1.2 Include 4 slides: General Info (existing), Geography/Sundarbans, History/Language Movement, and Culture/UNESCO Jamdani, complete with contextual action buttons pointing to corresponding tabs.

## 2. CSS Animation Styles (`style.css`)

- [x] 2.1 In `style.css`, update `.passport-card` to define a stable `min-height: 400px` (or fitting dimension) and vertical flexbox container layouts.
- [x] 2.2 Style `.passport-slide` (to transition elegantly via `.active` fade-ins) and `.carousel-indicators` (with dot items, hover transitions, and active highlights).

## 3. JavaScript Carousel Logic (`script.js`)

- [x] 3.1 In `script.js` (at the bottom of the book / welcome section), implement `startPassportCarousel()`.
- [x] 3.2 Ensure `startPassportCarousel` schedules a standard `setInterval` to cycle slides every 6 seconds and binds indicator dot click listeners to pause autoplay on interaction.
- [x] 3.3 Call `startPassportCarousel()` inside `initApp()` on initialization.

## 4. Verification and Testing

- [x] 4.1 Check existing E2E tests and run `npm run test:e2e` to verify all 32 Playwright tests pass 100% cleanly without any regressions.
