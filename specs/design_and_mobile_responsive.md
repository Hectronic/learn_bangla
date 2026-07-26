# 📱 Diseño Estético Global y Adaptabilidad Móvil Perfecta (Specs-First)

Este documento especifica los estándares de diseño técnico, la guía de estilos visuales, la arquitectura responsiva y las pruebas de validación para garantizar una presentación visual premium y una adaptabilidad móvil impecable en toda la Single Page Application (SPA) de **Amar Bangla**.

---

## 1. Lineamientos de Presentación Estética y Pulido Global

El diseño visual de **Amar Bangla** debe sentirse moderno, "vivo", limpio, accesible y consistente con la identidad cultural de Bangladesh.

### A. Paleta de Colores y Contrastes Premium
Se emplearán las siguientes variables de color basadas en `:root` de `style.css`:
*   **Verde Principal (Identidad):** `#006A4E` (Verde profundo, oficial de la bandera). Representa los campos fértiles y ríos de Bengala.
*   **Rojo de Acento (Destacados):** `#F42A41` (Rojo vibrante, oficial de la bandera). Representa el sol de la libertad y la lucha por la lengua.
*   **Fondo de la Aplicación:** `#f8fafc` (Gris slate claro neutro, para evitar fatiga visual).
*   **Tarjetas y Paneles:** `#ffffff` (Blanco puro con sombras sutiles y bordes muy delgados).
*   **Texto Principal:** `#1e293b` (Slate oscuro de alta legibilidad, excelente contraste).
*   **Texto Atenuado:** `#64748b` (Slate atenuado para descripciones y subtítulos secundarios).

### B. Tipografía y Jerarquía Visual
*   **Tipografía Latina/Española:** `Inter` (Sans-serif moderna con anchos de trazo optimizados para pantallas de alta densidad).
*   **Tipografía del Símbolo Bengalí:** `Hind Siliguri` (Especializada para scripts de escritura bengalí, garantizando renderizados limpios y elegantes sin cortes o glifos amontonados).
*   **Espaciados:** Uso estricto de rem para escalas proporcionales relativas. Interlineado base de `1.5` para textos de lectura.

### C. Micro-interacciones y Transiciones Animadas
Cualquier interacción interactiva del usuario debe acompañarse de transiciones suaves (`transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);`):
*   **Efecto Elevación de Tarjetas (Hover Lift):** Las tarjetas al recibir el foco o hover deben elevarse ligeramente (`transform: translateY(-4px)`) y proyectar una sombra más profunda (`box-shadow: var(--shadow-lg)`).
*   **Efectos Activos en Botones:** Los botones interactivos ganan iluminación glowing sutil o incrementos de escala de forma delicada.

---

## 2. Especificación de Adaptabilidad Responsiva Móvil (Responsive Web Design)

Para garantizar un renderizado impecable en teléfonos inteligentes (pantallas verticales desde 320px) y tabletas sin generar desbordamientos horizontales o solapamiento de textos, se establecen reglas adaptativas estrictas para cada módulo:

### A. Estructura de Navegación y Menú Responsive (Viewport ≤ 768px)
*   **Ocultamiento de Enlaces:** El menú `.nav-links` de escritorio se colapsa lateralmente y se oculta.
*   **Menú Hamburguesa (`.nav-toggle`):** visible en móvil. Al activarse mediante clic:
    *   Se despliega el menú verticalmente desde la parte superior o lateral.
    *   El botón cambia visualmente a un icono de cierre ("X") mediante transiciones de rotación en sus barras CSS.
*   **Acordeones Táctiles (`.nav-dropdown`):** Dado que en móvil no existe el hover, el trigger se activa por clic, abriendo y cerrando suavemente la sección correspondiente y rotando el chevron $180^\circ$. Al hacer clic en un enlace de sección, todo el menú móvil se cierra automáticamente de inmediato.

### B. Rediseño de Grillas de la Home (`#inicio` - Viewport ≤ 768px)
*   **Hero Section:** Cambia de una estructura de dos columnas a una distribución vertical de una sola columna. El bloque de la tarjeta de datos de Bangladesh se reposiciona debajo del texto introductorio.
*   **Grilla del Método Gamificado (`.learning-methods-grid`):** Cambia de 3 columnas a 1 sola columna. Las tarjetas ganan un ancho del 100% con márgenes verticales consistentes.
*   **Grilla de Recursos de Estudio (`.study-resources-grid`):** Cambia de 5 columnas en escritorio a 2 columnas en tabletas (`900px`) y a 1 columna en teléfonos (`768px`), asegurando que las descripciones no se amontonen y sigan siendo perfectamente legibles.

