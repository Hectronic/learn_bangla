## Why

Users who want a holistic review of a Unit currently have to click through individual lessons page-by-page. Offering an integrated "Leer Unidad Completa 📖" (Read entire Unit) feature allows continuous reading of all lessons within a Unit (theory and vocabulary table) like a textbook. Additionally, providing a comprehensive 25-question Global Final Exam selecting from all lessons, incorporating some challenging questions, and grading on a 0-10 scale delivers a complete, satisfying, and academically standard evaluation system.

## What Changes

- **Unit Textbook Mode ("Libro de la Unidad")**:
  - Add "📖 Leer Unidad 1" and "📖 Leer Unidad 2" buttons directly to the Unit Headers in the Roadmap tree.
  - Implement a dedicated continuous scrollable book screen (`#aprendizaje-libro-screen`) that displays all sequential lessons of the selected Unit.
  - For each lesson in the Unit, print its icon/badge, title, subtitle, all pages of theory, and its full vocabulary in an elegant table featuring interactive Google TTS audio buttons (`🔊`) for every word.
- **Global Final Course Exam**:
  - Add a special high-priority "EXAMEN FINAL GLOBAL 🎓" milestone node at the very bottom of the Roadmap tree, unlocked once all lessons are completed.
  - Implement a 25-question random quiz pool drawn from all 14 lessons, featuring a few advanced/difficult questions.
  - Calculate and display the final score out of 10 (e.g. `Nota final: 8.4/10`) on the results screen on completion.
  - Grant a unique "Insignia de Oro Global" (`insignia_oro_global`) upon passing with a grade of 7.0/10 (18 correct answers out of 25) or higher.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Modify the capability to include continuous-reading book mode for Units, a 25-question Global Final Exam, and a standard grading scale (0 to 10).

## Impact

- `index.html`:
  - Add `#aprendizaje-libro-screen` container for the Unit book view.
- `script.js`:
  - Update `updateRoadmapDOM()` to render "📖 Leer Unidad" buttons in the Unit headers, and render the final "EXAMEN FINAL GLOBAL 🎓" node at the bottom of the roadmap.
  - Implement `openUnitAsBook(unitId)` to compile and render all lessons of a Unit into a book format.
  - Implement `openGlobalFinalExam()` to generate a randomized 25-question exam with a mix of intermediate and advanced questions from all lessons.
  - Update `showQuizResults()` to calculate and display the grade out of 10 if a global exam was taken.
- `style.css`:
  - Add styles for the book viewer, book section layout, vocabulary lists, and footer actions.
