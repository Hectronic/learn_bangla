## Context

Continuous triggering of `.scrollIntoView` animations inside standard scroll event handlers overloads browser threads. We will resolve this lag by introducing an state-change throttling mechanism and enrich the interface with an immersive focus-reading chapter highlight.

## Goals / Non-Goals

**Goals:**
- Eliminate scroll lag and stuttering by throttling sidebar alignments and state updates.
- Apply a focus-reading highlight `.active-reading` that gently dims out-of-focus chapters and highlights the current one.
- Set a threshold margin of `250px` for viewport detection.

**Non-Goals:**
- Do not add complex debounce delays (which could lag active highlights). Direct state transition throttling is instant and performant.

## Decisions

### 1. State-Change Throttling (Cero Tirones)
- **Rationale**: Maintain `lastActiveBookSectionId = null` at the global level. Inside the scroll listener, we calculate the visible `activeId`. We enclose all CSS class toggles, sidebar link updates, and `.scrollIntoView()` animations within a single guard:
  ```javascript
  if (activeId && activeId !== lastActiveBookSectionId) {
      lastActiveBookSectionId = activeId;
      // [Update CSS and perform scrollIntoView]
  }
  ```
  Since the user only transitions between lessons 6 times per Unit, this throttles the heavy layout and animation triggers from ~60 times *per second* to exactly *once* per lesson transition, delivering absolute fluid performance.

### 2. Immersive Focus-Reading Transitions
- **Rationale**: Update `style.css` so that `.book-lesson-section` has:
  ```css
  .book-lesson-section {
      transition: opacity 0.4s ease, transform 0.4s ease;
      opacity: 0.65;
      transform: scale(0.99);
  }
  .book-lesson-section.active-reading {
      opacity: 1;
      transform: scale(1);
  }
  ```
  This creates an elegant visual focusing lens, emphasizing the section currently under review.

## Risks / Trade-offs

- **[Risk 1] Layout Jumps during scaling**: Transform scale could cause text rendering to shift slightly.
  - *Mitigation*: Keep the scale change very small (`0.99` to `1`) and use `transform` (which is composite-only and doesn't trigger layout redraws) rather than modifying widths/margins.
