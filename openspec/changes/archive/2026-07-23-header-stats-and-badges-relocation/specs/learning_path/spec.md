## ADDED Requirements

### Requirement: Globally Visible Gamification Sticky Header
The system SHALL display the user's gamification statistics (Study Streak, Experience Points, and Gold Badges) in a compact, stylish, globally visible bar inside the main site navigation sticky header.

#### Scenario: Persistent header stats display
- **WHEN** the user is viewing any tab on the website (including Inicio, Gramática, Cultura, Historia, etc.)
- **THEN** their current streak, XP, and gold badges are visible at the top of the viewport and update dynamically on progress.

### Requirement: Clean, Uncluttered Learning Hub Roadmap Dashboard
The system SHALL remove the duplicated card statistics panel from the main learning hub roadmap dashboard (#aprendizaje-hub-screen).

#### Scenario: Hub dashboard stats panel removal
- **WHEN** the user navigates to the Learning Hub tab
- **THEN** no duplicated stats card panel is displayed in the roadmap area.
