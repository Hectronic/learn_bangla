## ADDED Requirements

### Requirement: Unit Textbook Mode ("Libro de la Unidad")
The system SHALL allow users to open any Unit and read all of its lessons continuously like a textbook in a single scrollable view.

#### Scenario: Reading Unit as a book
- **WHEN** the user clicks the "📖 Leer Unidad" button inside a Unit Header on the Roadmap
- **THEN** the continuous book viewer is shown, displaying all lessons of that Unit sequentially with all theory pages and full vocabulary lists side-by-side with working audio.

### Requirement: Global Final Course Exam
The system SHALL provide a comprehensive Global Final Course Exam consisting of 25 randomized, varied, and challenging questions drawn from the entire 14-lesson curriculum.

#### Scenario: Launching the Global Final Exam
- **WHEN** the user clicks on the "EXAMEN FINAL GLOBAL 🎓" node at the bottom of the Roadmap tree
- **THEN** a randomized, challenging 25-question exam is loaded and displayed to evaluate their course mastery.

### Requirement: Evaluation and Grading on a 0-10 Scale
The system SHALL evaluate the Global Final Exam using a standard 0 to 10 grading scale.

#### Scenario: Displaying final grade out of 10
- **WHEN** the user completes all 25 questions of the Global Final Course Exam
- **THEN** their score is calculated out of 10, displayed as "Nota final: X.Y/10", and passing with a grade of 7.0/10 or higher unlocks the unique "Insignia de Oro Global" (insignia_oro_global).
