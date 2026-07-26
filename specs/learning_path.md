# 🗺️ Camino de Aprendizaje, Lecciones Interactivas, Cuestionarios y Gimnasios (Specs-First)

Este documento especifica el diseño, la arquitectura de datos, el flujo interactivo de la interfaz de usuario (UI), el sistema de gamificación y el plan de validación para la expansión del **Camino de Aprendizaje** en **Amar Bangla**.

---

## 1. Concepto y Objetivos de Negocio

El objetivo es ofrecer a Héctor Álvarez un **método interactivo, estructurado, ameno y gamificado** para dominar el bengalí de supervivencia y comprender el contexto sociocultural de Bangladesh antes de su mudanza. Se implementará una nueva sección principal en la SPA (pestaña `#aprendizaje`) que unifique:
1.  **Un Camino de Aprendizaje Visual (Roadmap):** Un mapa de progreso estructurado en Unidades con nodos secuenciales interactivos, donde las lecciones especiales se mezclan progresivamente con las lecciones normales para un aprendizaje ameno y equilibrado.
2.  **Lecciones Cortas y Focalizadas:** Tarjetas de lectura de alta legibilidad con ejemplos en audio, vocabulario temático y resúmenes gramaticales/culturales breves. Adicionalmente, integran **Notas Gramaticales Contextuales (Tip Boxes)** que se despliegan progresivamente dentro del contenido y enlazan a la sección principal de gramática para un estudio integral sin perder el flujo.
3.  **Cuestionarios de Refuerzo (Quizzes):** Evaluaciones rápidas de 3 preguntas de opción múltiple al final de cada lección para desbloquear el progreso.
4.  **Mini-Exámenes de Hito (Milestone Exams):** Exámenes integrales de 10 preguntas que consolidan los conocimientos al finalizar cada Unidad.
5.  **Gimnasio de Números:** Herramienta interactiva para convertir números occidentales a bengalíes, reproducir lecturas de cantidades y un juego de práctica de traducción/audición de cifras.
6.  **Gimnasio de Letras (Caracteres):** Un entrenador interactivo para asociar caracteres bengalíes (vocales y consonantes) con su sonido y transliteración fonética.

---

## 2. Modelo de Datos y Esquemas JSON

Para alimentar dinámicamente este módulo sin requerir un backend, se estructurarán las colecciones de datos en JavaScript en tres catálogos principales: `LECCIONES_DATA`, `NUMEROS_DATA` y `ALFABETO_DATA` (ya existente, enriquecido con aserciones).

### A. Estructura de `LECCIONES_DATA` e Intercalado de Lecciones Especiales
El plan de estudio intercala las lecciones especiales cada 3 o 4 lecciones normales para suavizar la curva de aprendizaje y dotar al curso de dinamismo cultural constante:

```
        [ LECCIÓN 00: INTRODUCCIÓN AL BENGALÍ ]
                           │
                           ▼
        [ LECCIÓN 01: SALUDOS Y CORTESÍA ]
                           │
                           ▼
        [ LECCIÓN 02: PRONOMBRES PERSONALES Y POSESIVOS ]
                           │
                           ▼
        [ LECCIÓN 03: LAS PREGUNTAS DE ORO ]
                           │
                           ▼
     ⭐ [ LECCIÓN ESPECIAL: DÍAS DE LA SEMANA Y TIEMPO ] ⭐ (Especial Intercalado)
                           │
                           ▼
        [ LECCIÓN 05: NÚMEROS BÁSICOS Y DINERO ]
                           │
                           ▼
        [ LECCIÓN 06: ALIMENTOS Y COMER FUERA ]
                           │
                           ▼
     🏆 [ EXAMEN DE HITO 1: FIN DE UNIDAD 1 (FUNDAMENTOS) ] 🏆 (Insignia de Oro 1)
                           │
                           ▼
        [ LECCIÓN 07: DIRECCIONES Y POSICIONES ]
                           │
                           ▼
        [ LECCIÓN 08: VERBOS DE SUPERVIVENCIA ]
                           │
                           ▼
     ⭐ [ LECCIÓN ESPECIAL: RICKSHAWS, CNG Y TRANSPORTE ] ⭐ (Especial Intercalado)
                           │
                           ▼
        [ LECCIÓN 10: EN EL MERCADO Y REGATEO ]
                           │
                           ▼
        [ LECCIÓN 11: EMERGENCIAS Y SEGURIDAD ]
                           │
                           ▼
        [ LECCIÓN 12: CONVERSACIÓN SOCIAL Y CORTESÍA AVANZADA ]
                           │
                           ▼
     ⭐ [ LECCIÓN ESPECIAL: CONTEXTO HISTÓRICO Y DE LIBERACIÓN ] ⭐ (Especial Intercalado)
                           │
                           ▼
     🏆 [ EXAMEN DE HITO 2: FIN DE UNIDAD 2 (VIDA COTIDIANA) ] 🏆 (Insignia de Oro 2)
```

