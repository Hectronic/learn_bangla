## ADDED Requirements

### Requirement: Ancestor Overflow Compliance for Sticky Behavior
The system SHALL style the parent `.book-container` using `overflow: visible;` inside `style.css` to prevent blocking descendant scroll containers and ensure `.book-sidebar` and `.book-lesson-header` successfully resolve viewport offsets, sticking natively.

#### Scenario: Unblocked sticky navigation
- **WHEN** the user scrolls down the Unit Book Continuous viewer on a desktop screen
- **THEN** both the lesson menu sidebar and individual lesson title headers successfully stick at `5rem` below the viewport, accompanying the reader.
