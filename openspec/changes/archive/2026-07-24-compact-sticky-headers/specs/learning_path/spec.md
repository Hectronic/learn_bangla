## ADDED Requirements

### Requirement: Dynamic Header Compression on Sticky State
The system SHALL dynamically compress the visual footprint (height, padding, and font sizes) of both the Unit Header and individual Lesson Headers within the continuous Unit Book mode whenever they become actively pinned (sticky) to the top of the viewport.

#### Scenario: Compressing the Unit Header
- **WHEN** the user scrolls down and the Unit Book Header (`.lesson-header-bar`) becomes sticky at `top: 4.375rem`
- **THEN** the header smoothly transitions to a compact state, hiding its descriptive subtitle and shrinking its padding to maximize reading space.

#### Scenario: Compressing Lesson Headers
- **WHEN** the user scrolls down and a Lesson Header (`.book-lesson-header`) becomes sticky at `top: 10.5rem`
- **THEN** the lesson header smoothly transitions to a slim ribbon state, reducing its margin and font size to maintain context without crowding the screen.