```typescript
interface Pregunta {
    id: string;
    pregunta: string;
    opciones: string[];
    respuestaCorrecta: number; // Índice de la opción correcta
    explicacion: string;
}

interface VocabularioLeccion {
    bangla: string;
    fonetica: string;
    espanol: string;
}

interface PaginaTeoria {
    tituloPagina: string;
    contenidoHtml: string; // HTML ameno con explicaciones y enlaces a Fichas de Consulta Rápida
}

interface Leccion {
    id: string; // "leccion_00", "leccion_01", ...
    unidad: number; // 1: Fundamentos, 2: Vida Cotidiana, Especiales
    numero: number;
    titulo: string;
    subtitulo: string;
    categoriaIcono: string; // Emoji de categoría (ej: "👋", "🚗", "🛒")
    paginasTeoria: PaginaTeoria[]; // Arreglo de 2 o 3 páginas de teoría estructurada y amena
    vocabulario: VocabularioLeccion[];
    cuestionario: Pregunta[]; // Cuestionario de al menos 5 preguntas interactivas
}
```

### B. Sistema de Progreso Persistente (`localStorage`)
Se utilizará `localStorage` para persistir el progreso de aprendizaje sin necesidad de perfiles ni cuentas:
```typescript
interface UserProgress {
    completedLessons: string[]; // IDs de lecciones completadas (ej: ["leccion_00", "leccion_01"])
    currentStreak: number;       // Racha de días de estudio
    lastActiveDate: string;      // Fecha del último estudio en formato YYYY-MM-DD
    scorePoints: number;         // Puntos totales acumulados (Gamificación)
    correctAnswers: number;      // Contador acumulado de respuestas correctas
}
```

---

## 3. Diseño de la Interfaz de Usuario (UI) y Flujo del DOM

La sección de Aprendizaje se inyectará en `<section id="aprendizaje" class="tab-content">` y constará de tres pantallas principales controladas dinámicamente por la máquina de estados en `script.js`:
-   `aprendizaje-hub-screen`: Panel general que muestra el **Camino de Aprendizaje Visual** y enlaces directos a los **Gimnasios de Práctica**. Para maximizar el foco en el progreso y brindar accesibilidad global permanente, los indicadores de racha de estudio, puntos de experiencia (XP) e insignias ganadas se trasladan y consolidan de manera elegante en el **encabezado principal pegajoso de la página (`.main-header`)**, haciéndose visibles desde cualquier sección del sitio web. Los gimnasios se presentan como botones-píldora compactos laterales sin descripción larga.
-   `aprendizaje-viewer-screen`: Visor de lecciones con pestañas interiores de Teoría y Vocabulario Temático.
-   `aprendizaje-quiz-screen`: Simulador de pruebas interactivas y mini-exámenes.

### A. Camino de Aprendizaje Visual (Roadmap Tree) y Separadores de Unidades (Eye-Candy)
Se diseñará un árbol visual con estilo moderno y limpio. Consiste en nodos verticales alternados a izquierda y derecha, interconectados por una línea punteada estética.

