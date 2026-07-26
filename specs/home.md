# 🏠 Sección de Inicio / Página de Destino (Home)

Este documento especifica el diseño, la estructura del DOM, las clases de estilo y las interacciones para la nueva **Pestaña de Inicio (`#inicio`)** en la Single Page Application (SPA) de **Amar Bangla**.

---

## 1. Concepto y Objetivos

La página de inicio debe actuar como un portal dinámico, amigable y sumamente interactivo para el usuario. Su objetivo principal es **destacar con fuerza el "Modo Aprendizaje"** y facilitar el acceso intuitivo e inmediato a las distintas herramientas de estudio de la aplicación, guiándolo de manera inteligente para su preparación antes del viaje a Bangladesh.

Para ello, la página se divide en tres secciones principales:
1.  **Hero Section / Acciones Principales:** Presentación del idioma y accesos de alta visibilidad para la ruta estructurada.
2.  **Método Recomendado: Preparación Gamificada:** Una sección destacada para iniciar el camino interactivo por unidades o acceder directamente a los dos gimnasios de práctica (números y letras).
3.  **Herramientas de Estudio y Práctica Libre:** Una grilla fluida para explorar secciones libres a gusto del usuario.
4.  **Cierre Dinámico (Carrusel de Trivia con Auto-avance):** Carrusel interactivo y elegante de 10 preguntas culturales con barra de progreso glowing de auto-avance e inteligente control de pausa.

---

## 2. Estructura del DOM (`index.html` - `#inicio`)

El contenedor principal de la pestaña de inicio se estructurará de la siguiente manera:

