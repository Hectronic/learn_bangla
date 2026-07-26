# 📖 Fichas de Consulta Rápida, Favoritos y Buscador Global de Ayuda (Specs-First)

Este documento especifica el diseño, la arquitectura del DOM, el modelo de datos, el sistema de búsqueda, los favoritos y el botón flotante global para las **Fichas de Consulta Rápida** en **Amar Bangla**.

---

## 1. Concepto y Objetivos

El objetivo es proveer a Héctor de herramientas de referencia rápida altamente avanzadas y gamificadas:
1.  **Fichas de Consulta Rápida (Cheat Sheets - 8 Categorías):** Un compendio de 8 categorías fundamentales (Pronombres, Preguntas de Oro, Verbos de Supervivencia, Comandos de Tránsito, Números y Comercio, Alimentos Básicos, Estaciones/Clima y Cortesía/Convivencia) de fácil consulta desde el menú superior, enlazadas contextualizadas en las lecciones y con botones para escuchar mediante la reproducción de audio local (Local Audio Playback) `🔊`.
2.  **Buscador Integrado Inteligente:** Un campo de entrada de texto (`#fichas-search-input`) en la parte superior del modal que filtra en tiempo real términos en español, fonética o bengalí a lo largo de las 8 fichas temáticas de forma unificada.
3.  **Sistema de Favoritos (`⭐ Mis Favoritos`):** Permite a Héctor marcar con una estrella (`⭐`) cualquier término de las fichas para guardarlo en `localStorage` de forma persistente. Dichas fichas se reúnen dinámicamente en una pestaña virtual prioritaria `"favoritos"` visible al inicio de la barra lateral.
4.  **Botón Flotante de Acceso a Fichas (`#btn-global-fichas`):** Un botón flotante fijo en el extremo inferior derecho de la pantalla (al lado o apilado con el botón de scroll `🎯` en el Roadmap Hub, y visible globalmente en todas las pestañas) que despliega instantáneamente las Fichas Rápidas con un clic.
5.  **Botón Flotante Global "Ir a Lección Actual" (`#btn-global-current-lesson`):** Un botón fijo presente en todas las pestañas que redirige instantáneamente al visor de la lección en curso. Se oculta automáticamente cuando Héctor ya se encuentra dentro del visor o del quiz de la lección.

---

## 2. Modelo de Datos de las Fichas Rápidas (`FICHAS_DATA`)

Se estructurará una constante JavaScript en `script.js` con 8 colecciones completas e integrales. Cada fila contendrá un identificador único para poder gestionarla en favoritos:

```typescript
interface FichaFila {
    id: string; // Identificador único ej: "pronombres_0", "chofer_1"
    bangla: string;
    fonetica: string;
    espanol: string;
}

interface Ficha {
    id: string; // "favoritos" (virtual), "pronombres", "interrogativos", "verbos", "chofer", "numeros", "alimentos", "estaciones", "cortesia"
    titulo: string;
    icono: string;
    descripcion: string;
    filas: FichaFila[];
}
```

---

## 3. Estructura del DOM y Diseño de UI

### A. El Modal de Fichas de Consulta Rápida (`#fichas-rapidas-modal`)
Este componente se inyectará al final del `body` en `index.html`. Incorporará la barra de búsqueda en la parte superior, la grilla de selección de categorías y el visualizador de tarjetas de términos. 

Para **aprovechar óptimamente el tamaño de pantalla, garantizar un espacio de visualización razonable y evitar que el modal se desborde o salga de los límites de la pantalla** en monitores o teléfonos móviles:
1.  **Cota de Altura Máxima y Scroll Interno:** El contenedor del contenido (`.fichas-content-area`) se limitará a una altura máxima de **`420px`** con desbordamiento vertical automático (`overflow-y: auto`). Esto garantiza que la tarjeta modal mantenga siempre un tamaño compacto y perfectamente centrado dentro del navegador, sin estirarse verticalmente fuera de los bordes.
2.  **Partición en Dos Columnas (Grilla de Términos):** En lugar de una tabla lineal ancha, los términos se renderizan en una **grilla responsiva de dos columnas (`.fichas-terms-grid`)** en pantallas de escritorio, colapsando ordenadamente a una sola columna en pantallas móviles. Cada vocablo se muestra en una tarjeta compacta e interactiva (`.ficha-term-card`).

