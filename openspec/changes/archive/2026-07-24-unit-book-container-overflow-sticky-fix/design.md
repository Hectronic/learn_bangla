## Context

The parent `.book-container` currently has `overflow: hidden;` applied to round the corners of its child elements. Under CSS specifications, any ancestor with `overflow` other than `visible` breaks all descendant `position: sticky;` elements. We will change this to `overflow: visible;` to unblock descendants.

## Goals / Non-Goals

**Goals:**
- Change `overflow: hidden;` to `overflow: visible;` on `.book-container` inside `style.css`.
- Ensure child borders fit nicely inside the container without bleeding.

**Non-Goals:**
- No Javascript changes or HTML alterations are required.

## Decisions

### 1. Root-Ancestor Overflow: visible
- **Rationale**: Setting `overflow: visible;` on `.book-container` instantly corrects the scroll containment chain. Chrome and Safari can then successfully resolve viewport scroll boundaries relative to `.book-sidebar` and `.book-lesson-header`, allowing them to stick natively and perfectly as expected.

## Risks / Trade-offs

*None*
