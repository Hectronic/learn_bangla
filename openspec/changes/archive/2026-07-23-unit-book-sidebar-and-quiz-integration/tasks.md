## 1. UI Layout & Sidebar Markup

- [x] 1.1 In `index.html`, refactor `#aprendizaje-libro-screen`'s `.book-container` block to incorporate a two-column `.book-layout-wrapper` layout, adding `<aside id="libro-sidebar" class="book-sidebar"></aside>` alongside `<div id="libro-scroll-content" class="book-content"></div>`.
- [x] 1.2 In `style.css`, add layout and visual styles for:
    - `.book-layout-wrapper` (grid with 240px sidebar and 1fr content column, maximum height 75vh).
    - `.book-sidebar` (sticky, scrolling sidebar layout with subtle shadows).
    - `.book-sidebar-link` (link styles with hover transition and primary-colored `.active` highlight).
    - `.book-quiz-action-box` (flex container, rounded cards, custom buttons).
    - `.book-featured-ficha-box` (accent cards with custom icon 📇 and ver-ficha secondary button).

## 2. Core Progress Tracking & Helpers

- [x] 2.1 In `script.js`'s `initializeProgress()`, verify and instantiate `userProgress.bestScores = userProgress.bestScores || {}`.
- [x] 2.2 In `script.js`'s `showQuizResults()`, record the score in `userProgress.bestScores` for the completed lesson: `userProgress.bestScores[lessonId] = Math.max(userProgress.bestScores[lessonId] || 0, quizAnswersCorrect)`.
- [x] 2.3 Implement `startQuizFromBook(lessonId)` helper in `script.js` that sets `currentLessonInViewer` to the target lesson and triggers `startLessonQuiz()`.

## 3. Dynamic Book Generation Enhancements

- [x] 3.1 Define `LESSON_FEATURED_FICHAS` static mapping constant inside `script.js`.
- [x] 3.2 Refactor `openUnitAsBook(unitId)` to dynamically populate `#libro-sidebar` with buttons referencing the unit's lessons. Implement a click-to-scroll handler on links to smooth-scroll `.book-content` to matching section IDs.
- [x] 3.3 Add scroll synchronization inside `openUnitAsBook(unitId)` that listens to the `.book-content` element, detects which lesson section is currently closest to the viewing viewport, and highlights its corresponding sidebar link.
- [x] 3.4 Update `openUnitAsBook(unitId)` to render inside each lesson section:
    - An action box `.book-quiz-action-box` displaying the quiz completion check, the highest score achieved out of the total questionnaire length, and a button to *"📝 Hacer Cuestionario"*.
    - A context box `.book-featured-ficha-box` displaying the recommended cheat sheet with a direct *"📖 Ver Ficha"* shortcut.

## 4. Verification and Automated Testing

- [x] 4.1 Update E2E test `16` in `tests/e2e/learn_bangla.spec.js` to assert that the sidebar and quiz buttons exist and work inside the Book viewer.
- [x] 4.2 Run `npm run test:e2e` to verify all 32+ E2E tests pass 100% cleanly without regressions.
