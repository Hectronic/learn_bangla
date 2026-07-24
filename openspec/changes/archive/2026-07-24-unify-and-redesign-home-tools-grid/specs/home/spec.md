## ADDED Requirements

### Requirement: Unified Home Bento Grid Dashboard
The system SHALL present all 7 specialized practice and reference modules under a single, unified bento-grid layout called `.home-tools-bento-grid` to prevent page fragmentation.

#### Scenario: Displaying the unified tools dashboard
- **WHEN** the user views the landing Home page
- **THEN** they see an asymmetric dashboard grid containing 7 styled card items spanning specific columns based on their value and dimensions.

### Requirement: Zero Emojis in Dashboard Controls
The system SHALL display all cards, labels, description texts, and action buttons within the unified tools bento dashboard without any raw emojis, utilizing typographic arrows and vector stylings instead.

#### Scenario: Viewing bento cards
- **WHEN** any bento card is rendered on the landing page
- **THEN** all titles, tags, description paragraphs, and button captions are free of raw emojis.
