## ADDED Requirements

### Requirement: External JSON Data Source
The system SHALL load all curriculum content (`LECCIONES_DATA`) asynchronously from an external file located at `data/course_data.json` during the application's initialization sequence, rather than hardcoding it inside the core JavaScript logic.

#### Scenario: Async App Initialization
- **WHEN** the user opens the application in a supported web server environment
- **THEN** the app successfully fetches `data/course_data.json`, populates the global memory, and subsequently renders the Hub Roadmap and gamified statistics.

### Requirement: Visual Unit Containers in Roadmap
The system SHALL group and render lesson nodes belonging to the same academic Unit inside a distinct, styled visual container (`.unit-box`) on the Learning Hub Roadmap tree.

#### Scenario: Grouped lessons layout
- **WHEN** the user views the Roadmap on the Learning Hub
- **THEN** lessons are visually grouped within their respective Unit containers (e.g., "Unidad 1"), which enclose the Unit Header banner and all its constituent lesson nodes.
