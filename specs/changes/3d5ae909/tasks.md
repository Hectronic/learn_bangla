# Tareas de Implementación: Sección de Vocabulario por Lección

## Phase 1: Setup & Design (1h)
- [x] 1. Definir la estructura de la plantilla HTML para la sección de vocabulario de la lección en `index.html`.
- [x] 2. Añadir estilos en `style.css` para el contenedor y la lista de vocabulario, asegurando el uso de variables `:root` (ej. colores corporativos) y diseño responsivo.

## Phase 2: Implementation (2h)
- [x] 3. Actualizar la lógica de `script.js` para extraer las palabras correspondientes de la base de datos (o datasets existentes) para la lección activa.
- [x] 4. Escribir la lógica de renderizado en `script.js` para inyectar dinámicamente los elementos de vocabulario (bengalí, fonética, español) en el nuevo contenedor.
- [x] 5. Conectar los botones de audio de la nueva sección a la función global de reproducción de audio existente.

## Phase 3: Testing & Validation (1.5h)
- [x] 6. Añadir pruebas en `tests.html` para verificar que la sección de vocabulario se renderiza correctamente al cargar una lección.
- [x] 7. Actualizar/crear pruebas E2E en Playwright para navegar a una lección, validar la visibilidad de la sección de vocabulario y asegurar que los audios funcionen.
- [x] 8. Revisión visual responsiva en herramientas de desarrollo (móvil y escritorio).