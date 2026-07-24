## Why

Currently on desktop, the lesson sidebar (`.book-sidebar`) fails to stick because the root `html, body` styles are set to `overflow-x: hidden;`. This is a classic CSS rendering bug in modern browsers (Chrome and Safari) that disrupts scroll containers and breaks descendant `position: sticky;` calculations. Changing this to the modern `overflow-x: clip;` native standard fixes the scroll chain. Furthermore, making the Unit Book header (`.lesson-header-bar`) sticky below the main site header, and stacking the vertical sidebar snugly underneath both, creates a highly professional, layered, "double sticky" reading deck where all navigation controls stay pinned while book chapters scroll underneath them.

## What Changes

- **Root Overflow Scroll Chain Fix**:
  - In `style.css`, change `html, body`'s `overflow-x: hidden;` to `overflow-x: clip;`. The `clip` property prevents horizontal overflow without acting as a scroll wrapper, thereby completely unblocking descendant sticky elements.
- **Double Sticky Layout (Desktop)**:
  - Make the Unit Book Header (`.lesson-header-bar`) sticky on desktop by styling it with `position: sticky; top: 4.375rem; background: var(--bg-color); z-index: 50;` so it sits flush beneath the main sticky navbar.
  - Adjust the desktop `.book-sidebar` sticky offset to `top: 10.5rem;` so it sits flush directly beneath the sticky Unit Book Header.
- **Mobile Clutter Prevention (<= 768px)**:
  - To prevent multiple sticky rows from crowding small mobile viewports, disable sticky headers on mobile by adding `position: static;` on `.lesson-header-bar` inside the media query.
  - Keep the mobile horizontal swipe menu `.book-sidebar` sticky at `top: 3.75rem` as designed.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Implement a layered, double sticky layout on desktop (site header, Unit Book Header, and vertical lesson menu) and apply the root `overflow-x: clip` fix to unblock descendant sticky elements.

## Impact

- `style.css`:
  - Update `html, body` to use `overflow-x: clip;` instead of `overflow-x: hidden;`.
  - Update `.lesson-header-bar` with sticky attributes and background color, disabling it on mobile screen widths.
  - Update `.book-sidebar`'s desktop `top` value to `10.5rem;` to stack nicely under the sticky book header.
