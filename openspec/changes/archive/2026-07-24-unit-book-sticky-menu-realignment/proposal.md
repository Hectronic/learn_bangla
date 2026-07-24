## Why

During a layout test of the continuous Unit Book view on desktop, we identified that:
1. **Lesson headers are not sticking**: The lesson headers (`.book-lesson-header`) fail to stick at all, scrolling statically. This is caused by having `transform: scale(...)` on their parent container `.book-lesson-section`. Under CSS standards, any scale/transform establishes a local stacking coordinate context on the parent, which completely breaks and disables `position: sticky;` on any of its descendant elements.
2. **Unit Header & Sidebar Stacking Collision**: Stacking the Unit Header, the vertical sidebar, and the lesson headers on different offsets is fragile and consumes too much vertical space. Removing the sticky status from the Unit Header (`.lesson-header-bar`), and sticking both the lesson sidebar and the lesson title headers at a single, unified offset of `5rem` (80px), completely eliminates all vertical collisions, prevents overlapping, and unblocks native sticky scrolling.

## What Changes

- **Break-Free Stacking Context**:
  - In `style.css`, remove `transform: scale(0.995);` and `transform: scale(1);` from `.book-lesson-section` and `.book-lesson-section.active-reading`. Keep only `opacity` transitioning for the reading focus effect, fully unblocking `position: sticky` on the child headers.
- **Unified Sticky Alignment**:
  - Remove sticky positioning from `.lesson-header-bar` (make it static/standard flow), letting it scroll away naturally.
  - Set `top: 5rem;` on `.book-sidebar` and `.book-lesson-header` to align them flush underneath the main site navbar on desktop.
- **JavaScript Scroll Re-calibration**:
  - In `script.js`'s `bookScrollListener`, update the active lesson detection threshold to `rect.top <= 120` (reflecting the new `5rem` sticky boundary).
  - Update `.book-lesson-header` is-stuck compression trigger boundary check to `rect.top <= 81`.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Overhaul the sticky menu and header stacking architecture in the Unit Book to eliminate viewport collisions and unblock lesson headers by resolving the parent transform conflict.

## Impact

- `style.css`:
  - Remove `transform: scale()` from `.book-lesson-section`.
  - Remove `position: sticky;` from `.lesson-header-bar`.
  - Update `.book-sidebar` and `.book-lesson-header` to stick at `top: 5rem;`.
- `script.js`:
  - Recalibrate `bookScrollListener` threshold values to match the new `5rem` (80px) offsets.
