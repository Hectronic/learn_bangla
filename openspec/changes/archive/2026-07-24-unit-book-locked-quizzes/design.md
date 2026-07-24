## Context

We are aligning the interactive lesson quizzes and recommended chat simulations inside the Unit Book view with the active learning path progress, ensuring unreached/locked contents are disabled.

## Goals / Non-Goals

**Goals:**
- Calculate whether each lesson is locked/unlocked inside `openUnitAsBook()`'s loop.
- If a lesson is locked:
  - Render the `.book-chat-action-box` (chats) in a disabled state with a padlock `🔒` and disabled button.
  - Render the `.book-quiz-action-box` (quizzes) in a disabled state with a padlock `🔒`, locked text, and a disabled button.

**Non-Goals:**
- Do not affect the rendering of lesson headings, theory pages, or vocabulary tables (Héctor is still fully free to read all contents).

## Decisions

### 1. Active Progress Check inside Book
- **Rationale**: We will write a straightforward unlock check for each lesson inside the rendering loop in `openUnitAsBook()`:
  ```javascript
  let isLessonUnlocked = false;
  if (lesson.id === "leccion_00") {
      isLessonUnlocked = true;
  } else {
      const currentIndex = LECCIONES_DATA.findIndex(l => l.id === lesson.id);
      if (currentIndex > 0) {
          const prevLesson = LECCIONES_DATA[currentIndex - 1];
          if (userProgress.completedLessons.includes(prevLesson.id)) {
              isLessonUnlocked = true;
          }
      }
  }
  ```
  We will then use `isLessonUnlocked` to toggle HTML attributes (`disabled`), styles, text descriptions, and click triggers on both quizzes and chats.

## Risks / Trade-offs

*None*
