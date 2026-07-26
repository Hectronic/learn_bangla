# Tarea: en la version librod e la leccion, ahz que el docuemnto ocupe todo su ancho, para que al quedar sticky no deje huecos por los lados ni por arriba

## Estado: Desarrollado

## Fase: Desarrollo (SDD)
- **Implementación Física**:
  - **HTML**: Modificado `index.html` para envolver los elementos internos de `.lesson-header-bar` dentro de un nuevo subcontenedor `.lesson-header-container` de forma análoga a la barra de navegación principal.
  - **JavaScript**: Actualizado `script.js` para añadir la clase `book-mode-active` al abrir el libro (`openUnitAsBook`) y removerla al retornar al roadmap (`showAprendizajeHub`) o cambiar de pestaña (`switchTab`). Se optimizó el listener de scroll (`bookScrollListener`) para controlar la compresión `.is-stuck` sobre el Unit Header (`.lesson-header-bar`) en pantallas grandes de escritorio.
  - **CSS**: Añadido bloque de estilos dedicados en `style.css` para el estado `body.book-mode-active`. Se configuró la sección a ancho completo (100%), se eliminaron los márgenes superiores y rellenos del contenedor para no dejar huecos, y se estructuró un sistema de apilamiento dinámico usando selectores hermanos combinados (`~`) para recalibrar los sticky offsets a `8.5rem` cuando la cabecera está comprimida.
  - **Legibilidad Protegida**: Se centraron y acotaron el contenido del libro (`.book-container`) y la cabecera (`.lesson-header-container`) a un ancho de lectura de `1200px` para una experiencia de usuario premium en monitores anchos.
- **Validación**:
  - **Unit Testing (`tests.html`)**: Añadida una nueva prueba unitaria para verificar que el agregado y eliminación de la clase de estado `book-mode-active` se controle de manera precisa en todos los flujos de navegación.
  - **Playwright E2E (`learn_bangla.spec.js`)**: Añadidas aserciones automatizadas para validar el comportamiento reactivo de la clase de estado tanto en navegadores de escritorio como en entornos móviles.
  - **Resultados**: 100% de la suite de pruebas aprobada con éxito de forma limpia y robusta (36 tests pasados).

## Analisis de Alcance y Objetivos de Alto Nivel
- **Contexto**: El modo "Libro de la Unidad" (`#aprendizaje-libro-screen`) permite a los usuarios estudiar todas las lecciones de una unidad de forma continua y secuencial mediante scroll vertical. Este visor incorpora elementos pegajosos (`sticky`) como la cabecera del visor (`.lesson-header-bar`), el menú lateral de navegación rápida de lecciones (`.book-sidebar` en escritorio, o su barra de pestañas horizontal en móvil) y las cabeceras individuales de lección (`.book-lesson-header`).
- **Problema Detectado**: Toda la aplicación se renderiza dentro de un elemento `<main class="content-container">` que limita el ancho máximo del contenido a `1200px` en pantallas grandes, añade un relleno lateral (`padding: 0 1.5rem`) y márgenes verticales (`margin: 2rem auto` en escritorio / `1rem auto` en móvil). Esto provoca que cuando los elementos del libro se vuelven `sticky`, se visualicen "huecos" o espacios vacíos molestos a los lados y en la parte superior (el espacio de 2rem por encima del contenedor). El contenido en scroll se filtra por estos huecos, lo que demerita la calidad visual de la aplicación.
- **Objetivos de Alto Nivel**:
  1. **Redefinir Estructuralmente el Contenedor**: Habilitar un mecanismo de control visual dinámico (p. ej., a través de una clase de estado como `body.book-mode-active` o `main.book-mode-active`) que remueva los límites de ancho máximo, los rellenos y los márgenes verticales de `.content-container` únicamente cuando el modo "Libro de la Unidad" esté activo.
  2. **Garantizar Cabeceras Edge-to-Edge**: Permitir que las cabeceras y elementos pegajosos se extiendan de forma impecable de borde a borde del viewport sin dejar costuras verticales (márgenes izquierdos/derechos) ni costuras horizontales por arriba (alineando la posición de adherencia `top` perfectamente con la barra de navegación principal `.main-header`).
  3. **Preservar el Ancho de Lectura (Readability)**: Asegurar que aunque la pantalla ocupe el 100% de la anchura del viewport, el contenido real del texto y los componentes de las lecciones mantengan un ancho de lectura confortable, legible y centrado (max-width de lectura), evitando la sobreextensión horizontal de las líneas de texto.

