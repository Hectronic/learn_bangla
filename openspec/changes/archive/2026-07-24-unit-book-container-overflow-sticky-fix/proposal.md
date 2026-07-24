## Why

During a deeper layout diagnostic, we identified why the lesson sidebar and lesson headers fail to stick on desktop viewports. The parent `.book-container` wrapper has the property `overflow: hidden;` applied in `style.css` (which was originally added to round the corners of its children). Under CSS layout specifications, any value of `overflow` other than `visible` (including `hidden`) on an ancestor element completely blocks its descendants from resolving viewport offsets, silently breaking `position: sticky;`. Changing this to `overflow: visible;` unblocks the scroll container chain and allows all sticky elements inside to stick perfectly.

## What Changes

- **Ancestor Overflow Fix**:
  - In `style.css`, modify the `.book-container` styling to replace `overflow: hidden;` with `overflow: visible;`. This unblocks the browser's scroll chain, letting `.book-sidebar` and `.book-lesson-header` stick natively and beautifully relative to the viewport.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Fix the ancestor container overflow property inside the continuous Unit Book screen to allow child headers and menus to successfully resolve and utilize sticky positioning on desktop.

## Impact

- `style.css`:
  - Update `.book-container` to use `overflow: visible;` instead of `overflow: hidden;`.
