## Context

The Unit Book's sidebar menu links currently use `color: var(--text-muted);` (soft gray), which can lack contrast. On hover, they transition `border-color` to `rgba(0, 106, 78, 0.1)`, which can trigger sub-pixel layout shifts and draw a 1-pixel line artifact on Chrome/Safari. We will resolve both issues surgically.

## Goals / Non-Goals

**Goals:**
- Increase `.book-sidebar-link` text contrast to `#475569` (slate 600) for premium legibility.
- Remove `border-color` modifications from `.book-sidebar-link:hover` to keep borders fully transparent and pixel-stable.

**Non-Goals:**
- Do not modify HTML elements or JS functions.

## Decisions

### 1. High Contrast slate-600 Links
- **Rationale**: Slate-600 (`#475569`) provides excellent, standard web contrast ratio, making text highly readable on both white and light-gray backgrounds.

### 2. Fully Transparent Hover Borders
- **Rationale**: By maintaining `border-color: transparent` during hover states, the browser never recalculates border boxes, eliminating sub-pixel rendering shifts (1px jump lines).

## Risks / Trade-offs

*None*
