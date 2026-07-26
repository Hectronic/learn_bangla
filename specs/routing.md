# 🗺️ Enrutamiento, Navegación SPA y Menú Simplificado con Desplegables

Este documento detalla el comportamiento del sistema de navegación por pestañas de la Single Page Application (SPA), la adaptabilidad responsive y el diseño del nuevo **Menú Superior Simplificado y Unificado con Desplegables**.

---

## 1. Estructura Común del Menú Superior (Catálogo de Rutas)

Para evitar la saturación visual en pantallas medianas y móviles, se unifican las 7 secciones de la aplicación en **3 enlaces raíces principales**, organizados mediante menús desplegables (*dropdowns*).

### Esquema del Árbol de Navegación:
```
Navegación Principal (Header)
├── 🏠 Inicio (Pestaña directa)
├── 📖 Estudio (Menú Desplegable)
│   ├── 🎓 Camino de Aprendizaje (aprendizaje)
│   ├── 🏛️ Gramática Básica (gramatica)
│   └── 🏺 Cultura de Bangladesh (cultura)
└── 🏋️ Práctica (Menú Desplegable)
    ├── 🔤 Alfabeto Bengalí (alfabeto)
    ├── 🗣️ Vocabulario Práctico (vocabulario)
    └── 💬 Simulador de Chats (conversaciones)
```

### Estructura del DOM Requerida (`index.html`):
```html
<nav class="main-nav">
    <!-- Botón responsive móvil (hamburguesa) -->
    <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
    </button>
    
    <!-- Enlaces del Menú Principal -->
    <ul class="nav-links">
        <!-- 1. Enlace Directo a Inicio -->
        <li>
            <a href="#inicio" class="nav-link active" data-tab="inicio">Inicio</a>
        </li>
        
        <!-- 2. Dropdown de Estudio -->
        <li class="nav-dropdown">
            <button class="dropdown-trigger" aria-haspopup="true">
                Estudio <span class="chevron">▼</span>
            </button>
            <ul class="dropdown-menu">
                <li>
                    <a href="#aprendizaje" class="nav-link" data-tab="aprendizaje">🎓 Camino de Aprendizaje</a>
                </li>
                <li>
                    <a href="#gramatica" class="nav-link" data-tab="gramatica">🏛️ Gramática Básica</a>
                </li>
                <li>
                    <a href="#cultura" class="nav-link" data-tab="cultura">🏺 Cultura y Patrimonio</a>
                </li>
            </ul>
        </li>
        
        <!-- 3. Dropdown de Práctica Activa -->
        <li class="nav-dropdown">
            <button class="dropdown-trigger" aria-haspopup="true">
                Práctica <span class="chevron">▼</span>
            </button>
            <ul class="dropdown-menu">
                <li>
                    <a href="#alfabeto" class="nav-link" data-tab="alfabeto">🔤 Alfabeto Bengalí</a>
                </li>
                <li>
                    <a href="#vocabulario" class="nav-link" data-tab="vocabulario">🗣️ Vocabulario Práctico</a>
                </li>
                <li>
                    <a href="#conversaciones" class="nav-link" data-tab="conversaciones">💬 Simulador de Chats</a>
                </li>
            </ul>
        </li>
    </ul>
</nav>
```

---

## 2. Comportamiento Interactivo (CSS y JS)

### A. Comportamiento en Escritorio (Hover y Enfoque):
1.  **Apertura por Hover:** Al pasar el cursor sobre un elemento `.nav-dropdown`, el menú `.dropdown-menu` se revela suavemente mediante transiciones de opacidad y transformación de escala (`transform: translateY(0) scale(1)`).
2.  **Soporte de Accesibilidad:** El menú desplegable también debe mostrarse cuando un elemento obtiene el foco del teclado (mediante `:focus-within` o clic).
3.  **Rotación del Chevron:** El indicador visual `.chevron` rotará $180^\circ$ de forma suave cuando el dropdown se encuentre activo o abierto.

