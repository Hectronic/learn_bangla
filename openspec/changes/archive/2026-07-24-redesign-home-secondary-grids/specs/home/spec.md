## ADDED Requirements

### Requirement: Premium Active Gym Cards Layout
The system SHALL present active gym teaser cards on the Home screen with custom border-accents and specialized, themed box-shadows on hover (e.g., gold-tinted glow for Numbers, green-tinted glow for Letters).

#### Scenario: Interacting with Numbers Gym Card
- **WHEN** the user hovers over the "Gimnasio de Números" card on the welcome landing page
- **THEN** the card transitions smoothly, lifts by 5px, and gains an elegant gold-colored shadow outline glow (`box-shadow: 0 12px 30px rgba(217, 119, 6, 0.12);`).

### Requirement: Contextual Hover Glows for Study Resources
The system SHALL display the secondary study resource cards in a fully responsive, auto-fitting grid, and each card SHALL animate on hover with an active lift and a custom glowing shadow/border matched contextually to its icon color theme.

#### Scenario: Hovering over the Culture card
- **WHEN** the user hovers over the "Cultura y Guías" card (which has a green icon theme)
- **THEN** the card lifts and gains a soft green glowing border and shadow (`box-shadow: 0 10px 25px rgba(0, 106, 78, 0.08); border-color: var(--primary-light);`).
