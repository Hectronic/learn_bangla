# 📜 Sección de Historia de Bangladesh e Infografía Interactiva (Specs-First)

Este documento especifica el diseño, la arquitectura del DOM, el modelo de datos, la interactividad de la línea de tiempo y la validación de la nueva sección **Historia y Cronología** de **Amar Bangla**.

---

## 1. Concepto y Objetivos de Negocio

La historia de Bangladesh es indispensable para que Héctor Álvarez comprenda la identidad, el orgullo nacional y el discurso diplomático del país de cara a su mudanza. El objetivo es ofrecer una sección interactiva, visualmente espectacular ("eye-candy") y responsiva (pestaña `#historia`) que contenga:
1.  **Una Línea de Tiempo Interactiva (Infografía):** Un track visual de 6 grandes eras históricas, donde el usuario puede pulsar sobre cualquier bloque temporal para abrir su monografía interactiva en tiempo real.
2.  **Fichas Monográficas de Época:** Fact sheets detalladas para cada una de las 6 eras con su contexto de desarrollo, personajes y monumentos históricos clave.
3.  **Ecosistema de Audio Local (Local Audio Playback):** Integración de pronunciación audible mediante reproducción de audio local en términos históricos clave (ej: *Jahangirnagar*, *Mukti Bahini*, *Shaheed Minar*).

---

## 2. Modelo de Datos Históricos (`HISTORIA_DATA`)

Se definirá una colección structured en `script.js` con el contenido extraído de la carpeta de contexto del país:

```typescript
interface HitoMonumento {
    nombre: string;
    descripcion: string;
}

interface EraHistorica {
    id: string; // "antiguo", "mogol", "colonial", "lengua", "liberacion", "moderno"
    numero: number;
    titulo: string;
    periodo: string;
    icono: string;
    resumenCorto: string; // Para la tarjeta de la línea de tiempo
    contextoDetallado: string; // HTML enriquecido con teoría
    personajesClave: string[];
    monumentos: HitoMonumento[];
    pronunciaciones?: { termino: string; bengali: string; }[];
}
```

### Las 6 Grandes Eras Históricas de Bangladesh:

1. **`antiguo` (Periodo Antiguo y Medieval - Prehistoria a 1576):**
   - **Título:** Periodo Antiguo y Medieval
   - **Periodo:** Prehistoria - 1576
   - **Icono:** 🏺
   - **Hitos:** Raíces en Wari-Bateshwar (450 a.C.), Gangaridai deteniendo el avance de Alejandro Magno, el glorioso Imperio Pala (budista), Somapura Mahavihara y el surgimiento de la literatura medieval (Charyapada).

2. **`mogol` (Periodo Mogol - 1576 a 1757):**
   - **Título:** Periodo Mogol
   - **Periodo:** 1576 - 1757
   - **Icono:** 🕌
   - **Hitos:** Derrota de los sultanes de Bengala por Akbar el Grande, designación de Dhaka como capital de la provincia como "Jahangirnagar" (1610), auge y comercio de la mítica muselina y la construcción del Fuerte de Lalbagh.

3. **`colonial` (Periodo Colonial Británico - 1757 a 1947):**
   - **Título:** Periodo Colonial Británico
   - **Periodo:** 1757 - 1947
   - **Icono:** 💂
   - **Hitos:** Traición en la Batalla de Plassey por Mir Jafar contra Siraj-ud-Daulah, desindustrialización forzada, hambrunas de 1770 y 1943, y el surgimiento del "Renacimiento de Bengala" liderado por Rabindranath Tagore.

4. **`lengua` (Pakistán Oriental y la Lengua - 1947 a 1971):**
   - **Título:** Pakistán Oriental y la Lengua
   - **Periodo:** 1947 - 1971
   - **Icono:** 🇵🇰
   - **Hitos:** Marginación política bajo Pakistán, el Movimiento de la Lengua del 21 de febrero de 1952 (nacimiento del Shaheed Minar y del Día Internacional de la Lengua Materna), y el surgimiento de Sheikh Mujibur Rahman.

5. **`liberacion` (Guerra de Liberación - 1971):**
   - **Título:** Guerra de Liberación
   - **Periodo:** 1971
   - **Icono:** 🇧🇩
   - **Hitos:** Operación Searchlight (genocidio), resistencia popular y heroica de la guerrilla de los Mukti Bahini, y la victoria soberana el 16 de diciembre de 1971 consagrada en el monumento Jatiyo Smriti Soudho.

6. **`moderno` (Bangladesh Moderno - 1972 - Presente):**
   - **Título:** Bangladesh Moderno
   - **Periodo:** 1972 - Presente
   - **Icono:** 🏙️
   - **Hitos:** Reconstrucción, crecimiento textil global, microcréditos de Muhammad Yunus (Premio Nobel de la Paz), el levantamiento estudiantil de agosto de 2024 contra el régimen autocrático y la transición hacia una nueva era institucional.

---

## 3. Estructura del DOM y Maquetación de la Sección `#historia`

La sección se inyectará en `<section id="historia" class="tab-content">` y constará de tres áreas principales:
-   **Encabezado de Sección:** Título y descripción corta sobre la herencia del delta de Bengala.
-   **La Línea de Tiempo Interactiva (Infografía):** Una fila horizontal de 6 tarjetas de era (`.timeline-track`), que colapsa verticalmente en móvil con un conector vertical. La era activa obtiene una clase `.active` (borde verde, resplandor glowing y chevron de selección).
-   **El Panel de Detalle Monográfico (`#history-detail-panel`):** Una gran ficha premium interactiva que se renderiza dinámicamente con el contenido de la era seleccionada.