Para enriquecer la presentación visual ("eye-candy") y guiar pedagógicamente al usuario, el Roadmap se divide físicamente en Unidades mediante **Banners/Separadores de Unidad** estéticos. Estos banners interrumpen la línea de guía vertical del Roadmap y se sitúan antes de comenzar las lecciones de cada bloque.

#### Botón Flotante de Enfoque Rápido (FAB) y Autoscroll Automático:
-   **Autoscroll al Cargar:** Al entrar a la sección de aprendizaje (`#aprendizaje`) o volver al Hub tras un quiz, la aplicación realizará de forma automática un scroll animado suave (`scrollToActiveLesson()`) para centrar y enfocar de forma inmediata el nodo actual de la lección activa (la última desbloqueada, `.roadmap-node.current` o `.milestone-node.current`). Esto evita tener que desplazar la pantalla manualmente a medida que progresa el curso.
-   **Botón de Enfoque Manual (FAB):** Se dispone de un botón flotante fijo en el extremo inferior derecho del Hub (`#btn-scroll-to-active`). Al hacer clic en él, se re-ejecuta el autoscroll suave. Al enfocarse, el círculo del nodo emitirá un parpadeo/glow brillante temporizado de color ámbar (`focusGlow`) para atraer la atención de Héctor. En móviles colapsa en un círculo con el icono `🎯`.
-   **Ocultamiento de Botón de Acceso Rápido:** El botón flotante global de la izquierda (`#btn-global-current-lesson` - "Estudiar Lección Actual") **no se mostrará bajo ninguna circunstancia dentro de la sección de Lecciones (`#aprendizaje`)**, dado que Héctor ya se encuentra dentro de dicho módulo y sería visualmente redundante. Se mantendrá activo en todo el resto de pestañas libres de la SPA.

#### Estructura del DOM para un Separador de Unidad:
```html
<div class="roadmap-unit-header unit-1">
    <div class="unit-badge">UNIDAD 1</div>
    <h3 class="unit-title">Fundamentos y Supervivencia 🇧🇩</h3>
    <p class="unit-subtitle">Aprende los pilares básicos, saludos, números y vocabulario esencial del mercado.</p>
</div>
```

#### Estructura del DOM para un Nodo del Camino:
```html
<div class="roadmap-node [blocked | current | completed]" data-lesson-id="leccion_01">
    <div class="node-badge-wrapper">
        <button class="node-circle" onclick="openLesson('leccion_01')">
            <span class="node-icon">👋</span>
            <div class="node-status-check">✓</div>
        </button>
        <div class="node-tooltip">
            <span class="node-tooltip-unit">UNIDAD 1 • LECCIÓN 1</span>
            <h4 class="node-tooltip-title">Saludos y Cortesía</h4>
            <p class="node-tooltip-desc">Aprende a decir Salam, Nomoshkar y presentarte.</p>
        </div>
    </div>
    <div class="node-info-text">
        <span class="node-label">Lección 01</span>
        <h4 class="node-title">Saludos y Cortesía</h4>
    </div>
</div>
```

#### Estilos CSS Requeridos (Integrados en `style.css`):
-   `.node-circle`: Botón circular con bordes definidos. Si está `completed`, su fondo será verde (`#006A4E`), borde verde oscuro y check visible. Si es `current` (activo pero sin completar), su fondo será amarillo/ámbar y tendrá un efecto de pulso activo (`animate-pulse`). Si es `blocked`, tendrá fondo gris claro, opacidad reducida y candado visible.
-   `.roadmap-line`: Una línea SVG absoluta o una pseudoclase `:before` en el contenedor que actúe de guía visual conectando todos los nodos.

---

