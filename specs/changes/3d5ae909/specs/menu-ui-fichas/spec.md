# Delta Spec: Consistencia Visual de Opción "Fichas" en el Menú

**Status:** Verificado y Documentado

## EARS Requirements
- The system SHALL render the "Fichas" option inside the "Estudio" menu with consistent padding, margins, and typography relative to sibling options.
- The system SHALL display interactive feedback (`:hover` and `:active` states) for the "Fichas" option using the established project color palette (e.g. `--primary-color`).
- The system SHALL ensure the option is fully readable and responsive on both mobile and desktop viewports without overlapping issues.

## BDD Scenarios

### Scenario: Interacción con el menú Estudio
**Given** que el usuario abre el menú principal de navegación
**And** visualiza las opciones bajo la categoría "Estudio"
**When** el usuario observa y pasa el cursor sobre la opción "Fichas"
**Then** la opción debe verse alineada y mostrar el efecto hover correspondiente
**And** su diseño debe ser visualmente coherente con los otros enlaces.