### C. Módulo de Aprendizaje e Hilos de Quizzes (Viewport ≤ 768px)
*   **Camino de Aprendizaje (Roadmap Tree):** 
    *   La línea guía punteada vertical se centra perfectamente.
    *   Los nodos visuales (círculos interactivos de lección) se organizan en una columna lineal central vertical para facilitar el acceso rápido del pulgar al sostener el móvil con una sola mano.
    *   Los tooltips informativos se adaptan para mostrarse centrados encima del nodo sin desbordar el ancho de pantalla.
    *   **Diseño Ultra Compacto en Móvil (≤ 580px):** 
        - El panel de estadísticas se colapsa en una sola cinta horizontal delgada sin fondos ni recuadros (ej: `🔥 2 días  •  🏆 120 XP  •  🏅 [Insignias]`), ocultando las etiquetas largas y conservando solo emojis y valores numéricos para ocupar menos de 30px de altura.
        - Los dos gimnasios se colapsan lado a lado en un solo renglón como píldoras táctiles compactas (ej: `[ 🔢 Números ]` y `[ ✍️ Letras ]`), ocultando botones y explicaciones largas.
        - El contenedor del mapa de ruta (`.roadmap-outer-container`) se vuelve totalmente transparente, sin sombras ni bordes y con cero paddings, permitiendo que el árbol del mapa se mezcle directamente con el fondo de la app y aproveche el 100% del ancho de pantalla móvil.
        - Se reducen los gaps verticales entre nodos a `2rem`, el diámetro de los círculos de lección a `48px` (con su línea guía a `left: 28px`), y el tamaño tipográfico de los títulos simplificados a `0.95rem` con interlineado de `1.3`, ofreciendo una visualización extraordinariamente compacta y limpia que minimiza el scroll vertical excesivo.
*   **Visor de Lecciones (`#aprendizaje-viewer-screen`):**
    *   El diseño de dos columnas (Teoría a la izquierda y Vocabulario a la derecha) se reorganiza en un flujo vertical limpio: primero se despliega el bloque de teoría estructurada, y a continuación la baraja de vocabulario audible de esa lección.
*   **Simulador de Cuestionarios (`#aprendizaje-quiz-screen`):**
    *   Los botones de opción múltiple `.quiz-option-btn` se distribuyen en una sola columna vertical con áreas de pulsación táctil optimizadas (mínimo de 48px de altura según pautas de accesibilidad móvil) para evitar errores de clic con el dedo.

### D. Módulo de Alfabeto y Vocabulario (Viewport ≤ 768px)
*   **Grillas de Caracteres (`.alphabet-grid` y `.vocab-grid`):** Se adaptan dinámicamente utilizando `grid-template-columns: repeat(auto-fit, minmax(140px, 1fr))` en móvil, de modo que las tarjetas de letras o de palabras se re-distribuyan en filas de 2 o 3 columnas limpias según el tamaño exacto de pantalla.
*   **Flashcards 3D de Vocabulario:** Se limitan las dimensiones máximas en pantallas de teléfonos para garantizar que la cara frontal y trasera roten perfectamente sin generar saltos visuales o tapar elementos hermanos del DOM.
*   **Subnavegación de Pestañas (`.tab-subnav`):** Convierte su distribución horizontal en un bloque flexible que se ajusta horizontalmente con scroll o se envuelve de forma limpia (`flex-wrap: wrap; justify-content: center; gap: 0.5rem;`).

### E. Simulador de Chats de Conversaciones (Viewport ≤ 768px)
*   **Contenedor de Mensajes (`#chat-container`):** Las burbujas de diálogo ganan un ancho máximo de hasta un 90% de pantalla (comparado con el 65% en pantallas de escritorio) para maximizar el espacio de lectura.
*   **Controles de Chat del Pie:** Los botones interactivos (Atrás, Siguiente, Auto, Reiniciar, Ver Traducciones) se organizan en una barra inferior compacta, con iconos claros o texto recortado para evitar desbordes visuales y facilitar la pulsación rápida con el pulgar.

---

## 3. Plan de Pruebas y Aseguramiento de Calidad Móvil (E2E)

Para certificar la adaptabilidad responsiva impecable, la suite de pruebas integrará validaciones específicas bajo viewports móviles emulados:

### A. Pruebas Automáticas con Playwright (`tests/e2e/learn_bangla.spec.js`):
1.  **Emulación de Dispositivos Móviles:** Se valida la aplicación en el perfil `Mobile Chrome` (emulando un Pixel 5 o iPhone con viewports estrechos de 375px o 390px).
2.  **Aserción de Cero Desborde Horizontal (Scroll Check):** En cada pestaña principal abierta, se comprobará mediante JavaScript inyectado que el ancho del scroll (`document.documentElement.scrollWidth`) sea exactamente igual al ancho del viewport (`window.innerWidth`), asegurando que no exista scrollbar horizontal en móvil.
3.  **Aserción de Visibilidad de Menú Hamburguesa:** Validar que en vista móvil, los enlaces directos estén ocultos al inicio, y que al hacer clic en `.nav-toggle` se desplieguen y vuelvan visibles las opciones.
4.  **Prueba de Visor Apilado de Lección:** En móvil, abrir una lección y certificar que el bloque de vocabulario temático está posicionado verticalmente debajo de la tarjeta de teoría.

---

## 4. Plan de Implementación de Ingeniería

La unificación y perfeccionamiento estético y móvil se ejecutará en 3 etapas:

1.  **Etapa 1: Definición de Variables y Media-Queries Estructurales (`style.css`):**
    *   Definir breakpoints estándar y reorganizar mediante `@media` todos los selectores de layouts de dos columnas (Hero, Lecciones, Conversaciones, Gimnasios) para que se conviertan en bloques verticales fluidos en móvil.
2.  **Etapa 2: Refinamiento de Botones, Márgenes, Áreas de Pulsación Táctil y CSS de Dropdowns:**
    *   Optimizar los padding, bordes redondeados y efectos hover en móvil (utilizando `@media (hover: hover)`) para evitar comportamientos pegajosos del hover en pantallas táctiles de teléfonos.
3.  **Etapa 3: Pruebas, Ajustes de Scroll y Certificación Verde:**
    *   Correr y ajustar las pruebas automáticas en Playwright para garantizar que el pipeline pase al 100% bajo Chromium y Mobile Chrome sin regresiones lógicas.
