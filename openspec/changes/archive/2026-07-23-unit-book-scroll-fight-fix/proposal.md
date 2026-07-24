## Why

Currently on desktop, calling `.scrollIntoView()` on the highlighted active sidebar link triggers a vertical scroll alignment animation. If the sidebar fits completely on the screen without overflow, the browser considers the main `window` as the nearest scrollable container and attempts to scroll the whole page vertically to align the button. This creates a jarring "scroll fight" (jiggle/stutter) against the user's manual scroll gesture. By isolating the mobile horizontal alignment (using `scrollIntoView`) and desktop vertical sidebar centering (using localized `sidebarContainer.scrollTo()`), we completely shield the main page scroll, achieving a buttery-smooth, stutter-free desktop reading experience.

## What Changes

- **Differentiated Mobile/Desktop Sidebar Scroll Alignment**:
  - **On Mobile (width <= 768px)**: Keep using `activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })`. Since the mobile bar is horizontal, this scrolling is strictly confined to horizontal swiping and never conflicts with the main window's vertical scroll.
  - **On Desktop (width > 768px)**: Remove `scrollIntoView()`. Instead, check if the vertical sidebar actually has vertical overflow (`sidebarContainer.scrollHeight > sidebarContainer.clientHeight`). If so, scroll it directly and vertically using `sidebarContainer.scrollTo({ top: btnTop - (containerHeight / 2) + (btnHeight / 2), behavior: 'smooth' })`. This confines all scrolling strictly inside the sidebar container element, preventing the browser from touching or fighting with the main window's vertical scroll viewport.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Optimize scroll synchronization and sidebar link centering inside the continuous Unit Book view to eliminate browser vertical scroll conflicts on desktop computers.

## Impact

- `script.js`:
  - Update `bookScrollListener` inside `openUnitAsBook(unitId)` to differentiate the link centering logic: use horizontal `scrollIntoView` on mobile, and localized, vertical `.scrollTo()` on the sidebar container on desktop (only if vertical scrollbars are present).
