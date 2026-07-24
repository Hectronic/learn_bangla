## Why

Triggering DOM updates and smooth scroll animations on every single scroll pixel event saturates the browser's main thread and animation queue, causing visible stuttering ("tirones") and lag when reading. By checking if the active lesson has actually changed before applying updates (throttling), we keep the scroll completely lightweight and fluent. Furthermore, slightly dimming out-of-focus lessons and highlighting the active lesson section in the book content itself (Focus Reading) draws the reader's focus naturally to their current paragraph, mimicking high-end e-readers.

## What Changes

- **Scroll Performance Optimization (Cero Tirones)**:
  - Add a persistent state variable `lastActiveBookSectionId` to keep track of the currently highlighted lesson.
  - Throttling: Only run `.scrollIntoView` animations and link state updates when `activeId` is different from `lastActiveBookSectionId`, eliminating redundant re-rendering loops.
- **Increased Margins**:
  - Increase the scroll viewport detection threshold from `200` to `250` to provide more anticipation and margins during continuous scroll.
- **Focus Reading Highlight**:
  - Style `.book-lesson-section` to slightly dim out-of-focus chapters (e.g., `opacity: 0.65`, `transform: scale(0.99)`).
  - Highlight the currently read chapter using class `.active-reading` (which transitions smoothly to `opacity: 1`, `transform: scale(1)`), drawing focus elegantly as the user advances down the book.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Enhance scroll event performance and introduce immersive focus reading highlights inside the continuous Unit Book viewer.

## Impact

- `style.css`:
  - Update `.book-lesson-section` to implement smooth transitions (`opacity`, `transform`) for focus attenuation and highlight of active chapters.
- `script.js`:
  - Declare `lastActiveBookSectionId`.
  - Refactor `bookScrollListener` inside `openUnitAsBook(unitId)` to throttle updates and toggle `.active-reading` classes on active/inactive text blocks.
