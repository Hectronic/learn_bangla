# Amar Bangla 🇧🇩 - Mi Bengalí

**Amar Bangla** (Mi Bengalí) es una aplicación web interactiva de página única (SPA), elegante y responsiva, diseñada para enseñar de manera sencilla e intuitiva el alfabeto bengalí, vocabulario esencial estructurado por situaciones cotidianas y la cultura de Bangladesh.

Este proyecto está construido bajo una filosofía de **cero dependencias de servidor** (Client-Side Puro), utilizando únicamente **HTML5, CSS3 Vanilla y JavaScript Moderno (ES6+)**.

---

## 🚀 Características Principales

1.  **🔤 Módulo del Alfabeto:**
    -   Explora las 11 vocales básicas (*Shoroborno*) y una selección de las consonantes más utilizadas (*Byonjonborno*).
    -   Cada letra cuenta con su nombre, sonido fonético, un ejemplo práctico en bengalí y un botón de reproducción de **audio nativo y profesional con acento de Bangladesh** (vía Google Translate TTS).

2.  **🎴 Flashcards Interactivas 3D por "Zonas":**
    -   Aprende vocabulario y frases útiles clasificados en categorías y zonas reales de supervivencia urbana: *Saludos*, *Números*, *Súper (Supermercado)*, *Bazar (Mercado tradicional)*, *En la Calle* y *Taxi / Rickshaw*.
    -   **Giro 3D Responsivo:** Haz clic en cualquier tarjeta de memorización para girarla. Al voltearse, **se pronuncia automáticamente** la palabra mediante síntesis de voz neuronal.
    -   La cara trasera muestra, además de la transcripción fonética y la traducción, la **escritura bengalí original** (`.vocab-bangla-back`) para reforzar el reconocimiento visual del script.

3.  **🔍 Buscador Inteligente en Tiempo Real:**
    -   Filtra al instante las tarjetas de estudio escribiendo en español, pronunciación o caracteres bengalíes (ej: buscas "agua", "taxi", "rasta" o "ধন্যবাদ").
    -   Cuenta con un diseño responsivo, botón de limpieza rápida y pantallas descriptivas de "Sin resultados".

4.  **💬 Simulador de Conversaciones Reales (Chat):**
    -   Práctica oraciones y diálogos interactivos simulando **13 situaciones reales** en Bangladesh (negociar un rickshaw en Dhaka, pedir comida tradicional, cambiar takas, emergencias médicas, clima monzónico, etc.).
    -   Mensajes secuenciales estilo burbuja de chat con controles para ocultar de forma reactiva la traducción al español o la transliteración.

5.  **🇧🇩 Trivias de Inicio:**
    -   Widget dinámico con trivias históricas y culturales interesantes (como el origen del Día de la Lengua Materna) para sumergirse en la rica cultura de Bangladesh.

---

## 🛠️ Cómo Ejecutar la Aplicación

Dado que es una SPA estática, no requiere compilación ni servidores de base de datos:

1.  Clona este repositorio o descarga sus archivos.
2.  **¡Simplemente abre `index.html` en tu navegador de preferencia!** Así de fácil.

---

## 🧪 Estrategia de Pruebas y Aseguramiento de Calidad (QA)

El proyecto cuenta con una sólida arquitectura de pruebas en pirámide, detallada en el plan técnico [openspec/specs/testing/spec.md](openspec/specs/testing/spec.md):

### 1. Pruebas Locales en el Navegador (`tests.html`):
-   Un arnés de pruebas ligero y autocontenido.
-   Ejecuta **16 aserciones de integración y unitarias** comprobando el enrutamiento SPA, los filtros de categorías, el simulador de chat y el buscador inteligente.
-   **Cómo probar:** Simplemente abre el archivo `tests.html` localmente en tu navegador para ver el reporte interactivo.

### 2. Pruebas de Extremo a Extremo (E2E) de Alta Fidelidad con Playwright:
-   Suite de pruebas automatizadas sobre navegadores reales de escritorio y móviles (Pixel 5) que simula interacciones completas de usuario.
-   **Cómo probar:**
    1. Instala las dependencias de desarrollo locales:
       ```bash
       npm install
       ```
    2. Instala los binarios del navegador de Playwright:
       ```bash
       npx playwright install chromium
       ```
    3. Ejecuta los tests en segundo plano (Modo Headless):
       ```bash
       npm run test:e2e
       ```
    4. Abre la consola de interfaz interactiva de Playwright:
       ```bash
       npm run test:e2e:ui
       ```

---

## 📂 Estructura Técnica y de Especificaciones (Specs-First)

Este repositorio se rige bajo la directiva estricta de **"OpenSpec" (Specification-Driven Development)** definida en [GEMINI.md](GEMINI.md). La documentación técnica y esquemas de datos están segmentados modularmente dentro del directorio `openspec/specs/`:
-   `openspec/specs/README.md`: Introducción y filosofía de desarrollo.
-   `openspec/specs/routing/spec.md`: Mecánica de navegación, Hash Routing y menú móvil.
-   `openspec/specs/alphabet/spec.md`: Datasets y lógica de renderizado del abugida bengalí.
-   `openspec/specs/vocabulary/spec.md`: Especificación del buscador, flashcards 3D y juego.
-   `openspec/specs/conversations/spec.md`: Diseños, textos y flujos de las 13 situaciones de diálogo.
-   `openspec/specs/testing/spec.md`: Plan detallado del arnés local de testing y Playwright E2E.

---

## 🤖 Subagentes de Desarrollo Disponibles

Si estás desarrollando en este repositorio utilizando Gemini CLI, tienes a tu disposición dos subagentes expertos que heredan las directivas de `GEMINI.md` de forma nativa:

-   **`@spec-developer`**: Delegar tareas para expandir características, editar la especificación técnica en Markdown y realizar la implementación en código.
-   **`@spec-tester`**: Delegar tareas de testeo, verificación de estabilidad general y ampliación de aserciones de Playwright o `tests.html`.
