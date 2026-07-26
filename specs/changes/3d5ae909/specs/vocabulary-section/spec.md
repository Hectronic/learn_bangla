# Delta Spec: Lesson Vocabulary Section

**Status:** Verified

## Requirements (EARS)
- The system SHALL display a dedicated "Vocabulary" section within or at the end of each lesson view.
- The system SHALL populate this section exclusively with the vocabulary items taught in that specific lesson.
- The system SHALL include the Bengali script, phonetic transcription, and Spanish translation for each item.
- The system SHALL provide an interactive audio button for each vocabulary item to play native pronunciation.
- The system MUST maintain responsive design constraints, ensuring text readability and proper touch targets on mobile viewports.

## Scenarios (BDD)

**Scenario: Accessing lesson vocabulary**
- **Given** the user is viewing an active learning lesson
- **When** the user scrolls to the vocabulary summary area
- **Then** the system should display a clear list of all words associated with that lesson.

**Scenario: Playing vocabulary audio**
- **Given** the vocabulary section is displayed for a lesson
- **When** the user clicks the audio playback icon next to a word
- **Then** the system should trigger the playback of the corresponding local `.mp3` audio file.