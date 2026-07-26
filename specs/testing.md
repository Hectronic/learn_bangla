# 🧪 Plan de Pruebas y Validación (Client-Side Test Suite)

Este documento especifica cómo asegurar que la lógica de nuestra SPA de aprendizaje funcione a la perfección, sin errores de renderizado ni fallas de flujo en el simulador de chat o en los filtros de categorías.

---

## 1. Estrategia de Pruebas Autocontenida (`tests.html`)

Dado que este proyecto está diseñado para funcionar de manera autónoma sin servidores de backend ni herramientas de compilación complejas (como Webpack o Vite), se implementará un entorno de pruebas **directamente ejecutable en el navegador**.

Creamos un archivo llamado `tests.html` que:
1.  Importa una suite de tests sencilla (o aserciones JS Vanilla con un reporter visual simple en HTML).
2.  Importa el código de datos e inicialización de la app.
3.  Crea un entorno DOM "fantasma" (*mock shadow DOM*) o interactúa con contenedores ocultos para simular eventos de clic y validar cómo se renderizan los elementos.

---

## 2. Casos de Prueba Críticos (Test Cases)

La suite de pruebas debe cubrir, como mínimo, los siguientes escenarios de aserciones:

### A. Enrutamiento SPA y Navegación
- **Test 1:** La carga de la página inicial activa por defecto el tab `#inicio`.
- **Test 2:** La llamada a `switchTab('alfabeto')` oculta todas las secciones excepto `#alfabeto` y le asigna la clase `active`.
- **Test 3:** Al cambiar de pestaña, el enlace del menú correspondiente (`.nav-link[data-tab="..."]`) recibe la clase `.active` y el resto la pierde.

### B. Módulo del Alfabeto
- **Test 4:** Al filtrar por `vowels` (vocales), se deben renderizar exactamente **11 tarjetas** en `#alphabet-container`.
- **Test 5:** Cada tarjeta generada debe contener un carácter (`.letter-main`), su nombre, el sonido y un ejemplo en bengalí no vacío.
- **Test 6:** Al filtrar por `consonants` (consonantes), se deben cargar correctamente las consonantes del dataset sin elementos huérfanos.

### C. Módulo de Vocabulario (Flashcards 3D)
- **Test 7:** Al hacer clic en un botón de categoría (ej: "numeros"), se renderizan solo las tarjetas de esa categoría.
- **Test 8:** Al hacer clic sobre el contenedor `.vocab-card-wrapper`, la clase `.flipped` se alterna (añade o quita) correctamente en el elemento hijo `.vocab-card`.

### D. Simulador de Conversaciones
- **Test 9:** El número total de situaciones conversacionales disponibles en el selector debe ser exactamente **13**.
- **Test 10:** Al cambiar de conversación en la barra lateral, se limpia el contenedor del chat, el paso actual se reinicia a `0` y se inyecta automáticamente el primer diálogo.
- **Test 11:** Al presionar el botón de "Siguiente Mensaje ➜", se añade correctamente un nuevo elemento `.chat-bubble-wrapper` en el chat y se actualiza el paso.
- **Test 12:** Cuando se llega al final de los mensajes de una conversación, el botón de "Siguiente" queda visualmente inactivo y no inyecta más burbujas.
- **Test 13:** Desmarcar la casilla "Español" o "Pronunciación" añade las clases `hide-spanish` y `hide-pronunciation` a `#chat-container`.

---

## 3. Arquitectura del Reporter de Pruebas (Mini Test Runner)

