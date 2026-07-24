## Context

To fulfill the request that the lesson navigation menu stay stuck at the top when scrolling on all form factors (including mobile), we will refine our responsive styles in `style.css`.

## Goals / Non-Goals

**Goals:**
- Tighten the desktop sticky top offset of `.book-sidebar` from `7.5rem` to `5rem` so it sits right below the desktop navbar.
- Refactor the mobile view (`@media (max-width: 768px)`) of `.book-sidebar` from `display: none;` to a horizontal swiping bar.
- Make the mobile horizontal bar sticky at `top: 3.75rem` (just below the sticky mobile site navbar) so that it remains visible and pins at the top as mobile readers scroll down.
- Hide the sidebar title `.book-sidebar-title` on mobile to maximize horizontal swipe space.

**Non-Goals:**
- Do not make changes to individual lesson viewer or other sections' layouts.

## Decisions

### 1. Dual-Mode Sticky Menu Layout
- **Desktop (width > 768px)**: The sidebar `.book-sidebar` is a vertical column on the left side of the book layout. Set `position: sticky; top: 5rem;` to align it perfectly flush with the bottom of the sticky site header.
- **Mobile (width <= 768px)**: The sidebar `.book-sidebar` transitions to `display: flex; flex-direction: row; gap: 0.5rem; overflow-x: auto; white-space: nowrap; width: 100%; position: sticky; top: 3.75rem; z-index: 90; background: var(--card-bg); border-bottom: 1px solid var(--border-color); padding: 0.75rem 1rem; border-right: none;`.
  The category title `.book-sidebar-title` is hidden (`display: none;`), and links `.book-sidebar-link` use `width: auto; flex-shrink: 0; padding: 0.5rem 0.75rem; font-size: 0.8rem;` to render as beautiful, touch-friendly swipeable pill buttons. This guarantees the menu remains stuck on top, accompanying the reader throughout the book.

## Risks / Trade-offs

- **[Risk 1] Mobile Sticky Header Overlaps**: If the mobile header height changes or is dynamic, the sticky menu could overlap or leave gaps.
  - *Mitigation*: Pinned offsets are calibrated based on standard mobile navbar measurements (approx 60px) and use standard relative units, which perform robustly on all mainstream mobile devices.
