## Why

To further enhance the premium, "eye-candy" continuous reading experience of the Unit Book mode on desktop, individual lesson headers (e.g., "Lección 1: Saludos") should stay pinned to the top of the viewport as the user scrolls through the lesson's long theory and vocabulary tables. By making these lesson headers `position: sticky;`, they will naturally "push" each other up as a new lesson scrolls into view (a high-end UX pattern often called "contact-list style sticky section headers"). This provides immediate reading context without taking up extra vertical space. 

## What Changes

- **Desktop Sticky Lesson Headers**:
  - Add `position: sticky; top: 10.5rem; background: var(--bg-color); z-index: 30;` to `.book-lesson-header` in `style.css`.
  - Add appropriate top padding (`padding-top: 1rem`) so it doesn't look cut off when sticky, and slightly reduce the bottom margin.
- **Mobile Stacking Bypass**:
  - Add `.book-lesson-header` to the `@media (max-width: 768px)` media query resetting it to `position: static; background: transparent; padding-top: 0;` to prevent unnecessary vertical stacking and clipping on small mobile viewports.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Implement contact-list style sticky section headers for individual lessons within the continuous Unit Book on desktop computers.

## Impact

- `style.css`:
  - Update `.book-lesson-header` with sticky attributes and background color.
  - Update the mobile media query to reset `.book-lesson-header` to static behavior.
