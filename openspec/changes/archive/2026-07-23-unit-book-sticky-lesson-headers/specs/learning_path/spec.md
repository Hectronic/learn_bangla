## ADDED Requirements

### Requirement: Sticky Section Headers for Lessons (Desktop)
The system SHALL display the header of each individual lesson (`.book-lesson-header`) as a sticky element on desktop viewports. It MUST stick right below the sticky Unit Book Header and remain visible as long as its corresponding lesson content is being read, seamlessly sliding out of the way when the next lesson's header reaches the top.

#### Scenario: Pushing sticky headers on desktop scroll
- **WHEN** the user scrolls down the continuous Unit Book on a desktop viewport
- **THEN** the active lesson's title header sticks to the top of the reading area, providing constant context, and is fluidly pushed upwards out of the screen by the next lesson's title header.

### Requirement: Static Lesson Headers on Mobile
The system SHALL display individual lesson headers as standard, static flowing elements on mobile viewports to prevent excessive stacking of sticky bars and preserve maximum vertical reading space.
