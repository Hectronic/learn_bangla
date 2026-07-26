# Tarea: en cada lñección crea una sección especial que contenga todo el vocabulario

## Estado: Planificado

## Analisis de Alcance y Objetivos de Alto Nivel
El objetivo de esta tarea es mejorar la experiencia de aprendizaje del usuario proporcionando una sección dedicada y consolidada de "Vocabulario" dentro de cada lección existente. Esta sección servirá como un glosario de referencia rápida para todos los términos clave, palabras y frases relevantes que se presentan en la lección en curso.

Alcance:
- Identificar la estructura de datos que alimenta las lecciones (posiblemente archivos JSON en `data/` o generados por scripts como `merge_lessons.js`).
- Modificar el generador de la interfaz de usuario en `script.js` para crear e inyectar dinámicamente un nuevo contenedor visual (por ejemplo, una tabla limpia o una lista estructurada) dentro de la vista de cada lección.
- Extraer o mapear automáticamente el vocabulario asociado a la lección actual a partir de la fuente de datos para renderizarlo.
- Asegurar que el diseño de esta nueva sección sea coherente con la estética actual de la SPA, utilizando las variables de colores (`#006A4E`, `#F42A41`) y estilos globales definidos en `style.css`, manteniendo un aspecto limpio, profesional y evitando el uso injustificado de emojis.

## Archivos Potencialmente Impactados y Dependencias
- `script.js`: Modificación de la lógica de renderizado de las vistas de lección para procesar los datos e inyectar dinámicamente la sección de vocabulario en el DOM.
- `index.html`: Posible ajuste si se requiere un contenedor ancla específico para el vocabulario dentro de la estructura general de las lecciones, aunque lo ideal es que se genere en JavaScript.
- `style.css`: Adición o ajuste de reglas y clases CSS (utilizando Vanilla CSS) para el formateo adecuado de la lista o tabla de vocabulario, manteniendo la armonía visual.
- `tests.html` / `playwright.config.js`: Adición o modificación de pruebas (E2E / DOM) para asegurar la correcta visibilidad y renderizado del vocabulario.
- Archivos de datos (`data/` / `.json`): Verificación del esquema de datos para confirmar que los términos de vocabulario puedan ser extraídos correctamente por lección.
- `specs/*.md`: Actualización de la documentación correspondiente en la carpeta `specs/` para reflejar esta nueva funcionalidad como parte del estándar del flujo Spec-Driven Development.

## Criterios de Aceptacion específicos
1. Al renderizar cualquier lección, se debe visualizar claramente una sección dedicada al final (o en un lugar pertinente) denominada "Vocabulario".
2. La sección debe listar correctamente todas las palabras/frases, su pronunciación y traducción que correspondan a esa lección en particular.
3. El diseño de la sección debe respetar estrictamente los estilos globales y directivas UI de `style.css`, presentando un aspecto profesional sin emojis innecesarios.
4. Toda la generación e inyección del componente en el DOM debe ser realizada mediante Vanilla JavaScript en `script.js`, sin depender de librerías o frameworks de terceros.
5. Se debe validar el correcto comportamiento mediante los tests correspondientes (Playwright / tests.html), los cuales deben pasar exitosamente comprobando la presencia del vocabulario en la interfaz.
6. La especificación técnica relevante en el directorio `specs/` debe estar actualizada reflejando este nuevo comportamiento en la interfaz.
## Fase: Planificacion (SDD)
Se han generado físicamente los artefactos SDD (proposal, tasks, delta spec) en `specs/changes/3d5ae909/`. Listos para iniciar la fase de implementación.
