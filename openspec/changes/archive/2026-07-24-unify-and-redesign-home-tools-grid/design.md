## Context

We are unifying the active recommendation gyms and the free-practice study resources on the Home landing page into a single, cohesive, premium Bento Grid dashboard, while completely omitting raw emojis in favor of typography and stroke vectors.

## Goals / Non-Goals

**Goals:**
- Combine `.learning-methods-grid` and `.study-resources-grid` into a single grid container `.home-tools-bento-grid` in `index.html`.
- Lay out cards as asymmetric bento grid components spanning column rows on desktop.
- Style the cards with smooth primary transition curves, rise elevations, and color-coded shadows matching each card's visual design.
- Strictly adhere to the "No Emojis" mandate in the grid headers, subtitles, card contents, and action triggers.

**Non-Goals:**
- We will not touch tab-routing or gym execution states (the javascript hooks click triggers continue working identically).

## Decisions

### 1. Asymmetric 12-Column Grid
- **Rationale**: A 12-column grid (`grid-template-columns: repeat(12, 1fr)`) provides the ultimate layout control on desktop viewports:
  - Row 1: Active Gyms (Numbers and Letters) spanning `6` columns each (50% / 50%).
  - Row 2: Practice Assets (Alphabet, Flashcards, Chats) spanning `4` columns each (33.3% / 33.3% / 33.3%).
  - Row 3: Reference Assets (Grammar, Culture) spanning `6` columns each (50% / 50%).
  On tablet or mobile, the grid automatically stacks with `grid-column: span 12;` (or uses an auto-fit 1-column layout), achieving beautiful fluid adaptivity.

### 2. Strict Typographic Accents & Vectors
- **Rationale**: Eliminating raw emojis (like `🎯`, `🔢`, `🔤`, ` অ`, `🎴`, `💬`, `🏛️`, `🏺`) in favor of styled typography elements (e.g., standard uppercase letter tags, clean textual labels, and typographic unicode arrows `→`) delivers a highly professional, modern, and high-contrast editorial look that respects operating system display parameters.

## Risks / Trade-offs

*None*