### B. El Visor de Lecciones (`aprendizaje-viewer-screen`) y Paginación de Teoría
Al hacer clic en un nodo de lección desbloqueado:
1.  Se oculta el Hub del Camino.
2.  Se renderiza el contenido de la lección en dos columnas:
    -   **Izquierda (Teoría Multi-Página):** La explicación de la lección se divide en **2 o 3 páginas independientes de alta legibilidad**. Para navegar entre ellas, al pie de la tarjeta se presentan controles de paginación interactivos: un botón `[ ⬅️ Anterior ]`, un indicador central `"Página X de Y"`, y un botón `[ Siguiente ➡️ ]`.
        -   Si Héctor se encuentra en la última página de la teoría, el botón de continuar cambia dinámicamente de forma estética a **`"Comenzar Cuestionario (8-12 preguntas) 🎓"`**, habilitando la transición al simulador de pruebas.
        -   Dentro de las páginas de teoría se inyectan hipervínculos o botones minimalistas enlazados directamente a las **Fichas de Consulta Rápida** correspondientes (ej: `openQuickCheatSheets('pronombres')`) para brindar asistencia gramatical instantánea.
    -   **Derecha (Vocabulario):** Una lista visual de palabras clave con botones de altavoz `🔊` para escuchar mediante la reproducción de audio local (Local Audio Playback) y la traducción al voltear o hacer clic.

---

### C. El Simulador de Cuestionarios (`aprendizaje-quiz-screen`) y Flujo de Interacción Avanzado
Presenta las preguntas secuencialmente:
-   **Cuestionario Dinámico de Preguntas (8 a 12 Preguntas):** Cada lección cuenta con un cuestionario interactivo dinámico cuyo número total de preguntas se obtiene de forma dinámica mediante la propiedad `.length` de su arreglo (ahora expandido a entre 8 y 12 preguntas por lección). Aprobar la lección requiere responder correctamente al menos el 60% de las preguntas (ej. 5 de 8, 6 de 10, etc.).
-   **Diversidad de Tipos de Preguntas:** Los cuestionarios mezclan de forma didáctica distintos tipos de retos:
    *   **Preguntas de Lectura/Comprensión:** Analizar textos, vocabulario o reglas gramaticales presentados por escrito.
    *   **Preguntas de Vocabulario y Frases:** Traducir términos clave o frases cortas de supervivencia entre bengalí y español.
    *   **Preguntas Auditivas (Audio Local):** Preguntas que incluyen la propiedad `audioText` de tal manera que, al cargarse, el audio local de la palabra o frase bengalí se reproduce de forma automática (*autoplay*) y se añade un botón de reproducción `🔊` para repetir la audición. El usuario debe elegir el significado correcto basándose en lo escuchado.
-   **Barra de progreso visual** en la parte superior adaptada dinámicamente al total real de preguntas.
-   **Texto de la pregunta** de gran legibilidad.
-   **Botones de opción múltiple** con áreas de pulsación cómodas para móviles (altura táctil ≥ 48px).
-   **Validación visual instantánea y Contenedor de Acción Único:** Al seleccionar una opción, se inhabilitan las opciones de respuesta, se destaca el resultado (correcto en verde con check, incorrecto en rojo con vibración y se resalta la correcta en verde) y se despliega un panel de explicación lingüística.
    -   Inmediatamente se inyecta en el contenedor exclusivo `#quiz-action-container` un **único botón de navegación** que guía el flujo de forma centralizada y limpia.
    -   **Navegación Intuitiva:** El botón dirá **"Siguiente Pregunta →"** o, si es la última del cuestionario, **"Ver Resultados 🎉"**.
    -   **Temporizador Autoplay de 4 Segundos con Progreso Visual de Color:** Tanto para respuestas correctas como incorrectas, el botón de navegación se activa con una cuenta regresiva de **exactamente 4 segundos** para avanzar automáticamente. Para ofrecer una experiencia premium y que Héctor note visualmente cómo se agota el tiempo, el botón (con clase `.btn-autoplay`) inicia una animación de barrido de color de izquierda a derecha (usando un pseudoelemento traslúcido animado por CSS) que se completa exactamente a los 4 segundos, momento en el cual se acciona el clic de forma automática si Héctor no lo pulsa manualmente antes.
