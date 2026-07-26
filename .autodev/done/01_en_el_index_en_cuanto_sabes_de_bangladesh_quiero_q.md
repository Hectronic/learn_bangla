# Tarea: En el index, en ¿Cuánto sabes de Bangladesh?, quiero que sea un carrusel con unas 10 preguntas. Al ver la respuesta debe ofrecerte enlaces a recursos de la web

## Estado: Validado

## Fase: Validacion (SDD)
- **Cumplimiento 100% OpenSpec**: Se ha verificado que la lógica del carrusel interactivo circular de 10 preguntas de trivia, aislamiento de estados y renderizado seguro de recursos web cumple minuciosamente con todas las especificaciones EARS y escenarios BDD acordados.
- **Chequeo de Tareas**: Las 14 tareas de desarrollo y verificación distribuidas en las 4 fases de `specs/changes/3d5ae909/tasks.md` han sido marcadas físicamente en el repositorio local como completadas (`[x]`).
- **Éxito en Pruebas**: Ejecución exitosa de la suite completa de tests de Playwright (`npm run test:e2e`), aprobando 36/36 casos de prueba (100% de éxito en navegadores de Escritorio Chromium y Móvil Pixel 5). Las nuevas aserciones unitarias en `tests.html` validan óptimamente el flujo.

## Fase: Testing (SDD)
- Pruebas unitarias ampliadas con éxito en `tests.html`:
  - `Trivia: setupTrivia carga correctamente la primera pregunta y respuesta oculta`
  - `Trivia: Navegación circular del carrusel y aislamiento de estado de revelado`
  - `Trivia: Generación dinámica de recursos con enlaces seguros target=_blank`
- Pruebas de integración E2E de Playwright añadidas en `tests/e2e/learn_bangla.spec.js`:
  - `17. Inicio: Carrusel de Trivia "¿Cuánto sabes de Bangladesh?", navegación circular, aislamiento de estados y recursos web seguros`
- Verificación exitosa en múltiples resoluciones (Escritorio Chromium y Móvil Pixel 5) pasando el 100% de la suite de pruebas (36/36 tests exitosos).

## Fase: Planificacion (SDD)
- Estructura de especificación OpenSpec creada de forma exitosa bajo `specs/changes/3d5ae909/`.
- Archivos persistidos físicamente en el repositorio local:
  - `proposal.md`: Detalla el valor didáctico, la motivación ("Why"), los checkboxes de alcance ("What Changes") y los impactos ("Impact").
  - `tasks.md`: Plan de implementación secuencial estimado en 12 horas totales y dividido por fases de desarrollo, testing y validación.
  - `specs/sdd-option/spec.md`: Delta de especificación formalizado mediante sintaxis EARS y escenarios BDD (Given/When/Then).
- El diseño y la especificación aseguran un carrusel circular dinámico e independiente para las 10 preguntas de trivia con enlaces seguros de recursos externos.

## Analisis de Alcance y Objetivos de Alto Nivel

La sección "¿Cuánto sabes de Bangladesh?" en la página de inicio (`index.html`) actualmente funciona de forma muy simple: selecciona una trivia al azar de un pequeño conjunto estático y la muestra. Cuando el usuario hace clic en "Descubrir la respuesta", esta se revela sin proporcionar más información o fuentes complementarias.

El objetivo de esta tarea es **transformar por completo esta sección en un carrusel interactivo dinámico de 10 preguntas** de trivia con las siguientes directrices y especificaciones de alto nivel:

1. **Ampliación del Dataset (`TRIVIA_DATA`):**
   - El dataset en `script.js` se ampliará para contener **exactamente 10 preguntas** cubriendo un espectro representativo de aspectos históricos, geográficos, biológicos, lingüísticos y culturales de Bangladesh.
   - Cada pregunta se enriquecerá con un array estructurado de recursos web (`resources`), donde cada objeto represente un recurso y tenga un `text` (texto descriptivo del enlace) y un `url` (hipervínculo externo de confianza como Wikipedia, organizaciones internacionales u organismos oficiales de turismo y cultura).

