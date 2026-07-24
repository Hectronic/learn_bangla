## Context

To maximize vertical reading space in the continuous Unit Book mode on desktop, we will visually compress the Unit Header and Lesson Headers when they are stuck to the top of the viewport. Since CSS natively lacks a `:stuck` pseudo-class, we will use an `IntersectionObserver` pattern combined with zero-height "sentinel" elements to toggle an `.is-stuck` class.

## Goals / Non-Goals

**Goals:**
- Implement `IntersectionObserver` to track when headers reach their sticky top boundaries.
- Inject a hidden `.sticky-sentinel` div immediately before the `.lesson-header-bar` and before each `.book-lesson-header`.
- When a sentinel leaves the viewport at the top (`intersectionRatio === 0` and `boundingClientRect.top < 0`), add `.is-stuck` to its corresponding header. When it re-enters, remove `.is-stuck`.
- Style `.lesson-header-bar.is-stuck` to hide `#libro-viewer-subtitle` and reduce padding/font sizes.
- Style `.book-lesson-header.is-stuck` to reduce padding, margins, and font sizes.
- Add `transition: all 0.3s ease;` to ensure compression feels smooth and elegant.

**Non-Goals:**
- Do not apply this compression on mobile screens, since these headers are static (not sticky) on mobile.

## Decisions

### 1. Sentinel IntersectionObserver Pattern
- **Rationale**: A sticky element's bounding box moves with the scroll, making it difficult to observe exactly when it "sticks". By placing a `position: absolute;` or static sentinel *just before* the header, we can track exactly when the *original position* of the header scrolls out of view.
  - For the Unit Header: We'll place a `<div id="unit-header-sentinel" style="position:absolute; width:100%; height:1px; top:4.375rem;"></div>` relative to a wrapper, or we just observe a standard empty div placed before it. We'll set the `rootMargin` to exactly negative the sticky offset (e.g., `-70px 0px 0px 0px` for the 4.375rem offset).
  - Simpler alternative: Since we already have a robust, highly performant `window.onscroll` listener for the active-reading focus highlight, we can simply augment it to check `getBoundingClientRect().top` for the Unit Header and the active Lesson Header.
  - **Selected Approach**: Augment the existing `window.addEventListener("scroll")` loop in `openUnitAsBook()`. It's already running at 60FPS and calculating `rect.top`.

### 2. Scroll Logic Implementation
- **Rationale**: Inside the existing `bookScrollListener`:
  ```javascript
  // Unit Header Compression
  const unitHeader = document.querySelector('.lesson-header-bar');
  if (unitHeader) {
      if (unitHeader.getBoundingClientRect().top <= 70) { // 70px is 4.375rem
          unitHeader.classList.add('is-stuck');
      } else {
          unitHeader.classList.remove('is-stuck');
      }
  }

  // Lesson Header Compression
  document.querySelectorAll('.book-lesson-header').forEach(header => {
      if (header.getBoundingClientRect().top <= 168) { // 168px is 10.5rem
          header.classList.add('is-stuck');
      } else {
          header.classList.remove('is-stuck');
      }
  });
  ```
  This is incredibly lightweight, requires no new observers, and executes synchronously with the active reading highlights.

### 3. CSS Styling
- **Rationale**: 
  ```css
  /* Unit Header Transitions */
  .lesson-header-bar {
      transition: all 0.3s ease;
  }
  .lesson-header-bar #libro-viewer-subtitle {
      transition: max-height 0.3s ease, opacity 0.3s ease, margin 0.3s ease;
      max-height: 50px;
      opacity: 1;
      overflow: hidden;
  }
  .lesson-header-bar.is-stuck {
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
      box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  }
  .lesson-header-bar.is-stuck #libro-viewer-subtitle {
      max-height: 0;
      opacity: 0;
      margin: 0;
  }
  .lesson-header-bar.is-stuck #libro-viewer-title {
      font-size: 1.25rem;
  }

  /* Lesson Header Transitions */
  .book-lesson-header {
      transition: all 0.3s ease;
  }
  .book-lesson-header.is-stuck {
      padding-top: 0.5rem;
      padding-bottom: 0.25rem;
      margin-bottom: 0.5rem;
  }
  .book-lesson-header.is-stuck h4 {
      font-size: 1.1rem;
      margin-top: 0;
      margin-bottom: 0.25rem;
  }
  ```

## Risks / Trade-offs

- **[Risk 1] Mobile Side-effects**: If `is-stuck` applies on mobile, it might hide titles unnecessarily.
  - *Mitigation*: Wrap the `.is-stuck` CSS rules inside a `@media (min-width: 769px)` query to guarantee they only compress on desktop layouts where stickiness is active.
