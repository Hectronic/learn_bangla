## 1. Externalize Conversation Data

- [ ] 1.1 Create a temporary script `extract_chats.cjs` to extract `CONVERSATIONS_DATA` from `script.js` and save it to `data/conversations_data.json`.
- [ ] 1.2 Modify `data/conversations_data.json` to add an `unlockLessonId` to each conversation object according to the mapping (e.g., `saludos` -> `leccion_01`, `comprar_agua` -> `leccion_05`).
- [ ] 1.3 In `script.js`, delete the hardcoded `CONVERSATIONS_DATA` array and initialize `let CONVERSATIONS_DATA = [];`.
- [ ] 1.4 Update the async `initApp()` in `script.js` to also fetch `data/conversations_data.json` alongside `course_data.json` and assign it to `CONVERSATIONS_DATA`. Update `tests.html` fixture to await this fetch too.

## 2. Dynamic Progressive Unlocking

- [ ] 2.1 In `script.js`, modify `renderAllConversations()` to evaluate the `unlockLessonId` for each chat. If locked, render it with `class="dialogue-topic-card locked"` and a padlock icon. If unlocked, render normally.
- [ ] 2.2 Add `launchDialogueById(id)` helper function to `script.js` to find the array index from the ID and call `launchDialogue(index)`.

## 3. In-Lesson Injection & Styling

- [ ] 3.1 In `script.js`, within `openUnitAsBook(unitId)` and `openLesson(lessonId)`, check if the current lesson ID matches any conversation's `unlockLessonId`. If a match is found, append an action box `.book-chat-action-box` pointing to `launchDialogueById(chat.id)`.
- [ ] 3.2 In `style.css`, create the rules for `.locked`, including pointer-events disabling, reduced opacity, and grayscale. Add `.book-chat-action-box` styling (similar to Fichas shortcut).

## 4. Verification and Testing

- [ ] 4.1 Check `tests/e2e/learn_bangla.spec.js` and ensure that opening conversations or navigating between tabs still passes, adjusting any tests if they attempt to click a locked conversation card.
- [ ] 4.2 Run `npm run test:e2e` to verify all 32 Playwright E2E tests pass 100% cleanly.