2. **Estructura y Comportamiento del Carrusel en el DOM:**
   - La tarjeta `.quiz-preview-card` se modificará para dar cabía a controles de navegación lateral (botones de retroceso "◀" y avance "▶") de forma táctil y visualmente atractiva.
   - Se incorporará un indicador de paginación o progreso actual (ej: "Pregunta X de 10") alineado estéticamente con el diseño del componente.
   - La navegación del carrusel será circular: al avanzar en la pregunta 10 se pasará a la pregunta 1, y al retroceder en la pregunta 1 se volverá a la pregunta 10.
   - Se asegurará un manejo limpio del estado de revelación: cada vez que el usuario navega hacia una nueva pregunta, el estado de la respuesta debe restaurarse por defecto a oculto ("Descubrir la respuesta" visible), previniendo que la respuesta de una diapositiva anterior aparezca visible automáticamente. Alternativamente, se puede almacenar el estado de descubrimiento de cada una de las 10 preguntas de manera independiente si se desea una experiencia más rica.

3. **Renderizado de Recursos Web y Seguridad:**
   - Al hacer clic en "Descubrir la respuesta", el contenedor de la respuesta debe renderizar dinámicamente tanto la explicación detallada como el listado de recursos externos especificados en el dataset.
   - **Mandato de Seguridad Crítico:** Todos los enlaces externos renderizados en el DOM deben abrirse en una pestaña independiente y segura utilizando estrictamente `target="_blank"` y el atributo `rel="noopener noreferrer"`.
   - **Estética Limpia:** El diseño de los hipervínculos debe integrarse de manera exquisita en la paleta de colores existente (preferiblemente usando los tonos de verde, rojo o verde azulado de las variables de `:root` en `style.css`), con efectos suaves de transición al pasar el cursor y sin incurrir en un uso excesivo de emojis en los botones e interactivos, manteniendo la elegancia profesional del proyecto.

4. **Suite de Pruebas y Aseguramiento de Calidad:**
   - **Pruebas Unitarias/DOM (`tests.html`):** Actualizar la suite de pruebas unitarias para validar las funciones del carrusel de trivia, el ciclo dinámico de preguntas, la inicialización del primer slide, el ocultamiento correcto de la respuesta al cambiar de diapositiva y el correcto renderizado de los recursos de enlace.
   - **Pruebas de Integración E2E (Playwright):** Incorporar un flujo completo de pruebas en `tests/e2e/learn_bangla.spec.js` que simule la experiencia real de navegación de un usuario (avanzar, retroceder, revelar respuesta, verificar presencia de recursos externos y asertar la presencia de atributos de seguridad en los enlaces).

---

## Archivos Potencialmente Impactados y Dependencias

La implementación de este carrusel y la integración de enlaces seguros impactará de manera quirúrgica y coordinada los siguientes componentes:

1. **`index.html` (DOM & Marcado):**
   - Modificación del contenedor `.quiz-preview-card` para agregar la estructura de controles de navegación (botones/flechas) y los elementos contenedores de progreso actual.
   
2. **`script.js` (Lógica de Aplicación & Datos):**
   - Ampliación y re-estructuración de `TRIVIA_DATA` con 10 elementos ricos en información y recursos de hipervínculo.
   - Refactorización de `setupTrivia()`, `revealTrivia()` y el control de estado del índice de trivia actual.
   - Implementación de las funciones del carrusel: `prevTrivia()`, `nextTrivia()` y `updateTriviaUI()`.
   
3. **`style.css` (Diseño & Responsividad):**
   - Incorporación de las reglas CSS para estilizar de forma limpia los controles de navegación lateral (botones circulares, efectos de hover, enfoque de accesibilidad).
   - Estilizado premium del listado de enlaces web dentro de la respuesta revelada, garantizando un interlineado correcto, contraste de lectura adecuado y comportamiento fluido.
   - Adaptabilidad móvil (responsive) para que el carrusel se visualice perfectamente en dispositivos táctiles de pantallas reducidas sin generar desbordamientos.

4. **`tests.html` (Pruebas Unitarias de Navegador):**
   - Modificación del DOM fixture de pruebas para incluir la nueva estructura del carrusel de trivia.
   - Actualización de las aserciones existentes y adición de nuevos bloques de tests (`assert`) específicos para evaluar las transiciones del carrusel y el renderizado dinámico de recursos web.

5. **`tests/e2e/learn_bangla.spec.js` (Pruebas End-to-End):**
   - Incorporación de pruebas en Playwright que interactúen con el carrusel de trivia de la página de inicio, verifiquen la paginación secuencial, validen el comportamiento del botón de revelar respuesta y aseguren que los recursos externos se renderizan con los atributos `target="_blank"` y `rel="noopener noreferrer"`.

