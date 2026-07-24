## Context

The application is a Single Page Application (SPA). To enhance the pedagogical utility of the course, we will implement two key features: a continuous reading book mode for entire Units, and a 25-question Global Course Final Exam graded out of 10.

## Goals / Non-Goals

**Goals:**
- Design and integrate the Unit Book Screen (`#aprendizaje-libro-screen`) that loads and formats all lessons in a Unit for scrollable continuous reading (including theory sections and sound-enabled vocabulary tables).
- Add buttons to "📖 Leer Unidad 1" and "📖 Leer Unidad 2" in the Unit Banners of the learning roadmap.
- Add an "EXAMEN FINAL GLOBAL 🎓" node at the end of the Roadmap tree, unlocked once all lessons are completed.
- Compile a random 25-question final exam from all available questionnaires in the curriculum.
- Calculate and display final grades on a standard 0 to 10 scale for this specific exam.
- Allow unlocking the "Insignia de Oro Global" (insignia_oro_global) upon passing with a grade of 7.0/10 or higher.

**Non-Goals:**
- Do not affect the individual lesson-by-page rendering or individual quizzes.
- Do not require any server-side state or DB (keep it in localStorage and local JS logic).

## Decisions

### 1. Scrollable Continuous Unit Book View
- **Rationale**: A new DOM container `#aprendizaje-libro-screen` will be created. Selecting a Unit will invoke `openUnitAsBook(unitId)`, which filters lessons by `lesson.unidad === unitId`, maps their theory pages as vertical sections, and dynamically formats their vocabulary lists as interactive tables. Each vocabulary row features a small speaker icon `🔊` linked to the existing `playBengaliAudio(phonetic)` TTS player.
- **Alternatives Considered**: Modifying `#aprendizaje-viewer-screen` to support book mode. That screen is specialized for a split theory/vocab column with multi-page navigation. It is cleaner and more robust to have a dedicated continuous book view, avoiding side effects or complex conditionals.

### 2. Global 25-Question Quiz Pool
- **Rationale**: We will flatten all questionnaire items from `LECCIONES_DATA` into a single array (`LECCIONES_DATA.flatMap(l => l.cuestionario || [])`). We will shuffle this array using a standard random sorter and slice the first 25 items to present them to the user. This naturally pulls questions from the entire curriculum, including more advanced grammatical and historical topics from late lessons, fulfilling the "some harder questions" requirement.
- **Alternatives Considered**: Pre-defining a static set of 25 final exam questions. A randomized pool ensures high replayability and keeps training fresh.

### 3. Grading out of 10
- **Rationale**: Introduce a global flag `isGlobalExamActive`. When `showQuizResults()` is called, if `isGlobalExamActive` is true, we compute `const grade = ((quizAnswersCorrect / 25) * 10).toFixed(1)`. We display it prominently on the results screen. A grade of 7.0/10 (18 correct out of 25) or higher is required to unlock the global badge.

## Risks / Trade-offs

- **[Risk 1] Layout Overflow on Long Text**: A single page loading 7 lessons' worth of HTML could overflow.
  - *Mitigation*: Enable smooth scrolling and container vertical overflow (`overflow-y: auto`) on the `.book-content` container with elegant borders and textbook-like styling.
