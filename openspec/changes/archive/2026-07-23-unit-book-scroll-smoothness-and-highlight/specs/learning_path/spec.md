## ADDED Requirements

### Requirement: Throttled Scroll Synchronization
The system SHALL optimize scroll tracking and prevent layout recalculation stuttering by throttling DOM modifications and sidebar scrolling animations, executing them ONLY when the identified active lesson section changes.

#### Scenario: Fluent scroll tracking
- **WHEN** the user scrolls continuously down the Unit Book pages
- **THEN** scrolling remains 100% lightweight and stutter-free, as scroll-into-view triggers are capped to state changes.

### Requirement: Immersive Focus Reading Highlight
The system SHALL visually highlight the lesson section currently crossing the reading threshold (focus section) and gently dim inactive adjacent sections to facilitate focus.

#### Scenario: Highlighting active reading section
- **WHEN** the user scrolls a lesson section into the primary reading viewport
- **THEN** that section transition-fades to 100% opacity, while out-of-focus sections are gently attenuated to 65% opacity.
