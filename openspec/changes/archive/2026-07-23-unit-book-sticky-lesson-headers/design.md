## Context

In HTML, when a child element of a container is given `position: sticky`, it sticks relative to the viewport, but only *within the boundaries of its parent container*. By applying this to `.book-lesson-header` (which is a direct child of `.book-lesson-section`), we get a beautiful, native, zero-javascript "contact list style" sticky header effect. Each lesson's title will stick to the top as you read its content, and naturally get pushed away by the next lesson's header when you reach the end of the section.

## Goals / Non-Goals

**Goals:**
- Make `.book-lesson-header` sticky at `top: 10.5rem` (the same offset as the sidebar) so it sits flawlessly beneath the sticky Unit Header.
- Give it a solid background so the lesson content scrolling underneath doesn't bleed through.
- Disable this sticky behavior on mobile screens (<= 768px) to conserve vertical space.

**Non-Goals:**
- No Javascript logic is needed. We will use pure native CSS.

## Decisions

### 1. Native CSS Sticky Section Headers
- **Rationale**: Update `.book-lesson-header` in `style.css` to include:
  ```css
  position: sticky;
  top: 10.5rem;
  background: var(--bg-color);
  z-index: 30; /* Below Unit Header (z-50) but above lesson content */
  padding-top: 1rem;
  ```
  The native browser engine calculates boundaries automatically. When the bottom of the `.book-lesson-section` container is reached, the browser natively pushes the sticky `.book-lesson-header` upwards to scroll it out of view.

### 2. Mobile Bypass
- **Rationale**: Inside `@media (max-width: 768px)`, add `.book-lesson-header` to the list of elements getting `position: static; background: transparent;`. This guarantees mobile users have a clean, standard reading experience without headers piling up on top of each other.

## Risks / Trade-offs

*None*
