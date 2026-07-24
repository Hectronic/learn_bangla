## Context

To enhance the "Unit Book" feature, we will refine its layout and structure. We will implement a responsive two-column grid inside `#aprendizaje-libro-screen`, adding a sticky lateral sidebar menu. We will also integrate quiz progress tracking (highest score achieved) and contextual cheat sheet links inside each textbook section.

## Goals / Non-Goals

**Goals:**
- Design a sticky, beautiful sidebar (`.book-sidebar`) with smooth-scroll jumping links to each lesson section.
- Implement an active link tracker that highlights the current lesson in the sidebar as the user scrolls through the content.
- Initialize `userProgress.bestScores` in `localStorage` to track the best score/grade achieved for each lesson's quiz.
- Render a dedicated box at the end of each lesson section inside the book showing the quiz status, best score, and a direct click-to-start link.
- Render a recommendation reference box inside each lesson linking contextually to a specific cheat sheet category.

**Non-Goals:**
- Do not affect other sections of the app (such as the main hub or separate flashcard page).

## Decisions

### 1. Two-Column Textbook Layout with Sticky Sidebar
- **Rationale**: Refactor `#aprendizaje-libro-screen` in `index.html` to contain:
  ```html
  <div class="book-container">
      <div class="book-layout-wrapper">
          <aside class="book-sidebar" id="libro-sidebar"></aside>
          <div class="book-content" id="libro-scroll-content"></div>
      </div>
  </div>
  ```
  `.book-layout-wrapper` uses `display: grid; grid-template-columns: 240px 1fr;`. On screens smaller than 768px, it collapses to a single column (`grid-template-columns: 1fr;`) and hides/reposition the sidebar to keep mobile viewing uncluttered and clean.
- **Scroll Tracking**: In `openUnitAsBook()`, we will attach a scroll listener on `.book-content` (which holds the vertical scroll). We will measure the scroll positions of each `.book-lesson-section` relative to the scroll container's top, and add `.active` class to the corresponding sidebar link that is currently inside the viewing viewport, providing real-time feedback.

### 2. High Score Tracking in LocalStorage
- **Rationale**: Expand `userProgress` with an object `bestScores`. In `initializeProgress()`, default it to `{}` if not present. Inside `showQuizResults()`, record the score:
  ```javascript
  if (!userProgress.bestScores) userProgress.bestScores = {};
  const currentId = currentQuizLesson ? currentQuizLesson.id : null;
  if (currentId) {
      userProgress.bestScores[currentId] = Math.max(userProgress.bestScores[currentId] || 0, quizAnswersCorrect);
  }
  ```
- **Book Display**: Inside `openUnitAsBook()`, read `userProgress.bestScores[lesson.id]`. If completed, show `Mejor nota: X/Y`.

### 3. Contextual Featured Reference Mapping
- **Rationale**: Define a static mapper `LESSON_FEATURED_FICHAS` matching each lesson ID to its corresponding sheet ID (e.g., Lesson 2 -> `pronombres`, Lesson 3 -> `interrogativos`). A small card is injected under each lesson with a "Ver Ficha" button calling `openQuickCheatSheets(featuredId)`.

## Risks / Trade-offs

- **[Risk 1] Scroll Listener Performance**: Frequent scroll events could trigger heavy layout recalcs and lag.
  - *Mitigation*: Use a lightweight position checking calculation with very low overhead, or throttle the scroll event handler, so it performs beautifully on all devices.
