## ADDED Requirements

### Requirement: Progression Lock for In-Book Quizzes
The system SHALL lock and disable interactive lesson quizzes inside the Unit Book continuous view if the corresponding lesson is currently locked/unreached on the visual learning Roadmap tree.

#### Scenario: Attempting a locked quiz from book
- **WHEN** the user is reading a locked lesson inside the Unit Book viewer
- **THEN** the quiz action box is rendered as a locked container, and the "Hacer Cuestionario" button is fully disabled with a padlock `🔒` and is not clickable.

### Requirement: Progression Lock for In-Book Chat Simulations
The system SHALL lock and disable recommended interactive chat simulation shortcuts inside the Unit Book continuous view if the corresponding lesson is currently locked/unreached on the visual learning Roadmap tree.

#### Scenario: Attempting a locked chat from book
- **WHEN** the user is reading a locked lesson inside the Unit Book viewer
- **THEN** the recommended chat card is rendered in an attenuated locked state with a disabled button.