-   **Visualización de Resultados, Celebración y Navegación Dual (Nueva Experiencia):** Al responder la última pregunta y hacer clic en "Ver Resultados 🎉":
    -   Se oculta la vista de preguntas y se despliega la pantalla de resultados del quiz (`#quiz-results-view`).
    -   **En caso de éxito (Aprobado):**
        -   Se reproduce un **sonido arpegiado triunfal y alegre** (`victory` en `playSynthSound`) sintetizado por Web Audio API.
        -   Se activa una **lluvia de confeti animado por CSS** (`triggerConfetti()`) con partículas de colores, formas aleatorias y desvanecimiento progresivo dentro del card de resultados.
        -   Se presentan **opciones de navegación duales**:
            -   **"¡Siguiente Lección! 🚀"**: Guarda el progreso y abre la siguiente lección en secuencia.
            -   **"Volver al Mapa 🗺️"**: Guarda el progreso y redirige a la sección del mapa (`#aprendizaje-hub-screen`).
            -   Si es la última lección del curso, se oculta la opción de "Siguiente Lección" y se muestra un mensaje de felicitación por completar el curso.
    -   **En caso de fallo (No aprobado):**
        -   Se muestra un mensaje de motivación e incentivo.
        -   Se ofrecen **opciones duales de navegación**: "Volver a Intentar 🔄" (reinicia el cuestionario/examen) y "Volver al Mapa 🗺️" (para repasar teoría).

### D. Libro de Unidad de Lectura Continua (`aprendizaje-libro-screen`)
Permite al usuario estudiar todo el contenido de una Unidad de forma fluida y continua:
-   **Acceso Directo**: Se accede mediante botones elegantes ("📖 Leer Unidad X como Libro") inyectados en las cabeceras de Unidad del Roadmap.
-   **Lectura Unificada**: Compila y apila verticalmente todas las lecciones de esa Unidad en una vista continua, formateando todas sus páginas de teoría con sus encabezados originales y unificando el vocabulario en una elegante tabla interactiva de términos que mantiene funcionales los altavoces de pronunciación de los audios locales (Local Audio Playback).
-   **Doble Capa Sticky Edge-to-Edge, Navegación y Enfoque de Lectura**:
    -   **Layout Adaptable al 100%**: Cuando se activa el modo Libro de Unidad, la aplicación modifica dinámicamente el `max-width` global del contenedor (`.content-container`) forzando a que este ocupe el **100% de la pantalla**, eliminando espacios en blanco perimetrales.
    -   **En Escritorio (Desktop)**: La cabecera del libro (`.lesson-header-bar`) se mantiene pegajosa en `top: 5rem` abarcando todo el ancho de la ventana horizontal (edge-to-edge con fondo opaco), mientras que el menú lateral de lecciones (`.book-sidebar`) y las cabeceras de cada lección individual se apilan herméticamente debajo, acompañando de forma estable al lector sin dejar "huecos" durante el scroll. El área interna de lectura queda centrada bajo un `max-width: 1200px` fijo para salvaguardar la legibilidad.
    -   **En Móviles**: Para preservar la superficie de visualización vertical, la cabecera del libro fluye de forma estática (`static`), y el menú de lecciones se transforma en una barra de pestañas horizontal pegajosa en `top: 3.75rem` (justo debajo de la cabecera móvil) con soporte táctil deslizable.
    -   **Focus Reading y Rendimiento**: El sistema optimiza el rendimiento mediante estrangulamiento (throttling), evitando tirones en el scroll. Al avanzar, la lección activa se resalta al 100% y con escala normal, mientras que las secciones inactivas se atenúan suavemente al 60% de opacidad para guiar la concentración.
