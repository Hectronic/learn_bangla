# Delta Specification: Lesson Vocabulary Integration

## Requirements (EARS)
1. The system SHALL display a dedicated "Vocabulario" section at the bottom of the content view for each individual lesson.
2. The system SHALL automatically populate the vocabulary section with the terms, pronunciation, and translation relevant to the currently active lesson.
3. The system SHALL render the vocabulary list respecting the global CSS variables and styling without introducing unauthorized visual elements (like excessive emojis).

## Scenarios (BDD)

**Scenario: User views a lesson and finds the vocabulary summary**
*   **Given** a user navigates to an existing lesson in the application
*   **When** the application renders the lesson's content in the DOM
*   **Then** a section titled "Vocabulario" is visible at the end of the content
*   **And** the section contains a list of all vocabulary words introduced within that specific lesson.
*   **And** each vocabulary entry displays its Bengali term, pronunciation, and Spanish translation.