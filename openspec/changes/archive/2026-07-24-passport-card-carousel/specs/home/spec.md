## ADDED Requirements

### Requirement: Interactive Passport Info Card Carousel
The system SHALL display the Passport Info Card on the welcome landing page as an interactive, auto-rotating carousel that cycles through multiple informative slides every 6 seconds.

#### Scenario: Auto-rotating slide transition
- **WHEN** the user is viewing the welcome landing page
- **THEN** the Passport Card automatically cycles to the next slide every 6 seconds, displaying new country facts and specific shortcut links.

### Requirement: Manual Slider Controls and Section Redirection
The system SHALL provide manual navigation dot controls beneath the Passport Card Carousel. Clicking a dot SHALL switch to that slide and pause autoplay. Clicking an inline button within a slide SHALL redirect the user to that corresponding course section.

#### Scenario: Direct redirection from info card
- **WHEN** the user is viewing the "Arte del Jamdani" slide and clicks "Descubrir Cultura"
- **THEN** the application redirects them globally to the Cultura tab.
