# Specification: Grammar Linking in Lessons

**Status:** Verificado (Implementado y Testeado)

## EARS Requirements
- The system SHALL display contextual links to grammar topics within relevant lesson contents.
- When a user clicks a grammar link in a lesson, the system SHALL navigate to the specific grammar sub-tab associated with that link.
- The system SHALL allow the user to easily return to the lesson they were viewing (via back button or UI state management).

## BDD Scenarios

### Scenario: Navigating to grammar from a lesson
**Given** the user is viewing a lesson that introduces a new grammatical concept
**When** the user clicks the grammar reference link
**Then** the application dynamically routes the user to the "Grammar" module
**And** opens the specific sub-tab related to the concept
