## 1. CSS Animations and Styles

- [x] 1.1 Add `.confetti-particle` absolute positioning and animation styling to `style.css`.
- [x] 1.2 Add `@keyframes confetti-fall` in `style.css` to define the falling, rotating, and fading confetti path.
- [x] 1.3 Style `.results-summary` in `style.css` with `position: relative` and `overflow: hidden` to properly contain the falling particles.
- [x] 1.4 Add flexbox/grid responsive styling for `.results-actions-container` to beautifully align the dual buttons.

## 2. JavaScript Core Logic

- [x] 2.1 Update `playSynthSound(type)` in `script.js` to support the `'victory'` case with an arpeggiated, 4-note major chord using triangle-wave oscillators.
- [x] 2.2 Implement the helper function `triggerConfetti()` in `script.js` that generates 60 colorful falling DOM particles and auto-removes them on animation end.
- [x] 2.3 Update the `showQuizResults()` function in `script.js` to play the `'victory'` sound and call `triggerConfetti()` upon successfully passing.
- [x] 2.4 Update `showQuizResults()` to compute if there is a next sequential lesson in `LECCIONES_DATA` relative to `currentQuizLesson`.
- [x] 2.5 Refactor `showQuizResults()` to dynamically inject the action buttons:
    - **Success with Next Lesson**: Show "¡Siguiente Lección! 🚀" (triggers `saveProgress(); openLesson(nextId);`) and "Volver al Mapa 🗺️" (triggers `saveProgress(); showAprendizajeHub();`).
    - **Success with No Next Lesson**: Show only "Volver al Mapa 🗺️" along with a custom course completion message.
    - **Failure**: Show "Volver a Intentar 🔄" (triggers `startLessonQuiz()` or milestone exam retry) and "Volver al Mapa 🗺️" (triggers `showAprendizajeHub();`).

## 3. HTML Layout Update

- [x] 3.1 Update the action button area inside `#quiz-results-view` in `index.html` to replace the single static button with a dynamic results action container.

## 4. Verification and Automated Testing

- [x] 4.1 Update or add assertions in `tests/e2e/learn_bangla.spec.js` to verify that quiz completion displays the results screen, triggers confetti, and offers correct navigation buttons.
- [x] 4.2 Run `npm run test:e2e` to verify that all Playwright integration and E2E tests pass 100% cleanly without regressions.