Para no agregar herramientas pesadas que obliguen al usuario a tener `npm install`, diseñaremos un mini-framework de aserciones HTML Vanilla en `tests.html` ultra elegante:

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Amar Bangla - Test Suite</title>
    <style>
        body { font-family: system-ui, sans-serif; background: #faf9f6; color: #1e293b; padding: 2rem; }
        .test-card { background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
        .test-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #edf2f7; padding-bottom: 0.5rem; margin-bottom: 0.5rem; }
        .test-title { font-weight: bold; font-size: 1.1rem; }
        .badge { padding: 0.25rem 0.6rem; border-radius: 4px; font-size: 0.8rem; font-weight: bold; }
        .badge.pass { background: #d4edda; color: #155724; }
        .badge.fail { background: #f8d7da; color: #721c24; }
        .error-log { font-family: monospace; background: #1e293b; color: #f8f8f2; padding: 0.75rem; border-radius: 4px; margin-top: 0.5rem; font-size: 0.85rem; overflow-x: auto; }
        .summary-box { background: #e6f3f0; border: 1px solid #006A4E; padding: 1rem; border-radius: 8px; margin-bottom: 2rem; }
    </style>
</head>
<body>
    <header>
        <h1>Pruebas de Validación Científica - Amar Bangla 🧪</h1>
        <p>Entorno de aseguramiento de calidad autocontenido (Client-Side).</p>
    </header>

    <div class="summary-box" id="summary">
        Ejecutando pruebas...
    </div>

    <div id="test-results"></div>

    <!-- Contenedores Mock ocultos para simular el DOM de la aplicación real sin interferir -->
    <div id="fixtures" style="display: none;">
        <div id="inicio" class="tab-content"></div>
        <div id="alfabeto" class="tab-content">
            <div id="alphabet-container"></div>
            <button class="subnav-btn" onclick="filterAlphabet('vowels')"></button>
            <button class="subnav-btn" onclick="filterAlphabet('consonants')"></button>
        </div>
        <div id="conversaciones" class="tab-content">
            <ul id="conversation-selector"></ul>
            <h3 id="active-conv-title"></h3>
            <div id="chat-container"></div>
            <input type="checkbox" id="toggle-spanish" checked>
            <input type="checkbox" id="toggle-pronunciation" checked>
            <button id="btn-next-bubble"></button>
        </div>
        <div id="vocabulario" class="tab-content">
            <div id="vocab-container"></div>
            <button class="cat-btn" onclick="filterVocab('saludos')"></button>
            <button class="cat-btn" onclick="filterVocab('numeros')"></button>
        </div>
    </div>

    <!-- Cargar datasets y lógica reales -->
    <script src="script.js"></script>
    
    <!-- Script de ejecución de pruebas -->
    <script>
        // ... Lógica del mini-framework y aserciones ...
    </script>
</body>
</html>
```

Con este esquema de `tests.html`, el usuario puede abrir el archivo localmente en cualquier navegador para ver una consola visual interactiva con el estado de todas las pruebas unitarias y de integración.

---

## 4. Pruebas de Extremo a Extremo (E2E) de Alta Fidelidad con Playwright

Para garantizar la máxima robustez en navegadores reales bajo condiciones reales de usuario, se diseña un conjunto de pruebas **End-to-End (E2E)** utilizando **Playwright**.

### 1. Cobertura de las Especificaciones (1-to-1):
Las pruebas de Playwright cubrirán las especificaciones de extremo a extremo de forma meticulosa:
-   **Enrutamiento y Navegación SPA:** Validar que los clics en la barra de navegación cambien correctamente la sección visible en el DOM, actualicen la clase `.active`, y sincronicen el hash de la URL (`#alfabeto`, `#vocabulario`, etc.).
-   **Menú Responsive (Móvil):** Simular una vista móvil (ej: viewport de 375px), abrir el menú hamburguesa con `.nav-toggle`, hacer clic en un enlace y verificar que el menú se cierra automáticamente y cambia la pestaña.
-   **Módulo del Alfabeto:** Comprobar que los botones de sub-navegación carguen exactamente las 11 vocales o las consonantes de forma dinámica, y que cada tarjeta renderice sus botones de audio `🔊`.
-   **Buscador Inteligente y Flashcards:**
    -   Validar que al hacer clic en una tarjeta de vocabulario, se active el audio y reciba la clase `.flipped`, revelando el texto en caracteres bengalíes en la cara trasera (`.vocab-bangla-back`).
    -   Ingresar texto en el buscador (ej. "agua") y verificar que se filtre al instante a la tarjeta de "Agua / Pani".
    -   Buscar un término ficticio, comprobar que aparezca el mensaje de "Sin resultados" y validar que al hacer clic en "Restablecer" se limpie la búsqueda y se muestren las tarjetas normales.
-   **Simulador de Conversaciones:** Cargar un diálogo de las 13 situaciones (ej. "Tomar un Rickshaw"), avanzar pulsando "Siguiente" comprobando que se inyectan las burbujas correctas, y silenciar las traducciones validando los toggles.

### 2. Configuración del Entorno de Playwright:
El proyecto contará con:
-   `package.json`: Definición de scripts para lanzar las pruebas (`npm run test:e2e` y `npm run test:e2e:ui`).
-   `playwright.config.js`: Configuración del servidor web local ligero que sirva `index.html` estáticamente durante la ejecución de los tests.
-   `tests/e2e/learn_bangla.spec.js`: Archivo con la lógica secuencial y aserciones E2E de Playwright.

---

## 5. El Subagente Experto de Pruebas (`@spec-tester`)

Para garantizar que cada nuevo cambio, refactorización o adición a las especificaciones cuente con pruebas robustas y verifique la estabilidad del sistema, se introduce un subagente de IA dedicado a las pruebas.

### 1. Mandato y Objetivos:
El subagente `@spec-tester` operará bajo los siguientes mandatos:
-   **Análisis Preventivo:** Cada vez que se le delegue una tarea, primero analizará las especificaciones vigentes en la carpeta `specs/` para conocer el comportamiento teórico.
-   **Ejecución Completa de Pruebas:** Es el encargado oficial de correr la suite de pruebas locales (`tests.html`) y de extremo a extremo (`npm run test:e2e` en Playwright).
-   **Ampliación de Cobertura (1-to-1):** Si el cambio introduce nuevas características, el subagente debe escribir inmediatamente las aserciones correspondientes en `tests.html` y en `tests/e2e/learn_bangla.spec.js`.
-   **Cero Regresiones:** El subagente no dará por terminada su tarea hasta certificar que el 100% de las pruebas pasan exitosamente sin errores ni fallos en consola.