```html
<section id="inicio" class="tab-content active">
    <!-- Hero Section -->
    <div class="hero-section">
        <div class="hero-text">
            <h2>Bienvenido a tu viaje de aprendizaje de Bangla</h2>
            <p>El bengalí (o Bangla) es el quinto idioma nativo más hablado del mundo, con más de 250 millones de hablantes. Es una lengua hermosa, poética, declarada Patrimonio Cultural de la Humanidad por su lucha histórica por su identidad.</p>
            <p>Hemos diseñado este espacio para que aprendas de manera elegante, visual y sin complicaciones innecesarias. Explora el alfabeto, practica con conversaciones interactivas de la vida real, memoriza vocabulario con tarjetas interactivas y sumérgete en una cultura rica e inolvidable.</p>
            
            <!-- Acciones del Hero Modificadas -->
            <div class="hero-actions">
                <button class="btn btn-primary btn-glowing" onclick="switchTab('aprendizaje')">🎓 Iniciar Camino de Aprendizaje</button>
                <button class="btn btn-secondary" onclick="switchTab('conversaciones')">🗣️ Diálogos de Situación</button>
            </div>
        </div>
        <div class="hero-visual">
            <div class="bangladesh-card">
                <div class="card-badge">Dato del País</div>
                <h3>Bangladesh <span class="bengali-script">বাংলাদেশ</span></h3>
                <p><strong>Capital:</strong> Dhaka (Daca)</p>
                <p><strong>Población:</strong> ~170 Millones</p>
                <p><strong>Moneda:</strong> Taka (BDT, ৳)</p>
                <p><strong>Idioma Oficial:</strong> Bangla (100%)</p>
                <hr>
                <p class="quote">"El idioma de los poetas, los ríos y la resistencia."</p>
            </div>
        </div>
    </div>

    <!-- SECCIÓN NUEVA: Método Recomendado (Preparación Gamificada) -->
    <div class="home-section-header">
        <h3>🎯 Método Recomendado: Preparación Gamificada</h3>
        <p>Optimiza tu tiempo antes de tu mudanza con estos tres pilares interactivos de alta retención:</p>
    </div>

    <div class="learning-methods-grid">
        <!-- Tarjeta 1: Ruta Principal -->
        <div class="method-featured-card recommendation" onclick="switchTab('aprendizaje')">
            <div class="method-card-badge">RECOMENDADO</div>
            <div class="method-card-icon">🎓</div>
            <h4>Ruta Principal: Camino de Aprendizaje</h4>
            <p>Sigue nuestro plan paso a paso. 14 lecciones interactivas cortas, quizzes de refuerzo con sonido, y 2 Exámenes de Hito para ganar Insignias de Oro 🏅.</p>
            <button class="method-action-btn">Iniciar Ruta →</button>
        </div>

        <!-- Tarjeta 2: Gimnasio de Números -->
        <div class="method-featured-card" onclick="switchTab('aprendizaje'); openGym('numeros');">
            <div class="method-card-badge active-gym">GIMNASIO ACTIVO</div>
            <div class="method-card-icon">🔢</div>
            <h4>Entrenamiento Comercial: Gimnasio de Números</h4>
            <p>Domina los números del mercado. Conversor dinámico a dígitos bengalíes, pronunciación fonética subcontinental de grandes cantidades, reproducción de audios locales y juego rápido de agilidad mental.</p>
            <button class="method-action-btn">Practicar Números →</button>
        </div>

        <!-- Tarjeta 3: Gimnasio de Letras -->
        <div class="method-featured-card" onclick="switchTab('aprendizaje'); openGym('letras');">
            <div class="method-card-badge active-gym">GIMNASIO ACTIVO</div>
            <div class="method-card-icon">🔤</div>
            <h4>Entrenamiento de Memoria: Gimnasio de Letras</h4>
            <p>Entrena tu cerebro para memorizar y asociar rápidamente los complejos caracteres del alfabeto con su respectivo sonido fonético.</p>
            <button class="method-action-btn">Practicar Letras →</button>
        </div>
    </div>

    <!-- SECCIÓN NUEVA: Herramientas de Estudio y Práctica Libre -->
    <div class="home-section-header">
        <h3>📚 Herramientas de Estudio y Práctica Libre</h3>
        <p>Explora a tu propio ritmo los diversos módulos especializados y recursos libres del curso:</p>
    </div>

    <div class="study-resources-grid">
        <!-- 1. El Alfabeto Bengalí -->
        <div class="resource-card" onclick="switchTab('alfabeto')">
            <div class="resource-icon yellow">অ</div>
            <h4>El Alfabeto Bengalí</h4>
            <p>Explora la lista completa de consonantes y vocales, reproduce audios nativos y practica palabras destacadas.</p>
        </div>

        <!-- 2. Vocabulario por Flashcards -->
        <div class="resource-card" onclick="switchTab('vocabulario')">
            <div class="resource-icon red">🎴</div>
            <h4>Vocabulario por Flashcards</h4>
            <p>Aprende más de 100 palabras con tarjetas 3D que dicen su audio automáticamente al voltearse. Buscador inteligente integrado.</p>
        </div>

        <!-- 3. Simulador de Chats -->
        <div class="resource-card" onclick="switchTab('conversaciones')">
            <div class="resource-icon teal">💬</div>
            <h4>Simulador de Chats</h4>
            <p>Interacciones reales con ramificaciones y toma de decisiones para entrenar tu oído en calles, tiendas y taxis.</p>
        </div>

        <!-- 4. Gramática de Supervivencia -->
        <div class="resource-card" onclick="switchTab('gramatica')">
            <div class="resource-icon purple">🏛️</div>
            <h4>Gramática de Supervivencia</h4>
            <p>Descubre la sintaxis SOV, los niveles de formalidad de respeto, partículas de posición e indicaciones de viaje.</p>
        </div>

        <!-- 5. Cultura y Guías del País -->
        <div class="resource-card" onclick="switchTab('cultura')">
            <div class="resource-icon green">🏺</div>
            <h4>Cultura y Guías del País</h4>
            <p>Sumergimiento cultural indispensable sobre Rickshaws, té de Sylhet, la revolución reciente de 2024, protocolo y modales.</p>
        </div>
    </div>

    <!-- Carrusel de Trivia / Auto-avance -->
    <div class="quiz-preview-card">
        <div class="quiz-header">
            <span id="trivia-progress" class="trivia-progress">Pregunta 1 de 10</span>
        </div>
        <h3>¿Cuánto sabes de Bangladesh?</h3>
        
        <div class="trivia-carousel">
            <button class="trivia-nav-btn trivia-prev" onclick="prevTrivia()" aria-label="Pregunta anterior">‹</button>
            <div class="trivia-body">
                <p id="trivia-question">¿Sabías por qué el 21 de febrero es el Día Internacional de la Lengua Materna?</p>
                <div class="trivia-answer" id="trivia-answer-container" style="display: none;">
                    <p><strong>Respuesta:</strong> En este día del año 1952, estudiantes de la Universidad de Dhaka se manifestaron y dieron sus vidas para exigir que el Bangla fuera reconocido como idioma oficial. Por este heroísmo único, la UNESCO declaró el 21 de febrero como el Día Internacional de la Lengua Materna.</p>
                </div>
            </div>
            <button class="trivia-nav-btn trivia-next" onclick="nextTrivia()" aria-label="Siguiente pregunta">›</button>
        </div>
        
        <div class="trivia-action-wrapper">
            <button class="btn btn-sm btn-outline" id="btn-reveal-trivia" onclick="revealTrivia()">Descubrir la respuesta</button>
        </div>
    </div>
</section>
```

