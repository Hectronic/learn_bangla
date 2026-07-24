## 1. CSS Transitions & Highlights

- [x] 1.1 In `style.css`, update `.book-lesson-section` to define smooth transitions (`opacity 0.4s ease, transform 0.4s ease`), slightly dimming inactive adjacent lessons (`opacity: 0.65; transform: scale(0.995);`).
- [x] 1.2 In `style.css`, define `.book-lesson-section.active-reading` to highlight the active section at `opacity: 1; transform: scale(1);`.

## 2. Javascript Throttling & Focus Highlight

- [x] 2.1 In `script.js`, declare a persistent global variable `let lastActiveBookSectionId = null;` next to `bookScrollListener`.
- [x] 2.2 In `script.js`'s `openUnitAsBook()`, reset `lastActiveBookSectionId = null;` upon opening the book.
- [x] 2.3 Refactor `bookScrollListener` inside `openUnitAsBook()` to:
    - Increase viewport detection threshold offset to `250px`.
    - Enclose class toggling, sidebar highlight rendering, and `.scrollIntoView` alignments inside the state change guard: `if (activeId && activeId !== lastActiveBookSectionId)`.
    - Loop and toggle the `.active-reading` class on lesson sections when the active lesson changes, highlighting the current section and dimming inactive ones.

## 3. Verification and Testing

- [x] 3.1 Update E2E test `16` in `tests/e2e/learn_bangla.spec.js` to verify that opening the book viewer applies the `.active-reading` class to the first lesson section initially.
- [x] 3.2 Run `npm run test:e2e` to verify that all 32+ E2E tests pass 100% cleanly.