-   **Integración de Cuestionarios y Calificaciones**: Al pie de cada lección dentro del libro, se muestra un bloque con el estatus de completado y la nota más alta lograda en su respectivo quiz (ej. "Mejor nota: 3/3"), junto con un botón interactivo para realizar el cuestionario de manera directa. El progreso se guarda de forma persistente en `userProgress.bestScores` en `localStorage`.
-   **Recomendaciones Contextuales de Fichas**: Cada sección de lección incluye un acceso rápido a la Ficha de Consulta Rápida recomendada para esa temática (ej. Cortesía, Comandos de Tránsito, Pronombres) que despliega el modal global de fichas en la categoría correspondiente de forma instantánea.
-   **Regreso al Mapa**: Cuenta con un botón de retorno al mapa de ruta del Hub en el encabezado y en el pie de página.

---

## 4. Gimnasios de Especialización Interactivos

### A. Gimnasio de Números (`aprendizaje-numeros-screen`)
Ofrece dos modos de interacción altamente enriquecidos:

#### 1. Conversor y Calculador Inteligente:
-   Un campo de entrada numérico dinámico.
-   **Salida en Tiempo Real:** Convierte al instante los dígitos a caracteres bengalíes (ej: `123` $\rightarrow$ `১২৩`).
-   **Lectura Fonética:** Genera la transcripción de lectura subcontinental (ej: `12000` $\rightarrow$ `baro hajar` o `1,00,000` $\rightarrow$ `ek lakh`).
-   **Reproductor de Audio Local de Cantidades:** Botón de sonido `🔊` que invoca `playBengaliAudio` con la cifra traducida al bengalí, permitiendo entrenar el oído para transacciones comerciales.

#### 2. Juego de Práctica Numérica:
-   **Estructura de Juego de Doble Modo:**
    1.  **Modo Desafíos / Misiones (24 Niveles):** Héctor dispone de una grilla de **24 preconfiguraciones secuenciales** agrupadas temáticamente (Bazar de Dhaka, Transporte, Restaurantes, Alquileres, Lakh y Crore, Desafíos Extremos). El Nivel 1 se encuentra desbloqueado inicialmente; completar un nivel respondiendo el número de aciertos consecutivos requeridos desbloquea el siguiente nivel de forma persistente (`localStorage`).
    2.  **Modo Personalizado (Ajuste Manual):** Permite configurar manualmente los rangos de cifras (1-10, 1-20, 1-50, o grandes cifras Lakh & Crore) y el formato de evaluación (Opción Múltiple o Escritura Directa) libremente.
-   Formatos de juego: Opción Múltiple (seleccionar la traducción correcta entre 4 distractores) o Escribir Respuesta (escribir el número occidental a partir de los dígitos o audio en bengalí).
-   Sistema de racha, puntuación local y un **Historial de Errores para Repaso** (tabla que registra los fallos cometidos en la sesión para repasarlos antes de terminar).

---

### B. Gimnasio de Letras (Entrenador de Caracteres - `aprendizaje-letras-screen`)
Ayuda a Héctor a memorizar las complejas letras del alfabeto bengalí:
-   Carga una letra aleatoria del dataset en caracteres grandes (ej: "ক" o "উ").
-   Ofrece un botón para escuchar su sonido original de forma aislada.
-   **Pregunta de Asociación:** "¿Cómo se pronuncia esta letra?" u "¿Cuál es el ejemplo de palabra que contiene esta letra?".
-   4 opciones múltiples basadas en el dataset del alfabeto de `script.js`.
-   Registra precisión y otorga recompensas en puntos.

---

## 5. Mini-Exámenes de Hito (Milestone Exams) y Examen Final Global

