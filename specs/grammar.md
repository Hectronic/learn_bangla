# 🏛️ Módulo de Gramática Progresiva y Expansión Teórica

Este módulo especifica el diseño, la estructura de datos, el flujo interactivo de la interfaz de usuario (UI), el sistema de enclavamiento por progreso (Gramática Progresiva) y el enrutamiento cruzado desde las lecciones (Grammar Linking) en **Amar Bangla**.

---

## 1. Concepto y Objetivos de Negocio

El objetivo es estructurar el contenido de gramática en unidades modulares de dificultad creciente, condicionando el acceso de Héctor en base a su progreso de lecciones. Esto evita la saturación teórica al inicio del aprendizaje y ofrece un incentivo gamificado para avanzar en el curso.

Este módulo se compone de:
1. **Índice Gramatical Progresivo:** Una vista general donde las unidades de gramática avanzada se muestran inicialmente bloqueadas (con un ícono de candado 🔒 y en escala de grises) y se desbloquean automáticamente al completar un número mínimo de lecciones del curso.
2. **Navegación de Temas Profundos:** Vista detallada e interactiva para cada tema desbloqueado (estructura SOV, tiempos verbales, posposiciones) sin necesidad de recargar la página.
3. **Enlaces Contextuales (Grammar Linking):** Hipervínculos e indicaciones inyectados dentro de las lecciones del Camino de Aprendizaje que permiten al usuario saltar directamente a una sección de gramática específica y regresar con facilidad al visor de lecciones.

---

## 2. Modelo de Datos (`GRAMMAR_UNITS_DATA`)

El catálogo de temas de gramática se estructurará en JavaScript con las siguientes claves requeridas:

```typescript
interface GrammarUnit {
    id: string;               // Identificador único (ej: "basica", "tiempos", "posposiciones")
    title: string;            // Título de la unidad
    icon: string;             // Emoji que representa la unidad (se reemplaza por "🔒" si está bloqueado)
    desc: string;             // Breve descripción de los conceptos cubiertos
    requiredLessons: number;  // Número mínimo de lecciones completadas requeridas para desbloquear
}
```

### Dataset de Unidades de Gramática:

```javascript
const GRAMMAR_UNITS_DATA = [
    {
        id: 'basica',
        title: 'Conceptos Básicos',
        icon: '🧩',
        desc: 'Estructura SOV, Pronombres y Negación Básica.',
        requiredLessons: 0
    },
    {
        id: 'tiempos',
        title: 'Tiempos Verbales',
        icon: '⏳',
        desc: 'Conjugaciones básicas y Presente Continuo.',
        requiredLessons: 1
    },
    {
        id: 'posposiciones',
        title: 'Posposiciones y Casos',
        icon: '🗺️',
        desc: 'Uso de posposiciones esenciales y declinaciones básicas.',
        requiredLessons: 3
    }
];
```

---

## 3. Comportamiento e Interfaz de Usuario (UI)

El módulo reside bajo `<section id="gramatica" class="tab-content">` y consta de dos paneles lógicos principales:
1. **Contenedor del Índice (`#grammar-index`):** Una cuadrícula responsiva (`.grammar-index-grid`) que contiene las tarjetas de cada unidad (`.grammar-unit-card`).
2. **Contenedor de Detalle (`#grammar-detail-view`):** Una pantalla que se muestra u oculta a demanda para renderizar el contenido específico del tema seleccionado y un botón para volver al índice principal.

### Reglas de Presentación Visual y Estados:
- **Estado Desbloqueado (`.unlocked`):** La tarjeta de la unidad se muestra con su opacidad original al 100%, su ícono original visible y es interactiva (clickable). Al pasar el cursor, se visualizan efectos hover con los colores corporativos (`--primary-color`).
- **Estado Bloqueado (`.locked`):** La tarjeta se renderiza con opacidad reducida (`opacity: 0.75`), filtro de escala de grises y el ícono original es reemplazado por un candado (`🔒`). El texto inferior de estado indica cuántas lecciones completadas requiere. No permite interacción ni clics.

---

## 4. Requerimientos de Comportamiento (EARS)

- The system SHALL structure all grammar content into discrete entities called "Grammar Units".
- The system SHALL define a prerequisite threshold (e.g., number of completed lessons) for each Grammar Unit.
- The system SHALL display an index view of all available Grammar Units within the Grammar section.
- The system SHALL visually differentiate between "locked" and "unlocked" Grammar Units in the index view.
- The system SHALL prevent user access to the content of a locked Grammar Unit.
- When a user's progression state meets or exceeds a Grammar Unit's prerequisite, the system SHALL automatically update the unit's state to "unlocked" and re-render the view.
- The system SHALL allow users to view the detailed theoretical content of an unlocked Grammar Unit upon interaction, hiding the index grid.
- The system SHALL provide a clear UI action (e.g., a "Back" button) inside the detailed view to return to the index.
- The system SHALL support deep linking/navigation from lesson views to specific sub-tabs of grammar, updating the active tab and sub-tab correctly without page reloads.

---

## 5. Escenarios de Comportamiento (BDD)

### Scenario: Viewing the Grammar Index with locked units
- **Given** a new user with 0 completed lessons
- **And** "Conceptos Básicos" requires 0 lessons and "Tiempos Verbales" requires 1 completed lesson
- **When** the user navigates to the Grammar section
- **Then** the system SHALL display "Conceptos Básicos" as fully interactive
- **And** the system SHALL display "Tiempos Verbales" with greyed-out styling and a locked icon (🔒)
- **And** clicking on "Tiempos Verbales" SHALL NOT open its detailed content.

### Scenario: Unlocking a grammar unit automatically
- **Given** the user has exactly 0 completed lessons
- **And** "Tiempos Verbales" is currently locked
- **When** the user completes their first lesson (changing completed lesson count to 1)
- **And** the user returns to the Grammar section
- **Then** the system SHALL immediately display "Tiempos Verbales" as unlocked
- **And** the user SHALL be able to click on it and view its detailed content.

### Scenario: Deep linking from a lesson
- **Given** the user is reading a lesson page containing a grammar reference link (e.g. for "estructura SOV")
- **When** the user clicks the link
- **Then** the system SHALL automatically navigate to the "Grammar" tab
- **And** the system SHALL open the "Conceptos Básicos" detailed view directly.
- **And** clicking the "Volver a Unidades" button SHALL return the user to the Grammar units index.
