## 1. Implement In-Book Progression Locks

- [ ] 1.1 In `script.js`'s `openUnitAsBook(unitId)`, calculate `isLessonUnlocked` inside the lesson rendering loop.
- [ ] 1.2 In `openUnitAsBook()`, modify the recommended chat simulation container injection block so that if the lesson is locked, it renders in an attenuated, locked, disabled state (`.locked-dialogue-card`) with a disabled button.
- [ ] 1.3 In `openUnitAsBook()`, modify the quiz action box container injection block so that if the lesson is locked, it renders in an attenuated, locked, disabled state (`.locked-dialogue-card`) with a padlock `🔒`, locked instruction texts, and a disabled button.

## 2. Verification and Testing

- [ ] 2.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
