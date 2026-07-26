# Spec: Book Content Padding & Sticky Header Fix

## Status: Verificado / Implementado

## Requirements
- The system SHALL display the lesson header at 100% width of its parent container in "book mode", without left or right padding gaps.
- The system SHALL ensure that when the header becomes sticky at the top, there are no visual gaps above or to its sides.
- The system SHALL maintain appropriate padding for all regular content elements (text, images, lists) inside the book content to ensure readability.

## BDD Scenarios

**Scenario 1: Header layout in book mode**
- **Given** the user is viewing a lesson in book mode
- **When** the page renders the lesson header
- **Then** the header must span edge-to-edge horizontally within the view container.

**Scenario 2: Sticky header behavior**
- **Given** the user is viewing a lesson in book mode
- **When** the user scrolls down the page
- **Then** the header must become sticky at the top with 0px gap from the top, left, and right edges of the view area.

**Scenario 3: Readability of inner content**
- **Given** the user is reading the lesson content
- **When** the text paragraphs and lists are displayed
- **Then** they must have adequate padding/margins so the text does not touch the edges of the screen.