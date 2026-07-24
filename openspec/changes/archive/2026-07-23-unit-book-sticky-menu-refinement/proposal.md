## Why

To enhance usability and flow during study sessions, the lesson navigation menu inside the continuous Unit Book view must stay stuck at the top of the browser viewport when scrolling. On desktop, this requires tightening the sticky offset from `7.5rem` to `5rem` to sit snugly beneath the main sticky header. On mobile (where the vertical sidebar was previously hidden to save space), we must introduce a compact, sticky horizontal swiping navigation strip positioned just beneath the mobile site header so mobile readers are also seamlessly accompanied by the menu at all times.

## What Changes

- **Desktop Sticky Refinement**:
  - Change `.book-sidebar`'s sticky `top` property from `7.5rem` to `5rem` to reduce the gap between the sticky main site header and the lateral menu.
- **Mobile Sticky Horizontal Menu**:
  - Refactor `@media (max-width: 768px)` in `style.css` so that `.book-sidebar` is displayed (`display: flex; flex-direction: row;`) as a horizontal swiping strip of lesson links rather than being hidden.
  - Set its positioning to `position: sticky; top: 3.75rem;` (positioned directly beneath the mobile site header) and make it overflow-x scrollable for seamless horizontal swiping.
  - Hide the sidebar category title (`.book-sidebar-title`) and adjust padding/margins on mobile to maximize viewport area.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Refine sticky vertical menu positioning on desktop and introduce a sticky horizontal lesson swiping bar on mobile devices within the continuous Unit Book mode.

## Impact

- `style.css`:
  - Update `.book-sidebar`'s sticky top offset.
  - Refactor the `@media (max-width: 768px)` media query to maquetate a sticky horizontal swiping container for `.book-sidebar` and hide `.book-sidebar-title`.
