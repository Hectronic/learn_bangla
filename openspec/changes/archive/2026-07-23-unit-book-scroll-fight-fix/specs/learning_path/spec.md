## ADDED Requirements

### Requirement: Differentiated Sticky Menu Scrolling (No vertical scroll fights)
The system SHALL separate sidebar centering behaviors by viewport size: using smooth horizontal `scrollIntoView` on mobile viewports (where the menu is a horizontal bar), and localized vertical `.scrollTo()` on the sidebar container on desktop viewports (only if vertical scrollbars are present).

#### Scenario: No vertical scroll conflicts on desktop
- **WHEN** the user scrolls down the Unit Book on desktop
- **THEN** the main browser viewport scroll remains 100% insulated from vertical scroll fights, and the sidebar centers its active link internally without causing page jiggles.
