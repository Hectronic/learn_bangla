# Especificación: Gramática Progresiva (Progressive Grammar Units)

**Status:** ✅ Implemented & Verified

Esta especificación describe el comportamiento del sistema de unidades modulares de gramática, el cual condiciona el acceso a la profundidad teórica en base al progreso de lecciones del usuario.

## Requirements (EARS)
- The system SHALL structure all grammar content into discrete entities called "Grammar Units".
- The system SHALL define a prerequisite threshold (e.g., number of completed lessons) for each Grammar Unit.
- The system SHALL display an index view of all available Grammar Units within the Grammar section.
- The system SHALL visually differentiate between "locked" and "unlocked" Grammar Units in the index view.
- The system SHALL prevent user access to the content of a locked Grammar Unit.
- When a user's progression state meets or exceeds a Grammar Unit's prerequisite, the system SHALL automatically update the unit's state to "unlocked".
- The system SHALL allow users to view the detailed theoretical content of an unlocked Grammar Unit upon interaction.

## Behavioral Scenarios (BDD)

### Scenario: Viewing the Grammar Index with locked units
**Given** a new user with 0 completed lessons
**And** "Unit 1" requires 0 lessons and "Unit 2" requires 1 completed lesson
**When** the user navigates to the Grammar section
**Then** the system SHALL display "Unit 1" as fully opaque and interactive
**And** the system SHALL display "Unit 2" with restricted styling (e.g., locked icon, greyed out)
**And** clicking on "Unit 2" SHALL NOT open its detailed content.

### Scenario: Unlocking a grammar unit automatically
**Given** the user has exactly 0 completed lessons
**And** "Unit 2" is currently locked
**When** the user completes their first lesson (changing completed lesson count to 1)
**And** the user returns to the Grammar section
**Then** the system SHALL immediately display "Unit 2" as unlocked
**And** the user SHALL be able to click "Unit 2" and view its detailed content.

### Scenario: Detailed grammar view navigation
**Given** the user has clicked on an unlocked Grammar Unit
**When** the detailed content view of the unit is rendered
**Then** the system SHALL provide a clear UI action (e.g., a "Back" button)
**And** triggering this action SHALL return the user to the Grammar Units index view without losing their overall session state.