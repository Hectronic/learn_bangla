## Why

While the continuous Unit Book mode acts as a "free-reading" or reference textbook allowing Héctor to study any content at their own pace, the interactive quizzes and simulated chats within each lesson section must adhere to the gamified progression rules. Allowing users to take advanced quizzes or play locked chats without completing their prerequisites breaks the learning flow. Therefore, quizzes and chats for lessons that are currently locked on the visual Roadmap tree must also appear and behave as locked inside the Unit Book.

## What Changes

- **Locked Quizzes inside Unit Book**:
  - Evaluate each lesson's locked/unlocked state within `openUnitAsBook()`.
  - If a lesson is currently locked in the progress system (i.e. it is not Lesson 0, and the previous lesson is not completed), render the quiz action box in a disabled `.locked-dialogue-card` state.
  - Disable the *"📝 Hacer Cuestionario"* button (style as locked, add `disabled` attribute) and display a locked text indicator (e.g., `🔒 Bloqueado (Completa la lección anterior)`).
- **Locked Chats inside Unit Book**:
  - Apply the same locked/unlocked validation to the recommended conversation box (`.book-chat-action-box`) inside locked lessons.
  - If the lesson is locked, display the chat shortcut card in an attenuated locked state with a padlock `🔒` and a disabled button.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Ensure that lesson quizzes and recommended chat simulations mapped within the continuous Unit Book screen respect progression rules, rendering as locked/disabled if their prerequisite roadmap lessons are incomplete.

## Impact

- `script.js`:
  - Update `openUnitAsBook(unitId)` to calculate `isLessonUnlocked` for each lesson in the loop.
  - Modify the HTML injection blocks of both the recommended chat box and the quiz action box to dynamically lock elements if `isLessonUnlocked` evaluates to `false`.