## Archivos Potencialmente Impactados y Dependencias
- **`style.css`**:
  - Definición de la clase de estado (p. ej., `body.book-mode-active .content-container`) para eliminar el `max-width`, `margin-top` y `padding` del contenedor principal cuando se visualiza el libro.
  - Ajustes de `position: sticky` y coordenadas `top` en `.lesson-header-bar` (asegurar su comportamiento pegajoso en pantallas grandes debajo de `.main-header`) y `.book-lesson-header`.
  - Asegurar que `.lesson-header-bar` y `.book-lesson-header` tengan fondos opacos (`background: var(--bg-color)` o `background: var(--card-bg)`) y sombras/bordes limpios para ocultar completamente el texto inferior al quedar pegajosos.
  - Asegurar que `.book-container` y `.book-layout-wrapper` centren el cuerpo del libro con un ancho máximo de lectura simétrico y cómodo en pantallas de escritorio.
- **`script.js`**:
  - Agregar lógica en `openUnitAsBook(unitId)` para inyectar la clase de estado (p. ej., `document.body.classList.add("book-mode-active")`).
  - Agregar lógica en `showAprendizajeHub()` (y cualquier otra vía de retorno al Roadmap o cierre del libro) para remover dicha clase (`document.body.classList.remove("book-mode-active")`).
  - Asegurar que el listener de scroll (`bookScrollListener`) controle de forma robusta la adición y remoción de la clase `.is-stuck` en `.lesson-header-bar` y en `.book-lesson-header`.
- **`index.html`**:
  - Validar posibles ajustes menores de jerarquía en los divs que componen `#aprendizaje-libro-screen` para soportar el cambio estructural.

## Criterios de Aceptacion específicos
1. **Ancho Completo en Modo Libro (Edge-to-Edge)**: Al ingresar al modo "Libro de la Unidad", el visor completo debe expandirse al 100% del ancho disponible en la ventana. No deben existir franjas verticales vacías a los lados de las cabeceras pegajosas.
2. **Eliminación Total de Huecos Superiores**: Al desplazarse hacia abajo, no debe quedar ningún espacio vacío o transparente por encima de `.lesson-header-bar` o de las cabeceras pegajosas de lección. Deben colapsar y alinearse milimétricamente debajo de la cabecera de la aplicación (`.main-header`).
3. **Opacidad y Bloqueo de Filtros**: Las cabeceras pegajosas activas en scroll deben ser 100% opacas. Ninguna línea de texto en scroll debe ser visible a través de ellas o por encima de ellas.
4. **Ancho de Lectura Protegido**: El contenido de lectura de las lecciones (textos, tablas de vocabulario, cuestionarios internos) debe permanecer centrado en la pantalla con un ancho máximo legible (reutilizando o emulando el límite de 1200px u otro ancho de lectura idóneo) para asegurar una experiencia de usuario premium en pantallas anchas.
5. **Perfecta Reversibilidad**: Al presionar "Volver al Mapa" u otra acción de salida, la SPA debe recuperar de inmediato sus dimensiones estándar (ancho restringido a 1200px, márgenes y paddings normales) en el Roadmap y en todas las demás secciones del sistema, sin efectos secundarios residuales.
6. **Consistencia Responsiva**:
   - En computadoras de escritorio (min-width: 769px), el menú de navegación lateral de lecciones y las cabeceras dinámicas deben mantenerse pegajosos y alineados coordinadamente.
   - En dispositivos móviles (max-width: 768px), la barra horizontal de navegación por pestañas del libro debe quedar firmemente adherida justo debajo de la cabecera de la aplicación móvil sin desfases verticales.
