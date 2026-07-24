## Context

Using `scrollIntoView` on vertical elements inside a sticky sidebar can trigger browser-level main window scroll alignments. We will solve this vertical scroll conflict by isolating mobile horizontal swiping and desktop vertical sidebar scrolling.

## Goals / Non-Goals

**Goals:**
- Separate active button centering behaviors by viewport size.
- Ensure desktop vertical sidebar scrolling is completely localized within the sidebar element and never touches the window viewport scroll.
- Support smooth horizontal swiping on mobile viewports.

**Non-Goals:**
- Do not make changes to individual lesson viewer or other sections.

## Decisions

### 1. Isolated Container Scroll Animating (Desktop)
- **Rationale**: Instead of calling `activeBtn.scrollIntoView()` on desktop, we check if the sidebar container has a vertical scrollbar (`sidebarContainer.scrollHeight > sidebarContainer.clientHeight`). If so, we calculate the optimal vertical scroll center relative to the sidebar container top and invoke:
  ```javascript
  sidebarContainer.scrollTo({
      top: btnTop - (containerHeight / 2) + (btnHeight / 2),
      behavior: "smooth"
  });
  ```
  Since `sidebarContainer.scrollTo` is 100% scoped to the sidebar element itself, the browser never triggers main window vertical re-alignments, completely shielding the viewport scroll from conflicts, stutter, and jiggles.

### 2. Preservation of Horizontal scrollIntoView (Mobile)
- **Rationale**: On mobile (width <= 768px), the lesson menu is styled as a horizontal pill bar. Calling `activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })` is completely safe because it ONLY triggers horizontal swipe overflow inside the bar, never conflicting with the vertical scroll of the viewport.

## Risks / Trade-offs

*None*
