## Context

We are tightly integrating the interactive "Conversaciones" feature into the core learning progression. Instead of giving users access to all advanced dialogues from day one, we will interleave them into the curriculum. Lessons will feature direct links to their matching dialogues, and the global dialogue grid will lock unreached content.

## Goals / Non-Goals

**Goals:**
- Create a `LESSON_FEATURED_CHATS` mapping object matching lesson IDs to chat IDs.
- Render a `.book-chat-action-box` inside mapped lessons in both `openUnitAsBook` and `openLesson`.
- Add an `unlockRequirement` (a lesson ID string) property to objects in `CONVERSATIONS_DATA`.
- Update `renderAllConversations()` to visually lock (opacity, padlock icon, non-clickable) conversations whose `unlockRequirement` lesson is not yet completed in `userProgress.completedLessons` (or not the current active lesson).
- Externalize `CONVERSATIONS_DATA` to `data/conversations_data.json` alongside `course_data.json` to keep the code clean.

**Non-Goals:**
- We will not change how the chat simulator itself works mechanically.

## Decisions

### 1. Data Externalization & Unlocking Condition
- **Rationale**: We will extract the `CONVERSATIONS_DATA` array from `script.js` into `data/conversations_data.json`.
- Inside the JSON, we will add an `unlockLessonId` field to each conversation:
  - "comprar_agua" -> `"leccion_05"` (Mercado)
  - "saludos" -> `"leccion_01"` (Saludos)
  - "rickshaw" -> `"leccion_esp_transporte"` (o "leccion_07")
  - "restaurante" -> `"leccion_06"` (Alimentos)
  - "direcciones" -> `"leccion_07"` (Direcciones)

### 2. In-Lesson Injection
- **Rationale**: Inside `openUnitAsBook(unitId)` and `openLesson(lessonId)`, we will use the `unlockLessonId` from the globally fetched `CONVERSATIONS_DATA` to see if the current lesson has an associated chat.
  If a matching conversation is found, we inject an action box similar to the Fichas box:
  ```html
  <div class="book-chat-action-box">
      <span class="ficha-hint-icon">💬</span>
      <span class="ficha-hint-text">Simulador recomendado: <strong>[Título del Chat]</strong></span>
      <button class="btn btn-outline btn-sm" onclick="switchTab('conversaciones'); launchDialogueById('id_del_chat')">
          Practicar
      </button>
  </div>
  ```

### 3. Progressive Grid Locking
- **Rationale**: In `renderAllConversations()`, we will check if the user has unlocked the chat. A chat is "unlocked" if:
  1. It has no `unlockLessonId`.
  2. Or, `userProgress.completedLessons.includes(unlockLessonId)` is true.
  3. Or, the `unlockLessonId` is the *current active lesson* in the roadmap (which is the first lesson not in `completedLessons`).
  If it is locked, the card will be rendered with a `.locked-dialogue-card` class (opacity 0.6, grayscale, pointer-events none) and will show a `🔒` icon along with "Desbloquéalo en Lección X".

## Risks / Trade-offs

- **[Risk 1] launchDialogue by Index vs ID**: `launchDialogue(index)` currently relies on the array index. Since we might filter or sort conversations, we should create a `launchDialogueById(chatId)` function to guarantee we open the correct conversation regardless of grid sorting or pagination.
