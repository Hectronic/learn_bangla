## Why

During a review of the continuous Unit Book view, two minor visual issues were identified:
1. **Readability/Contrast**: The default text color of the lesson menu sidebar links (`.book-sidebar-link`) is set to `var(--text-muted)` (soft gray), which can be slightly too light and difficult to read on some displays, lacking high-signal contrast.
2. **1-Pixel Hover Jump**: Upon hovering over sidebar links, a 1-pixel border drawing artifact ("línea de píxeles a la izquierda") appears and slightly shifts the alignment of adjacent text. This is caused by transitioning `border-color` from transparent to semi-transparent. By keeping the border entirely transparent on hover and using only the background change for highlighting, we completely eliminate subpixel jumps.

## What Changes

- **Enhance Sidebar Contrast**:
  - Update `.book-sidebar-link`'s default text color from `var(--text-muted)` to `#475569` (slate 600) to drastically improve contrast and readability.
- **Fix 1-Pixel Border Jump**:
  - Remove `border-color: rgba(0, 106, 78, 0.1);` from `.book-sidebar-link:hover` to keep the border fully transparent, preventing the browser layout engine from recalculating border-box offsets during hover transitions.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Refine the sidebar link contrast for higher readability and fix 1-pixel border rendering jumps on hover within the continuous Unit Book mode.

## Impact

- `style.css`:
  - Update `.book-sidebar-link` color property.
  - Update `.book-sidebar-link:hover` to remove border-color shifts.
