## ADDED Requirements

### Requirement: Pinned Sticky Navigation Sidebar on Desktop
The system SHALL position the Unit Book's lesson navigation sidebar at `top: 5rem` on desktop viewports so that it sticks flush underneath the sticky main site header and accompanies the reader continuously when scrolling.

#### Scenario: Sidebar Pinned on Desktop Scroll
- **WHEN** the user scrolls down the page in desktop view inside the continuous Book viewer
- **THEN** the book sidebar remains fixed at `5rem` from the top of the browser viewport.

### Requirement: Sticky Horizontal Navigation Bar on Mobile
The system SHALL display the Unit Book's lesson navigation menu as a sticky, horizontal, swipeable strip at `top: 3.75rem` on mobile viewports (screens <= 768px) so that mobile readers are also seamlessly accompanied by the menu.

#### Scenario: Swiping Horizontal Bar Pinned on Mobile Scroll
- **WHEN** the user scrolls down the page in mobile view inside the continuous Book viewer
- **THEN** the lesson menu is displayed as a horizontal, swipeable strip fixed at `3.75rem` from the top of the browser viewport, highlighting the active lesson and keeping links accessible.