### B. Comportamiento en Dispositivos Móviles (Touch & Click Accordion y Drawer Lateral):
1.  **Activación de Menú Principal:** Al pulsar `.nav-toggle`, la barra `.nav-links` (con comportamiento de "sliding drawer") se desliza desde el lateral derecho cubriendo la pantalla verticalmente. Un efecto visual de "backdrop" oscurece el contenido subyacente para mejorar la concentración visual en la navegación.
2.  **Toggle de Desplegables:** En pantallas táctiles, pasar el cursor no es confiable. Al hacer clic en `.dropdown-trigger` en resoluciones móviles:
    - Se debe alternar la clase `.open` en el elemento padre `.nav-dropdown`.
    - Se abre la lista `.dropdown-menu` expandiendo su altura de manera suave (efecto acordeón).
    - El resto de dropdowns hermanos abiertos se cierran automáticamente para mantener el menú móvil compacto.
3.  **Cierre Automático:** Al hacer clic en cualquier sub-enlace `.nav-link` (por ejemplo, al cambiar de sección), se debe:
    - Cerrar la barra de navegación móvil (el drawer se desliza de vuelta).
    - Cerrar todos los submenús `.nav-dropdown` abiertos.
4.  **Cierre por Clic Fuera:** Si un dropdown o el menú móvil están abiertos y el usuario hace clic fuera (ej. en el contenedor oscuro / main), el menú móvil lateral y/o dropdowns se cierran.

---

## 3. Clases CSS Clave y Animaciones (`style.css`)

Se deben implementar las siguientes reglas estilísticas estéticas integradas con el tema visual de **Amar Bangla**:
-   `.dropdown-menu`: Posicionado absolutamente en escritorio, fondo blanco puro, bordes con radio suave, sombra premium (`box-shadow: var(--shadow-lg)`), borde sutil en verde de la bandera para un acabado premium.
-   `.dropdown-trigger`: Estilo de botón neutral, sin bordes toscos, alineado perfectamente con los demás enlaces del menú.
-   `.chevron`: Tamaño pequeño (`font-size: 0.7rem`), transición de rotación suave (`transition: transform 0.25s ease`).
-   `.nav-dropdown.open .chevron`, `.nav-dropdown:hover .chevron`: Activa `transform: rotate(180deg)`.

---

## 4. Modificaciones en el Enrutamiento SPA (`script.js`)

La lógica del enrutador de pestañas (`switchTab`) debe sincronizarse perfectamente:
1.  **Marcado Activo Inteligente:** Al activar una sección (por ejemplo `#gramatica`), se debe:
    - Agregar la clase `active` al enlace `<a href="#gramatica">`.
    - Agregar la clase `active` a su dropdown padre `.nav-dropdown` para indicar visualmente al usuario qué módulo principal está visualizando.
2.  **Limpieza de Clases:** Remover la clase `active` de todos los sub-enlaces y dropdowns padres que no estén en uso.
3.  **Sub-enrutamiento Dinámico (Gramática):** Si la URL contiene un prefijo anidado como `#gramatica-tiempos` o `#gramatica-posposiciones`, el sistema de enrutamiento redirigirá a la pestaña de gramática general y automáticamente activará la sub-pestaña interna correspondiente usando la función auxiliar `switchGrammarTab(tabId)`.

---

## 5. Plan de Pruebas y Validación E2E

Para garantizar que el nuevo menú superior sea indestructible y no introduzca regresiones en la navegación, se especifican las siguientes aserciones de Playwright y unitarias:

### A. Casos de Prueba Críticos:
-   **Test de Enrutamiento por Hash:** Validar que al cargar la página con `#aprendizaje` o `#vocabulario`, el enrutador lea el hash, active la sección correspondiente y marque como activo el dropdown contenedor.
-   **Test de Menú Móvil (Responsive):**
    -   Redimensionar el viewport a 375px (móvil).
    -   Comprobar que `.nav-links` está oculto.
    -   Pulsar `.nav-toggle`, comprobar que `.nav-links` gana la clase `.active`.
    -   Hacer clic en "Estudio ▾", verificar que se despliega el submenú e inyecta la clase `.open`.
    -   Hacer clic en "Camino de Aprendizaje" (`#aprendizaje`), certificar que la sección `#aprendizaje` es visible, y que tanto el menú móvil como el submenú acordeón se cierran automáticamente.
-   **Test de Cierre por Clic Fuera:** Abrir un dropdown en escritorio, hacer clic en el contenedor principal `main` y verificar que el desplegable se cierra inmediatamente.
\n## Deep Linking de Gramática desde Lecciones\nLa función `navigateToGrammar(tabId)` permite el enrutamiento cruzado desde la pantalla de visualización de una lección hacia sub-pestañas específicas de gramática, actualizando el Hash y restableciendo las pantallas previas sin perder estado.