6. **Especificaciones de OpenSpec (`openspec/specs/...`):**
   - Modificar `openspec/specs/home/spec.md` para documentar la arquitectura funcional y comportamiento técnico de este widget carrusel interactivo.
   - Modificar `openspec/specs/testing/spec.md` (o sección relevante) para reflejar los nuevos casos y especificaciones de prueba requeridos para su certificación.

---

## Criterios de Aceptacion específicos

Para dar por concluida y certificada esta tarea, la solución final deberá cumplir rigurosamente con los siguientes criterios de aceptación técnicos y visuales:

- [ ] **Exactitud del Dataset (10 Preguntas):** El array `TRIVIA_DATA` debe estar compuesto por exactamente 10 preguntas bien redactadas en español que aborden la historia, cultura, símbolos patrios, geografía y sociedad de Bangladesh. Cada ítem debe incluir un campo `resources` que contenga un listado de enlaces descriptivos y válidos.
- [ ] **Navegación Circular Intuitiva:** El usuario debe poder navegar cíclicamente hacia adelante y hacia atrás a través de las 10 preguntas mediante botones dedicados y claramente visibles a los costados de la pregunta o debajo de ella, sin provocar saltos bruscos de scroll ni descuadres de altura visual.
- [ ] **Indicación del Progreso de Trivia:** Debe existir un indicador textual dinámico de la forma "Pregunta X de 10" que guíe al usuario de manera inequívoca en su ubicación actual en el carrusel.
- [ ] **Aislamiento del Estado de Revelación:** Al cambiar de pregunta (usando los botones anterior o siguiente), la respuesta de la nueva pregunta debe estar oculta y el botón "Descubrir la respuesta" debe volver a estar disponible en su estado inicial, de modo que el usuario decida si desea revelar la información de cada ficha individualmente.
- [ ] **Visualización Elegante de Enlaces:** Las respuestas reveladas deben mostrar una sección dedicada titulada "Recursos de interés" o "Saber más", con enlaces formateados estéticamente utilizando la tipografía y colores corporativos (sin amontonamiento de texto, con espacios de respiración cómodos).
- [ ] **Garantía Absoluta de Enlaces Seguros:** Todos los hipervínculos externos en el DOM resultantes de la trivia deben implementarse con los atributos `target="_blank"` y `rel="noopener noreferrer"` para proteger la integridad de la sesión del usuario.
- [ ] **Adaptabilidad Mobile-First:** El carrusel debe lucir impecable en pantallas táctiles de cualquier tamaño, respetando los estándares táctiles mínimos (zonas interactivas de por lo menos 44px de alto/ancho) y evitando que la tarjeta rompa los márgenes laterales o cause desbordamiento horizontal.
- [ ] **Conformidad de Pruebas Unitarias:** Al cargar `tests.html` en el navegador, todas las pruebas de la suite local de trivia deben ejecutarse y aprobarse exitosamente, sin errores lógicos ni de DOM.
- [ ] **Validación E2E Satisfactoria:** La ejecución del comando de pruebas de extremo a extremo (`npm run test:e2e`) debe pasar al 100%, garantizando que Playwright interactúe de forma fluida con todo el flujo de navegación del carrusel, la visualización de la respuesta y la seguridad de los enlaces de recursos de interés.

## Estado Final
Completada con éxito el 2026-07-24 17:21:11.

## Comentario de Cierre
YOLO mode is enabled. All tool calls will be automatically approved.
YOLO mode is enabled. All tool calls will be automatically approved.
Ripgrep is not available. Falling back to GrepTool.
**Validating OpenSpec Deliverables** I am currently conducting a comprehensive final validation of the implemented carousel feature and its associated OpenSpec specifications. My focus is on ensuring every checklist item and acceptance criterion has been fully met before generating a detailed validation report.
[Thought: true]**Creating Validation Report** I am now drafting a detailed validation report outlining the completed acceptance criteria, test execution results, and confirmation of 100% compliance with the OpenSpec. I will also write this final status and summary directly into the target task file in the `.autodev/task/` directory.
[Thought: true]I will now edit and update `.autodev/task/01_en_el_index_en_cuanto_sabes_de_bangladesh_quiero_q.md` to establish its final status as `Validado` and record a summary of this final validation.
[ERROR] Invalid stream: The model returned an empty response or malformed tool call.