---

## 3. Especificación de Diseño y Estilo CSS (`style.css`)

Para integrar este diseño premium de forma coherente con la paleta e identidad visual de la aplicación:

### A. Botón Principal con Efecto "Glowing"
-   Selector: `.hero-actions .btn-primary` o `.btn-glowing`.
-   Sombra resplandeciente: `box-shadow: 0 0 15px rgba(0, 106, 78, 0.4);`
-   Efectos de hover suaves (`transition: all 0.3s ease;`) para aumentar la escala (`transform: translateY(-2px);`) e intensificar el brillo.

### B. Grilla de Métodos de Aprendizaje (`.learning-methods-grid`)
-   Layout: CSS Grid.
-   Columnas: `grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));`
-   Espaciado (`gap`): `1.5rem`.
-   Margen inferior para separar secciones: `3.5rem`.

### C. Tarjeta Premium de Método Destacado (`.method-featured-card`)
-   Fondo: `#ffffff` (blanco puro).
-   Borde: Borde sutil general y un destaque superior especial para diferenciar la recomendación de los gimnasios activos.
    -   La tarjeta con clase `.recommendation` tendrá un borde superior de color verde de la bandera (`#006A4E`).
    -   Las tarjetas de gimnasio tendrán un borde superior de color ámbar o el rojo de la bandera (`#F42A41`).
-   Badges: Etiquetas visuales pequeñas al inicio de cada tarjeta para indicar "RECOMENDADO" o "GIMNASIO ACTIVO" en mayúsculas negritas con esquinas redondeadas y colores suaves.
-   Hover interactivo:
    -   Efecto de elevación: `transform: translateY(-5px);`
    -   Sombra realzada: `box-shadow: var(--shadow-lg);`
    -   Cursor: Pointer (`cursor: pointer`).
-   Botón de acción inferior (`.method-action-btn`): Alineado estéticamente al pie de la tarjeta, con tipografía nítida y flechas indicadoras (`→`).

### D. Grilla de Recursos Libres de Estudio (`.study-resources-grid`)
-   Layout: CSS Grid.
-   Distribución: 5 columnas en resoluciones de escritorio grandes (`grid-template-columns: repeat(5, 1fr);`), colapsando suavemente según el ancho disponible (`repeat(auto-fit, minmax(200px, 1fr));`).
-   Cards (`.resource-card`): Tarjetas compactas e intuitivas con un icono circular de color de fondo adaptado (amarillo, rojo, verde, morado, etc.), título legible, descripción corta y cursor interactivo con elevación suave al hacer hover.

### E. Adaptabilidad Móvil (Responsive)
-   Ambas grillas se adaptarán mediante media queries para asegurar una excelente legibilidad en dispositivos verticales de hasta 768px de ancho, colapsando ordenadamente a una sola columna si es necesario y reduciendo los paddings de manera proporcional.

---

## 4. Plan de Pruebas y Aserciones

Para asegurar que estos cambios no causen regresiones ni rompan interacciones esperadas:
1.  **Test de Visibilidad de Inicio:** Comprobar que todos los componentes nuevos de la pestaña `#inicio` se renderizan correctamente al cargar la aplicación.
2.  **Test de Redirecciones (Acciones del Hero):**
    -   Simular clic en "🎓 Iniciar Camino de Aprendizaje" y validar que activa la pestaña `#aprendizaje`.
    -   Simular clic en "🗣️ Diálogos de Situación" y validar que activa la pestaña `#conversaciones`.
3.  **Test de Redirecciones (Gimnasios):**
    -   Simular clic en "Entrenamiento Comercial: Gimnasio de Números" y certificar que activa la pestaña `#aprendizaje` y muestra la pantalla `#aprendizaje-numeros-screen`.
    -   Simular clic en "Entrenamiento de Memoria: Gimnasio de Letras" y certificar que activa la pestaña `#aprendizaje` y muestra la pantalla `#aprendizaje-letras-screen`.
4.  **Test de Recursos Libres:** Validar que los 5 botones de la grilla `.study-resources-grid` redirigen correctamente a sus correspondientes pestañas (`#alfabeto`, `#vocabulario`, `#conversaciones`, `#gramatica`, `#cultura`).