Ubicados estratégicamente en el árbol de aprendizaje:
-   **Examen 1 (Fin de Unidad 1 - Fundamentos):** Se desbloquea tras completar la Lección 05. Consta de 10 preguntas seleccionadas al azar de los cuestionarios de las lecciones 1 a 5 y cultura básica.
-   **Examen 2 (Fin de Unidad 2 - Vida Cotidiana):** Se desbloquea tras completar la Lección 10. Consta de 10 preguntas integrales de las lecciones 6 a 10, direcciones e interacciones complejas.
-   Aprobar un examen de hito otorga una **Insignia Digital de Oro** (visualizada de forma compacta en el indicador de insignias de la cabecera principal) y otorga un bono masivo de puntos de experiencia (+50 XP).
-   **Examen Final Global del Curso (Hito Final):** Se desbloquea tras completar las 14 lecciones. Consta de un pool dinámico de 25 preguntas variadas y de dificultad creciente seleccionadas de todo el curso.
-   **Escala de Calificación sobre 10:** El Examen Final se evalúa y califica sobre una escala estándar de 0 a 10. Obtener una nota de 7.0/10 o superior (mínimo de 18 aciertos de 25) otorga la prestigiosa **Insignia de Oro Global** (mostrada como un birrete `🎓` en el hub) y un bono masivo de +100 XP.

---

## 6. Plan de Pruebas y Validación de Calidad

Para garantizar un código libre de regresiones, se implementará una suite de pruebas automatizadas que valide de extremo a extremo las aserciones de la máquina de estados.

### A. Pruebas Unitarias y del DOM en `tests.html`
Se añadirán los siguientes bloques de aserciones lógicas:
1.  **Validación de Carga de Datos:** Comprobar que `LECCIONES_DATA` esté poblado correctamente con sus unidades, teoría y cuestionarios sin campos nulos.
2.  **Validación del Motor de Progreso:**
    -   Simular un progreso inicial vacío en `localStorage` y comprobar que la lección 00 está `active`/desbloqueada, mientras que la lección 01 está `blocked`.
    -   Llamar a la función de completar lección (`completeLesson('leccion_00')`) y verificar que se añade a `completedLessons`, que la lección 01 cambia a `active`, y que se suman los puntos de XP correspondientes.
3.  **Conversor Numérico Dinámico:**
    -   Validar que al ingresar `0`, `5`, `10`, `42` y `100,000`, la salida en caracteres bengalíes devuelva exactamente `০`, `৫`, `১০`, `৪২` y `১,০০,০০০` respectivamente.
    -   Validar la transcripción fonética esperada.
4.  **Generador de Distractores del Quiz:**
    -   Validar que las opciones erróneas generadas para los quizzes no contengan duplicados y que la respuesta correcta esté exactamente en la posición especificada por el índice.

### B. Pruebas E2E de Playwright (`tests/e2e/learn_bangla.spec.js`)
Se programarán pruebas secuenciales simuladas en navegador:
1.  **Navegación al Hub:** Hacer clic en la pestaña de "Aprendizaje", validar que se despliega el mapa visual, la racha inicial y las puntuaciones iniciales de racha y puntos (0 XP).
2.  **Visualización de Lección Desbloqueada:** Hacer clic en el primer nodo "Lección 00: Introducción" (que debe estar activo), verificar que abre la pantalla de lección, muestra la teoría y los vocablos con sus botones audibles.
3.  **Completar Cuestionario:** Iniciar el quiz de la lección 00, responder correctamente las preguntas simulando clics, comprobar la visualización del resultado verde y validar que al presionar "Finalizar", el nodo en el Roadmap ahora muestra el estado "completado" (marca de verificación) y la Lección 01 ahora está desbloqueada.
4.  **Uso del Gimnasio de Números:**
    -   Navegar al conversor de números, escribir "7" en el input y verificar que renderice "৭" en la pantalla de salida de forma inmediata.
    -   Comprobar que el simulador de juego numérico se ejecuta, permite seleccionar el rango del 1 al 10 y califica correctamente las respuestas.

---

## 7. Plan de Implementación de Ingeniería

La implementación se ejecutará en 4 fases progresivas de manera meticulosa para garantizar un sistema estable:

