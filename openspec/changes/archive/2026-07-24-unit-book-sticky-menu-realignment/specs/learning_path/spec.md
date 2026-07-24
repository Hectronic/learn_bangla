## ADDED Requirements

### Requirement: Stacking Context Resolution for Sticky Elements
The system SHALL remove any CSS `transform` properties from the `.book-lesson-section` container to ensure descendant headers (`.book-lesson-header`) can successfully resolve the viewport coordinates and function as sticky elements.

#### Scenario: Smooth sticky heading transitions
- **WHEN** the user scrolls down the continuous textbook
- **THEN** the lesson title header pins successfully at `top: 5rem`, remains sticky during reading, and gets pushed away natively when the next lesson's header reaches the sticky boundary.

### Requirement: Unified Sticky Viewport Alignments
The system SHALL remove sticky behavior from the Unit Book Header (`.lesson-header-bar`), letting it flow statically, and SHALL align both the vertical lesson sidebar (`.book-sidebar`) and the individual Lesson Headers (`.book-lesson-header`) at a single, unified sticky offset of `5rem` underneath the site header.

#### Scenario: No overlapping headers on scroll
- **WHEN** the user scrolls the textbook on desktop
- **THEN** both the lesson menu sidebar and active lesson titles stick harmoniously at `5rem` from the top of the browser viewport, preventing any overlapping or clipping.
