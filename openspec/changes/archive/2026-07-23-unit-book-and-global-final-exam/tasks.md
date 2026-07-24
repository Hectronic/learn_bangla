## 1. UI Layout & Styling

- [x] 1.1 Add `#aprendizaje-libro-screen` inside `index.html` as a dedicated full-width container for the Unit continuous-reading book mode.
- [x] 1.2 Add CSS rules in `style.css` for book layout: `.book-container`, `.book-lesson-section`, `.book-theory-page`, `.book-vocab-table` (with hover effects, clean spacing, and margins).

## 2. Unit Book Logic

- [x] 2.1 Implement `openUnitAsBook(unitId)` in `script.js` that compiles all lessons of the unit, injects continuous theory pages, formats all vocab cards into a single clean audio-supported list, and adds a return-to-map button.
- [x] 2.2 Modify `updateRoadmapDOM()` in `script.js` to add "📖 Leer Unidad 1 Completa" and "📖 Leer Unidad 2 Completa" buttons under the respective Unit headers.

## 3. Global Final Course Exam Logic

- [x] 3.1 Modify `updateRoadmapDOM()` to append an "EXAMEN FINAL GLOBAL 🎓" node at the bottom of the Roadmap tree (visible as completed, current, or blocked based on whether all 14 lessons are completed).
- [x] 3.2 Implement `openGlobalFinalExam()` in `script.js` that initializes a randomized pool of exactly 25 questions selected from all questionnaires of the 14 lessons.
- [x] 3.3 Update `showQuizResults()` in `script.js` to check if `isGlobalExamActive` is true. If so, calculate the final grade as `(quizAnswersCorrect / 25 * 10).toFixed(1)`, display it as `Nota final: X.Y/10`, and unlock the `insignia_oro_global` badge if the grade is >= 7.0/10.
- [x] 3.4 Update `updateUserStatsHeader()` or the badges container in `script.js` and `index.html` to support rendering the new Global Gold Medal Badge (`insignia_oro_global` represented as a graduation cap icon 🎓 or gold medal 🏅 with "Examen Global").

## 4. Verification and Testing

- [x] 4.1 Update or add E2E tests in `tests/e2e/learn_bangla.spec.js` to verify that unit book views open correctly and that the global final exam displays a grade out of 10 upon completion.
- [x] 4.2 Run `npm run test:e2e` to verify all tests pass 100% cleanly without regressions.