### Fase 1: Enriquecimiento del DOM y Estilos Visuales
-   Agregar la pestaña de navegación `<a href="#aprendizaje" class="nav-link" data-tab="aprendizaje">Aprender 🎓</a>` en la barra de navegación de `index.html`.
-   Estructurar e inyectar la sección `<section id="aprendizaje" class="tab-content">` en `index.html` con sus tres contenedores de pantalla (`aprendizaje-hub-screen`, `aprendizaje-viewer-screen`, `aprendizaje-quiz-screen`) y los paneles auxiliares de los Gimnasios de Números y Letras.
-   Agregar en `style.css` las variables de animación, el diseño de la línea guía y los nodos del Roadmap interactivo, el aspecto responsivo de las tarjetas de vocabulario del curso y las barras de progreso estéticas.

### Fase 2: Inyección de Datasets Históricos y Lógica Core
-   Diseñar e integrar en `script.js` la estructura robusta de `LECCIONES_DATA` recopilando las lecciones del crash course, con teoría resumida, vocabulario de supervivencia interactivo y los bancos de preguntas para cada lección.
-   Desarrollar las funciones del motor de progreso: `initializeProgress()`, `saveProgress()`, `completeLesson()`, `getStreakState()`.
-   Integrar las funciones del renderizador dinámico del Roadmap para actualizar los nodos visuales según el estado en `localStorage`.

### Fase 3: Interactividad de Gimnasios y Simulador de Quizzes
-   Codificar el conversor numérico en tiempo real (módulo de traducción de caracteres y transcripción de voz subcontinental).
-   Desarrollar el loop interactivo de preguntas de opción múltiple y texto del Gimnasio de Números.
-   Implementar el Gimnasio de Letras (generador aleatorio de tarjetas del alfabeto y comprobador de transliteración fonética).
-   Construir el controlador del quiz de las lecciones, los mini-exámenes e insignias de hito con animaciones visuales (confeti, sacudidas de error).

### Fase 4: Codificación de Tests y Verificación de Éxito
-   Incorporar la batería de aserciones y contenedores mock correspondientes en `tests.html`.
-   Escribir los casos de prueba de navegación, conversor y progreso en `tests/e2e/learn_bangla.spec.js`.
-   Ejecutar la suite completa de extremo a extremo (`npm run test:e2e`) de la mano del subagente `@spec-tester` hasta lograr el 100% de éxito verde sin errores de regresión.
## Requirements
### Requirement: Removal of Redundant Category Tag
The system SHALL remove the redundant Unit Book category tag (`#libro-category-tag`) from the top of the continuous Unit Book screen.

#### Scenario: Unit Book top layout
- **WHEN** the user opens the continuous Unit Book view
- **THEN** only the Unit Title (e.g., "Unidad 1") and its description are visible in the header bar, without any duplicate category badges.

### Requirement: Refined Textbook Visual Polish (Eye-Candy)
The system SHALL style the continuous Unit Book view to emulate a premium, modern digital educational textbook.

#### Scenario: Inter-lesson transitions
- **WHEN** the user scrolls down between lesson chapters inside the Unit Book
- **THEN** they see an elegant, gradient-fading horizontal divider line instead of a plain dashed border, visually separating the topics cleanly.

#### Scenario: Interactive vocabulary tables
- **WHEN** the user studies vocabulary terms inside the Unit Book
- **THEN** terms are presented inside beautiful, rounded table cards featuring zebra striping, row highlights, and touch-friendly, animated speaker icon buttons `🔊` for pronunciations.
## Integración Progresiva con Gramática (Tip Boxes)
Las lecciones soportan referencias directas y explicaciones contextuales de conceptos gramaticales mediante el arreglo `enlacesGramatica` inyectado en cada elemento de `paginasTeoria`. Cada enlace cuenta ahora con un atributo dinámico `notaCorto` que despliega un Tip Gramatical expandible (`<details>`) para introducir el concepto sutilmente en el contexto de lectura. Desde dicho contenedor progresivo, los estudiantes disponen de botones de enrutamiento anidado (`navigateToGrammar`) para saltar de inmediato a la pestaña de explicación gramatical profunda (ej. Regla SOV, tiempos verbales) si desean expandir el conocimiento en ese instante.
