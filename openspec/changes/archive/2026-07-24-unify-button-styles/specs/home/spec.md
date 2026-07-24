## ADDED Requirements

### Requirement: Unified Premium Button Component Styling
The system SHALL style all buttons using a unified, cohesive premium aesthetic modeled after the home welcome page's `.btn-mega-cta` (featuring elegant transitions, hover-lifts, and soft shadow glows).

#### Scenario: Interacting with Primary Buttons
- **WHEN** the user hovers over a primary button (`.btn-primary`)
- **THEN** the button smoothly transitions its gradient colors, lifts upwards by 2px (`transform: translateY(-2px);`), and gains a soft glowing box shadow.

#### Scenario: Unified Button Sizing Tiers
- **WHEN** any button is rendered in the system
- **THEN** its sizing complies strictly with one of three established layout classes: `.btn-lg` (Large), `.btn` (Normal), or `.btn-sm` (Small), maintaining absolute scale harmony.