```html
<section id="historia" class="tab-content">
    <div class="section-header" style="text-align: center; margin-bottom: 2rem;">
        <h2>Historia y Cronología de Bangladesh <span class="bengali-script">ইতিহাস</span></h2>
        <p>Explora las capas históricas, reinos, la resistencia lingüística y el delta de Bengala a través de nuestra infografía interactiva.</p>
    </div>

    <!-- 1. INFOGRAFÍA INTERACTIVA (LÍNEA DE TIEMPO) -->
    <div class="timeline-container">
        <div class="timeline-connector-line"></div>
        <div class="timeline-track" id="history-timeline-track">
            <!-- Tarjetas de era inyectadas dinámicamente -->
        </div>
    </div>

    <!-- 2. PANEL DE DETALLE MONOGRÁFICO (FICHA ACTIVA) -->
    <div id="history-detail-panel" class="panel-card history-detail-card">
        <!-- Rellenado dinámicamente al hacer clic en una era -->
    </div>
</section>
```

#### Estructura de una Tarjeta de Era de la Línea de Tiempo:
```html
<div class="timeline-node-card [active]" onclick="selectHistoryEra('mogol')">
    <div class="timeline-node-icon">🕌</div>
    <span class="timeline-node-period">1576 - 1757</span>
    <h4 class="timeline-node-title">Periodo Mogol</h4>
    <p class="timeline-node-desc">Bengala como el paraíso de las naciones y cuna de la muselina.</p>
    <div class="timeline-selection-indicator">▼</div>
</div>
```

---

## 4. Estilos Visuales Premium (`style.css`)

Se aplicarán las siguientes clases estéticas para lograr un diseño espectacular:
-   `.timeline-container`: Contenedor relativo que aloja el track de eras. En escritorio, utiliza `display: flex; gap: 1rem; overflow-x: auto; padding: 1.5rem 0.5rem;` con un scroll horizontal estético y suave.
-   `.timeline-node-card`: Tarjeta compacta e interactiva, con fondo blanco, bordes redondeados y sombra sutil.
    -   `hover`: `transform: translateY(-5px); box-shadow: var(--shadow-md);`.
    -   `active`: Borde de 3px verde bandera (`#006A4E`), fondo verde pastel claro, y revelado del chevron indicador `▼` apuntando al panel de abajo.
-   `.timeline-connector-line`: Línea horizontal absoluta en escritorio (`left: 0; right: 0; top: 50%; height: 3px; background: var(--border-color); z-index: 1;`) y vertical en móvil.
-   `.history-detail-card`: Gran ficha estructurada con un borde superior verde o degradado, con tipografía refinada, listado de personajes clave con iconos y una sección de monumentos emblemáticos del país en tarjetas de fácil lectura.
-   **Adaptabilidad Móvil (≤ 768px):**
    -   La línea de tiempo se colapsa verticalmente: `.timeline-container` cambia a `flex-direction: column;`.
    -   La línea de guía `.timeline-connector-line` se posiciona de forma vertical en el extremo izquierdo (`left: 28px; width: 3px; height: 100%;`).
    -   Las tarjetas `.timeline-node-card` ganan el 100% de ancho, se alinean horizontalmente y el chevron de selección cambia a `►` (derecha) apuntando al detalle, asegurando una lectura limpia en teléfonos móviles.

---

## 5. Integración de Navegación

### A. Menú Superior dropdown (`Estudio ▾`)
Se agregará como el cuarto enlace del dropdown de **Estudio**:
*   `<li><a href="#historia" class="nav-link" data-tab="historia" onclick="switchTab('historia')">📜 Historia de Bangladesh</a></li>`

### B. Enrutamiento SPA (`script.js`)
*   Se agregará el soporte de redirección en `switchTab('historia')` para inicializar y renderizar por defecto la primera era histórica (`antiguo`).

---

## 6. Plan de Pruebas y Validación (QA)

### A. Pruebas Unitarias de Datos y DOM (`tests.html`):
1.  **Validación de `HISTORIA_DATA`:** Comprobar que contiene las 6 eras de Bangladesh con todos sus campos completos (título, periodo, icono, monumentos).
2.  **Validación de Selección de Era:** Comprobar que al llamar a `selectHistoryEra('liberacion')`, la tarjeta de era gana la clase `.active`, y el panel `#history-detail-panel` renderiza la Guerra de Liberación de 1971 y los Mukti Bahini con sus audios funcionales.

### B. Pruebas E2E de Playwright (`tests/e2e/learn_bangla.spec.js`):
1.  **Navegación al Módulo:** Hacer clic en la pestaña de "Historia de Bangladesh" bajo el dropdown de Estudio, verificar que se muestra la sección `#historia` y por defecto se carga el detalle de la Época Antigua.
2.  **Interacción de la Línea de Tiempo:** Hacer clic en la tarjeta Mogol en el track, certificar que se carga el detalle de Lalbagh Fort y Jahangirnagar.
3.  **Responsividad en Móvil:** Cambiar viewport a móvil, verificar que el track colapsa verticalmente y que las tarjetas se leen perfectamente sin desbordes.
