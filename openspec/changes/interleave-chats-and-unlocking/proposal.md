## Why

Currently, interactive chat simulations (Conversaciones) are disconnected from the primary Learning Hub progression, located in a separate global tab where they are all accessible from the beginning. To improve the pedagogical flow, we need to interleave these chats directly into the relevant lessons. Furthermore, by locking the conversations tab until their prerequisite lessons or units are reached, we provide a sense of progression and ensure users aren't overwhelmed with advanced dialogue before they have learned the foundational vocabulary.

## What Changes

- **In-Lesson Chat Integration**:
  - Introduce a static mapping that associates specific conversation IDs with their corresponding lesson IDs (e.g., `leccion_01` -> `saludos`, `leccion_07` -> `rickshaw`, `leccion_06` -> `restaurante`).
  - Render an interactive "💬 Practicar Conversación" button/box directly inside the Unit Book and Lesson Viewer sections for lessons that feature an associated dialogue.
- **Progressive Chat Unlocking**:
  - Implement an `unlockCondition` for each conversation in the global Conversaciones tab. A conversation is only playable if its associated lesson (or prior unit) has been completed or unlocked.
  - Visually differentiate locked chats in the `conversaciones` grid with a padlock icon 🔒 and disabled interaction, indicating they will unlock as the user progresses through the Roadmap.
- **Data Externalization of Conversations (Optional/Recommended)**:
  - Migrate `CONVERSATIONS_DATA` into the `data/` folder alongside `course_data.json` for cleaner script architecture, fetching it asynchronously during `initApp()`.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `conversations`: Add progressive unlocking logic to the conversation simulator grid.
- `learning_path`: Add embedded links to relevant conversational chat simulations directly into corresponding lessons in the Unit Book and viewer.

## Impact

- `data/conversations_data.json` (New File):
  - Will house the extracted `CONVERSATIONS_DATA` array.
- `script.js`:
  - Fetch `conversations_data.json` during initialization.
  - Refactor `renderAllConversations()` to evaluate unlocking logic based on `userProgress.completedLessons`.
  - Add contextual chat link boxes inside `openUnitAsBook` and `openLesson` for mapped lessons.
- `style.css`:
  - Add `.locked-dialogue-card` styles for disabled/locked chat cards in the global grid.
  - Add `.book-chat-action-box` styles for the embedded lesson buttons.
