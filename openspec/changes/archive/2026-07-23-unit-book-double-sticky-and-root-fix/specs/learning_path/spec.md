## ADDED Requirements

### Requirement: Root Overflow Clip Support
The system SHALL style `html, body` in `style.css` using `overflow-x: clip;` to prevent horizontal content overflow without introducing nested scroll containers, unblocking descendant elements using `position: sticky` and enabling them to stick flawlessly relative to the page viewport scroll.

#### Scenario: Unblocked position sticky descendants
- **WHEN** the user scrolls down the web page on any desktop viewport
- **THEN** descendant elements styled with `position: sticky` are successfully parsed and stick beautifully relative to the page.

### Requirement: Sticky Unit Book Header
The system SHALL display the Unit Book's header bar (`.lesson-header-bar`) as a sticky, pinned element at `top: 4.375rem` (flush underneath the main sticky header) on desktop viewports. On mobile viewports, it SHALL display as static to save vertical screen space.

#### Scenario: Sticky book header on desktop scroll
- **WHEN** the user scrolls down the book on desktop
- **THEN** the Unit Book Header remains pinned at `4.375rem` with a solid background, keeping navigation always accessible.

### Requirement: Double Sticky Menu Layout
The system SHALL stack the vertical lesson menu sidebar (`.book-sidebar`) directly beneath the sticky Unit Book Header at `top: 10.5rem` on desktop viewports, creating a layered, multi-tier sticky reading deck.

#### Scenario: Layered double sticky scrolling on desktop
- **WHEN** the user scrolls down the Unit Book on desktop
- **THEN** the vertical sidebar remains pinned at `10.5rem` (flush below the sticky site header and the sticky Unit Header), accompanying the reader throughout their study.
