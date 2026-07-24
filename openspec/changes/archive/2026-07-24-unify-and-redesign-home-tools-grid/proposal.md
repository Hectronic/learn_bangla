## Why

To deliver an exceptional, world-class welcome dashboard interface for Héctor, the two separate study and practice sections on the Home landing page (`#inicio` tab) must be unified into a single, cohesive, premium dashboard layout. Building an asymmetric, highly visual **Bento Grid** allows us to group all 7 study tools in one place, ranging from large featured gyms to compact free-study cards. This layout solves the squished horizontal grids, elevates readability, integrates tactile hover color-glows matched contextually to each card's theme, and strictly enforces the **"No Emojis"** mandate to ensure a professional and beautiful client-side SPA.

## What Changes

- **Unified Home Bento Layout (`index.html`)**:
  - Unify the active gyms (`.learning-methods-grid`) and study resources (`.study-resources-grid`) into a single, gorgeous grid layout container called `.home-tools-bento-grid`.
  - Re-write the titles, buttons, and sub-labels of all 7 cards to ensure zero raw emojis are present (replacing them with styled letter forms or typographic markers).
- **Asymmetric Grid & Aesthetic Upgrades (`style.css`)**:
  - Implement a highly polished 12-column CSS Grid layout for `.home-tools-bento-grid` on desktop, allocating wide spans (6 columns) for featured active gyms and wide resources (Grammar, Culture), and compact spans (4 columns) for regular study assets (Alphabet, Flashcards, Chat).
  - Apply custom transition timing functions, smooth scale translations on hover, and active color-tinted box-shadow glow outlines matching each card's visual identity.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `home`: Unify and re-engineer both tools sections on the Home welcome landing page into a single, cohesive, premium Bento Grid dashboard, strictly following emoji restrictions and high-end visual design.

## Impact

- `index.html`:
  - Replace the entire markup between lines 215 and 290 with the unified `.home-tools-bento-grid` layout.
- `style.css`:
  - Delete old `.learning-methods-grid` and `.study-resources-grid` declarations and write the comprehensive, perfectly commented `.home-tools-bento-grid` bento component stylesheet.
