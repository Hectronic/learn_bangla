## Why

To continue elevating the SPA's visual impact, the secondary sections on the Home landing page (namely, the active Gimnasios cards, the free-practice study resources bento grid, and the daily trivia preview) need a thorough design overhaul. Grouping and styling them with unified borders, consistent gaps, tactile elevation animations, and contextual shadow glows based on each card's theme (e.g., green-themed hover shadow for the Culture card, teal-themed for Chats) creates a deeply immersive, polished, and premium landing experience.

## What Changes

- **Gimnasios Card Upgrades**:
  - Enhance `.method-featured-card` with customized hover offsets, elegant letter-spacings, and a dedicated glowing shadow (gold-tinted glow for the Numbers Gym, and primary green-tinted glow for the Letters Gym).
- **Responsive Study Resources Bento Grid**:
  - Restyle `.study-resources-grid` to utilize fully responsive grid columns (`repeat(auto-fit, minmax(200px, 1fr))`) to prevent layout squishing.
  - Introduce contextual hover-lifting states for `.resource-card` based on their icon color (e.g., Yellow -> amber border/shadow glow, Teal -> teal border/shadow glow, Red -> red border/shadow glow) by adding corresponding hover-class hooks (`.hover-yellow`, `.hover-teal`, `.hover-red`, `.hover-purple`, `.hover-green`).
- **Trivia Card Polish**:
  - Style the `.quiz-preview-card` to resemble an integrated blackboard widget with a subtle solid border, and make its header badge resemble a retro gold/white stamp.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `home`: Overhaul the UI/UX style of the secondary content grids and cards on the Home landing page to deliver an exceptionally polished, responsive, and visually cohesive experience.

## Impact

- `index.html`:
  - Add contextual class hooks (`.hover-yellow`, `.hover-teal`, etc.) to the `resource-card` elements in the free-practice grid.
- `style.css`:
  - Append styles for the redesigned `.method-featured-card`, `.resource-card`, hover shadows, responsive grid columns, and `.quiz-preview-card`.
