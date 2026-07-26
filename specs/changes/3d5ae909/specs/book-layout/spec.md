# Specification: Book Layout Edge-to-Edge
**Status:** Verified & Documented

## Requirements (EARS)
1. **Trigger Driven:** When the user activates the Unit Book viewer mode, the system SHALL expand the main application container to 100% of the viewport width, eliminating vertical margins and lateral paddings.
2. **State Driven:** While the system is in Unit Book mode, the sticky headers (`.lesson-header-bar`, `.book-lesson-header`) SHALL be rendered edge-to-edge horizontally and SHALL snap securely without vertical gaps beneath the main app navigation bar.
3. **State Driven:** While the system is in Unit Book mode, the readable content inside the book viewer SHALL remain horizontally centered and constrained to a maximum reading width of 1200px.
4. **Trigger Driven:** When the user navigates away from the Unit Book viewer (e.g., returning to the Learning Hub), the system SHALL revert the main application container to its standard layout (max-width constrained, standard margins/paddings).

## Scenarios (BDD)

**Scenario: Activating Unit Book viewer triggers edge-to-edge layout**
- **Given** the user is viewing the Learning Hub (`#aprendizaje-hub-screen`)
- **When** the user clicks a "Leer Unidad como Libro" button
- **Then** the `body` element receives the `book-mode-active` class
- **And** the sticky header bar spans 100% of the horizontal viewport width with opaque background.

**Scenario: Returning to roadmap restores standard layout**
- **Given** the user is currently reading the Unit Book in edge-to-edge mode
- **When** the user clicks "Volver al Mapa" (or navigates to another major tab)
- **Then** the `body` element loses the `book-mode-active` class
- **And** the application layout returns to its default constrained container mode with standard margins.

**Scenario: Content readability is preserved on ultra-wide screens**
- **Given** the user is reading the Unit Book on a display wider than 1200px
- **When** they scroll through the lesson content
- **Then** the reading text and internal components remain centered with a maximum width limit
- **And** the sticky headers above them cover the entire screen width, blocking out content that scrolls underneath.
