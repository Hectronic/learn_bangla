## ADDED Requirements

### Requirement: Visual Celebration on Quiz Success
The system SHALL display a visual celebration with falling confetti particles when the user successfully passes a quiz or milestone exam.

#### Scenario: Confetti is triggered on success
- **WHEN** the user completes a quiz with a score equal to or above the passing threshold
- **THEN** the results screen is shown and falling confetti particles are dynamically rendered inside the results card.

### Requirement: Triumphant Fanfare Sound
The system SHALL play a synthesized major-chord arpeggio victory sound when the user successfully passes a quiz or milestone exam.

#### Scenario: Victory sound is played
- **WHEN** the user completes a quiz with a score equal to or above the passing threshold
- **THEN** a synthesized arpeggiated victory fanfare is played using the Web Audio API.

### Requirement: Dual Navigation Options on Success
The system SHALL offer two navigation paths on the success screen: "¡Siguiente Lección! 🚀" (to proceed directly to the next sequential lesson) and "Volver al Mapa 🗺️" (to return to the main roadmap/menu). If there is no next lesson in sequence, the system SHALL only show "Volver al Mapa 🗺️" or a completion message.

#### Scenario: Dual navigation options on success
- **WHEN** the user successfully passes a quiz and a subsequent lesson exists in sequence
- **THEN** both "¡Siguiente Lección! 🚀" and "Volver al Mapa 🗺️" buttons are visible on the results view.

### Requirement: Failing State Back-navigation Option
The system SHALL offer a "Volver al Mapa 🗺️" navigation path on the quiz failure screen in addition to the "Volver a Intentar 🔄" option.

#### Scenario: Fail state navigation options
- **WHEN** the user does not pass a quiz
- **THEN** both "Volver a Intentar 🔄" and "Volver al Mapa 🗺️" buttons are displayed on the results view.
