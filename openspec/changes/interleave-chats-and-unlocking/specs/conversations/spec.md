## ADDED Requirements

### Requirement: Interactive Chat Links within Lessons
The system SHALL display an interactive embedded shortcut linking to a relevant chat simulation inside any lesson mapped to a conversation, both within the continuous Unit Book view and the standalone Lesson Viewer.

#### Scenario: Opening a chat from a lesson
- **WHEN** the user is reading a mapped lesson (e.g., "Transporte y Logística") and clicks the "💬 Practicar Conversación" shortcut
- **THEN** the application transitions globally to the Conversaciones tab and immediately launches the related interactive dialogue.

### Requirement: Progressive Unlocking of Chat Simulations
The system SHALL lock chat simulations in the global Conversaciones grid until the user has reached or completed the lesson associated with that conversation in the main roadmap.

#### Scenario: Locked chats in the global grid
- **WHEN** the user visits the Conversaciones tab before completing the prerequisite lessons
- **THEN** advanced conversations are visually locked with a padlock icon 🔒, disabled from interaction, and indicate which lesson must be completed to unlock them.
