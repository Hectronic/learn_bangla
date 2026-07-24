## ADDED Requirements

### Requirement: Removal of Redundant Category Tag
The system SHALL remove the redundant Unit Book category tag (`#libro-category-tag`) from the top of the continuous Unit Book screen.

#### Scenario: Unit Book top layout
- **WHEN** the user opens the continuous Unit Book view
- **THEN** only the Unit Title (e.g., "Unidad 1") and its description are visible in the header bar, without any duplicate category badges.

### Requirement: Refined Textbook Visual Polish (Eye-Candy)
The system SHALL style the continuous Unit Book view to emulate a premium, modern digital educational textbook.

#### Scenario: Inter-lesson transitions
- **WHEN** the user scrolls down between lesson chapters inside the Unit Book
- **THEN** they see an elegant, gradient-fading horizontal divider line instead of a plain dashed border, visually separating the topics cleanly.

#### Scenario: Interactive vocabulary tables
- **WHEN** the user studies vocabulary terms inside the Unit Book
- **THEN** terms are presented inside beautiful, rounded table cards featuring zebra striping, row highlights, and touch-friendly, animated speaker icon buttons `🔊` for pronunciations.
