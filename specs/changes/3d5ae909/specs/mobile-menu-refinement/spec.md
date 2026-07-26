# Specification Delta: Mobile Menu & Home Refinement

## Context
This delta updates the requirements for the mobile viewing experience, specifically focusing on the home page and the navigation menu, to ensure it is highly responsive, accessible, and visually impeccable.

## Requirements (EARS)

- **REQ-MOB-01:** The system SHALL display a responsive navigation toggle (e.g., hamburger icon) on viewports smaller than or equal to 768px.
- **REQ-MOB-02:** When the user taps the navigation toggle, the system SHALL display the mobile menu with a smooth transition (e.g., sliding or fading in).
- **REQ-MOB-03:** When the mobile menu is active, it SHALL cover or push the main content appropriately without breaking the layout, and SHALL maintain a correct stacking order (z-index) over other elements.
- **REQ-MOB-04:** When the user selects a navigation link within the mobile menu, the system SHALL automatically close the menu and navigate to the selected view.
- **REQ-MOB-05:** The home page layout SHALL maintain appropriate padding, typography scaling, and component sizing on mobile viewports to prevent horizontal scrolling or overlapping content.

## Scenarios (BDD)

**Scenario 1: Opening and closing the mobile menu**
- **Given** the user is viewing the application on a mobile device
- **When** the user taps the menu toggle button
- **Then** the mobile navigation menu should open with a smooth CSS animation
- **And** when the user taps the close button or outside the menu, it should close smoothly.

**Scenario 2: Auto-closing the menu on navigation**
- **Given** the mobile navigation menu is open
- **When** the user taps a link (e.g., "Alfabeto")
- **Then** the application should route to the "Alfabeto" view
- **And** the mobile menu should automatically close.

**Scenario 3: Home page mobile layout**
- **Given** the user is on the home page on a mobile device
- **When** the page renders
- **Then** the content (trivia, progress bars) should fit within the screen width without horizontal scrollbars
- **And** touch targets should be adequately sized (at least 44x44px equivalent).
