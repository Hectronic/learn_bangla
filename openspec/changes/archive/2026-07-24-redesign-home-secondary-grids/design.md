## Context

We are redesigning the secondary content containers on the Home landing page, including the active gyms cards, the free-practice study resources grid, and the daily trivia.

## Goals / Non-Goals

**Goals:**
- Add specific visual class hooks (`.hover-yellow`, `.hover-red`, `.hover-teal`, `.hover-purple`, `.hover-green`) to the resource card elements in `index.html`.
- Upgrade the active gyms cards (`.method-featured-card`) with custom gradients, borders, and hovering offsets in `style.css`.
- Overhaul the study resources grid (`.study-resources-grid`) and cards (`.resource-card`) in `style.css` to be fully responsive (`repeat(auto-fit, minmax(200px, 1fr))`) and glow contextually on hover.
- Reskin `.quiz-preview-card` to match the polished blackboard style.

**Non-Goals:**
- We will not change any click-routing callbacks or local storage states.

## Decisions

### 1. Contextual Hover Theme Glows
- **Rationale**: Linking the hover outline/shadow color of each free-practice resource card to its icon theme is a beautiful, cohesive design pattern. It provides clear, touch-responsive visual feedback:
  - Yellow icon (Alphabet) -> amber-yellow hover border/shadow
  - Red icon (Flashcards) -> red hover border/shadow
  - Teal icon (Chats) -> teal hover border/shadow
  - Purple icon (Grammar) -> purple hover border/shadow
  - Green icon (Culture) -> green hover border/shadow

### 2. Auto-Fit Grid Layout
- **Rationale**: The old `.study-resources-grid` used `repeat(5, 1fr)`, which looks squished on medium screen widths (768px - 1024px). Changing it to `repeat(auto-fit, minmax(200px, 1fr))` creates a robust, fluid bento-grid layout that stacks and expands naturally depending on the container width.

## Risks / Trade-offs

*None*
