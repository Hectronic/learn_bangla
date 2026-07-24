## Context

We are resolving a structural collision and a stacking-context bug in the Unit Book layouts. Having `transform: scale()` on `.book-lesson-section` completely breaks `position: sticky` on child headers. We will remove this transform and unify both the sidebar and lesson title sticky top offsets at `5rem`.

## Goals / Non-Goals

**Goals:**
- Remove `transform: scale()` from `.book-lesson-section` in `style.css`.
- Remove `position: sticky;` and background styling from `.lesson-header-bar` in `style.css` on desktop (make it static).
- Set `.book-sidebar` and `.book-lesson-header` to `top: 5rem;` sticky offset.
- Recalibrate `bookScrollListener`'s detection boundaries in `script.js` to match the `5rem` (80px) sticky offset.

**Non-Goals:**
- We will not disable mobile swipe bar layouts (which continue to function perfectly).

## Decisions

### 1. Eliminating Parent Transforms
- **Rationale**: CSS specifications state that non-none transforms create a new coordinate stacking system for descendant elements. Any sticky/fixed child is relative to the parent instead of the document body. Removing `transform: scale(0.995);` from `.book-lesson-section` instantly unblocks `.book-lesson-header`'s `position: sticky;` relative to the document window viewport, restoring the beautiful "contact list style" sticky title bar natively.

### 2. Single-Tier Sticky Deck
- **Rationale**: Making `.lesson-header-bar` static, and pinning both `.book-sidebar` and `.book-lesson-header` at `5rem` (80px) underneath `.main-header` (`top: 0`, height: 70px) is highly robust.
  It means the textbook header scrolls away naturally, and as you read, only the active lesson title bar remains pinned below the navbar, creating a clean, extremely spacious, and collision-free layout on all screen sizes.

### 3. JavaScript Threshold Re-calibration
- **Rationale**:
  - Since the lesson titles stick at `80px` (`5rem`), we check `rect.top <= 81` to compress the header (`.is-stuck` class).
  - To detect which lesson is active, we check `rect.top <= 120`. This triggers active sidebar link highlighting perfectly when the lesson title is close to its sticky top.

## Risks / Trade-offs

*None*
