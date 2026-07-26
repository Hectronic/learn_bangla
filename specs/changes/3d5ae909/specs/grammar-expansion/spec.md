# Specification: Grammar Expansion

**Status:** Verificado (Implementado y Testeado)

## Overview
This specification defines the behavior for the expanded grammar module. It outlines how the new grammar topics will be structured, accessed, and displayed to the user within the SPA framework, adhering to the pure Client-Side architecture.

## Requirements
- The system SHALL provide a multi-page or multi-section structure for grammar, replacing the single simplified view.
- The system SHALL include navigation controls within the grammar module to switch between topics (e.g., Tenses, Postpositions).
- The system SHALL present grammar rules with examples containing Bengali script, transliteration, and Spanish translation.
- The system SHALL NOT require page reloads to navigate between grammar topics (must use SPA routing).

## Scenarios

### Scenario: Accessing the Expanded Grammar Index
**Given** the user is on the home screen
**When** the user navigates to the Grammar section
**Then** the system SHALL display an index or sub-menu of available grammar topics.

### Scenario: Navigating to a Specific Grammar Topic
**Given** the user is viewing the Grammar index
**When** the user selects the "Tiempos Verbales" (Verb Tenses) topic
**Then** the system SHALL render the specific content for verb tenses without a full page reload, updating the active view accordingly.
