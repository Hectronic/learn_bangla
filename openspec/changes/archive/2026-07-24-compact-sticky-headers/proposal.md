## Why

Currently on desktop, the Unit Header (`.lesson-header-bar`) and individual Lesson Headers (`.book-lesson-header`) maintain their full height and padding even when they become sticky and pin to the top of the viewport. This takes up excessive vertical reading space (real estate). By compressing them—hiding subtitles, shrinking padding, and reducing font sizes when they are actively "stuck"—we create a highly professional, space-efficient reading layout without losing navigational context.

## What Changes

- **IntersectionObserver for Sticky State**:
  - Implement an `IntersectionObserver` in JavaScript to detect exactly when the Unit Header and Lesson Headers hit their sticky offset boundaries (`top: 4.375rem` and `top: 10.5rem`).
  - When a header becomes sticky, dynamically add a `.is-stuck` CSS class. Remove it when it detaches.
- **Compact CSS Styling (`.is-stuck`)**:
  - Update `style.css` to define the `.is-stuck` state.
  - For `.lesson-header-bar.is-stuck`: Reduce padding, hide the subtitle (`#libro-viewer-subtitle`), and shrink the header font size.
  - For `.book-lesson-header.is-stuck`: Reduce padding, margin, and font size, making it a slim, unobtrusive ribbon.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Enhance the continuous Unit Book mode by dynamically compressing the heights of both the Unit Header and Lesson Headers when they become sticky, preserving maximum vertical screen space for reading.

## Impact

- `script.js`:
  - Add an `IntersectionObserver` inside `openUnitAsBook(unitId)` to monitor `.lesson-header-bar` and all `.book-lesson-header` elements.
  - Since standard `IntersectionObserver` struggles with sticky elements without a wrapper, we will inject a zero-height sentinel element (`.sticky-sentinel`) just above each header and observe the sentinel to cleanly toggle the `.is-stuck` class.
- `style.css`:
  - Add CSS transition properties to header elements for smooth compression.
  - Define `.lesson-header-bar.is-stuck` and `.book-lesson-header.is-stuck` classes with tighter padding, smaller fonts, and `display: none` for subtitles.
