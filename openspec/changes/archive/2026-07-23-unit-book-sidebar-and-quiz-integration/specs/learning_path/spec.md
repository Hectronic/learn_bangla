## ADDED Requirements

### Requirement: Sticky Sidebar Navigation inside Unit Book
The system SHALL display a sticky, beautiful, lateral navigation sidebar listing all lessons of the active Unit within the Book viewer.

#### Scenario: Navigating via Sidebar
- **WHEN** the user clicks a lesson link inside the book sidebar
- **THEN** the book content column scrolls smoothly to that lesson's section, and the sidebar highlights the active lesson link based on scroll position.

### Requirement: Direct Quiz Link & Score Tracker inside Book
The system SHALL track the highest score achieved for each lesson quiz, store it persistently in `userProgress.bestScores`, and display it beside a direct quiz action button inside each lesson's textbook section.

#### Scenario: Viewing and starting quizzes from book
- **WHEN** the user views a lesson inside the Book viewer
- **THEN** their highest score is displayed (e.g., "Mejor nota: 3/3" or "Aún sin completar") and clicking "Hacer Cuestionario" launches that quiz directly.

### Requirement: Recommended Reference Cheat Sheet Links
The system SHALL embed a contextual shortcut box inside each book lesson pointing directly to its most relevant Reference Cheat Sheet (Fichas Rápidas).

#### Scenario: Opening Cheat Sheets from book
- **WHEN** the user clicks the "Ver Ficha" button inside a lesson's recommendation box
- **THEN** the global Fichas de Consulta Rápida modal is opened with that specific sheet category active.