```html
<div id="fichas-rapidas-modal" class="modal-overlay hidden">
    <div class="modal-card fichas-modal-card">
        <button class="close-modal-btn" onclick="closeFichasModal()">×</button>
        
        <!-- BARRA DE BÚSQUEDA INTEGRADA -->
        <div class="fichas-search-container" style="margin-bottom: 1rem; width: 100%; position: relative;">
            <input type="text" id="fichas-search-input" placeholder="🔍 Buscar en todas las fichas (ej: gracias, bame, té, usted...)" oninput="filterFichasTerms()">
        </div>
        
        <div class="fichas-layout-wrapper">
            <!-- Sidebar / Pestañas de Fichas (Incluyendo Favoritos) -->
            <div class="fichas-sidebar" id="fichas-sidebar-tabs">
                <!-- Botones inyectados dinámicamente -->
            </div>
            <!-- Contenido de la Ficha Activa -->
            <div class="fichas-content-area">
                <div class="fichas-header-box" style="margin-bottom: 0.75rem;">
                    <span class="ficha-active-icon" id="ficha-active-icon">📖</span>
                    <div>
                        <h3 class="ficha-active-title" id="ficha-active-title">Ficha</h3>
                        <p class="ficha-active-desc" id="ficha-active-desc">Descripción...</p>
                    </div>
                </div>
                <!-- Grilla de Tarjetas de Términos (Dividido en dos columnas fluidas) -->
                <div id="fichas-terms-grid" class="fichas-terms-grid">
                    <!-- Tarjetas de términos inyectadas dinámicamente -->
                </div>
            </div>
        </div>
    </div>
</div>
```

---

### B. Botones Flotantes Globales e Integración de Esquinas
Se inyectarán de forma fija en el viewport:
1.  **FAB de Lección Actual (`#btn-global-current-lesson` - Abajo Izquierda):** Posicionado a `bottom: 2rem; left: 2rem;`. Fondo rojo de acento, con animación de respiración expansiva `breathPulse`. En móvil colapsa en un círculo con el rayo `⚡`.
2.  **FAB de Fichas Rápidas (`#btn-global-fichas` - Arriba Derecha):** Posicionado de forma fija en la esquina superior derecha (`top: 5.5rem; right: 2rem;` en PC, y `top: 4.5rem; right: 1rem;` en móvil), de modo que flote elegantemente justo debajo de la barra de cabecera pegajosa (sticky header). Fondo verde bandera (`#006A4E`), borde redondeado pill, y una sombra brillante expansiva (`box-shadow: 0 4px 15px rgba(0, 106, 78, 0.4)`). Al hacer clic llama a `openQuickCheatSheets()`. En móviles (≤ 580px) colapsa en un círculo compacto mostrando únicamente el icono del libro abierto `📖`.
3.  **FAB de Enfoque de Ruta (`#btn-scroll-to-active` - Abajo Derecha):** Se sitúa en la esquina inferior derecha (`bottom: 2rem; right: 2rem;`) dentro de la pestaña de Aprendizaje, quedando libre de solapamientos ya que el botón de Fichas se ha mudado a la esquina superior.

---

## 4. Integración y Enlaces Contextuales

### A. Integración en el Menú Superior (`Estudio ▾`)
Se agregará una nueva opción de submenú en el dropdown de **Estudio** en `index.html`:
*   `<li><a href="javascript:void(0)" class="nav-link" onclick="openQuickCheatSheets()">📖 Fichas de Consulta Rápida</a></li>`

### B. Enlaces Contextuales desde las Lecciones (Theory Sheets)
Dentro del visor de teoría se enlazan de forma contextual las 8 fichas utilizando `openQuickCheatSheets('categoriaId')` como gatillo de click.


### A. Pruebas Unitarias de Datos y DOM (`tests.html`):
1.  **Validación de `FICHAS_DATA`:** Comprobar que contiene exactamente las 5 colecciones de fichas y que ninguna fila posee valores nulos o vacíos.
2.  **Validación de Apertura de Ficha Específica:** Comprobar que al llamar a `openQuickCheatSheets('chofer')`, se despliega el modal, se activa la pestaña correspondiente, y la tabla contiene comandos de conductor como "Ekhane thamen".
3.  **Lógica del Botón Global:** Verificar que al pulsar el botón flotante `#btn-global-current-lesson`, se llama a `goToCurrentActiveLesson()`, abriendo el visor de la lección desbloqueada del curso.

### B. Pruebas E2E de Playwright (`tests/e2e/learn_bangla.spec.js`):
1.  **Prueba de Visibilidad Global del FAB:** Navegar por diferentes pestañas (Alfabeto, Vocabulario, Cultura) y comprobar que el botón `#btn-global-current-lesson` es visible. Comprobar que en la pestaña de Aprendizaje, al abrir una lección o quiz, el botón se oculta de forma automática.
2.  **Prueba de Clic en el FAB:** Hacer clic en el botón flotante global, verificar que la pantalla cambia de inmediato a la pestaña de Aprendizaje y abre directamente el visor de la lección unlocked en curso.
3.  **Prueba de Apertura de Fichas desde el Menú:** Simular clic en la opción "Fichas de Consulta Rápida" en el menú, verificar la visibilidad del modal y el correcto renderizado de las tablas de correspondencia con sus altavoces de pronunciación.
