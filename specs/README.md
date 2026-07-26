# Especificaciones Técnicas y de Diseño - Amar Bangla 🇧🇩

Bienvenido a la carpeta de especificaciones de **Amar Bangla** (Mi Bengalí), una Single Page Application (SPA) interactiva y elegante diseñada para aprender el idioma bengalí y la cultura de Bangladesh.

Este proyecto es puramente client-side, desarrollado con **HTML5, CSS3 (Vanilla) y JavaScript Moderno**. No requiere de ningún servidor de base de datos ni procesamiento backend.

---

## 📂 Estructura de la Carpeta `specs/`

Para facilitar un desarrollo ordenado y modular, la documentación técnica de las especificaciones se ha dividido en los siguientes módulos:

1.  **[Sección de Inicio / Página de Destino](home.md):** Especificación del diseño, estructura y navegación gamificada de la pestaña de inicio.
2.  **[Diseño Estético y Adaptabilidad Móvil Perfecta](design_and_mobile_responsive.md):** Lineamientos de presentación estética de alta gama y diseño responsivo móvil exhaustivo para cada módulo del sitio.
3.  **[Enrutamiento y Navegación SPA con Desplegables](routing.md):** Especificación sobre cómo funciona el cambio de pestañas sin recargar la página, la unificación del menú superior simplificado, la persistencia en la URL y el menú de acordeón móvil.
4.  **[Módulo del Alfabeto](alphabet.md):** Definición de la estructura de datos, renderizado dinámico de tarjetas y filtros para vocales y consonantes.
5.  **[Módulo de Vocabulario (Tarjetas 3D)](vocabulary.md):** Estructura del diccionario visual, categorías, lógica de giro 3D de las tarjetas de memorización (*flashcards*).
6.  **[Simulador de Conversaciones](conversations.md):** Diseño interactivo para simular conversaciones por chat en **13 situaciones reales**. Estructura de diálogos y controles de visualización (español y pronunciación).
7.  **[Plan de Pruebas y Validación](testing.md):** Diseño de la suite de pruebas unitarias y de integración client-side utilizando un entorno autocontenido (`tests.html`).
8.  **[Gimnasio de Números: Desafíos y Modo Personalizado](num_gym_challenges.md):** Sistema de 24 niveles temáticos progresivos desbloqueables y configuración manual para práctica libre.
9.  **[Camino de Aprendizaje y Curso Completo](learning_path.md):** Mapa de ruta visual interactivo, cuestionarios por lección, exámenes de hito e insignias.
10. **[Módulo de Gramática Progresiva](grammar.md):** Estructura de unidades modulares de gramática condicionadas por el progreso del usuario, índice interactivo y navegación de temas profundos (SOV, tiempos, posposiciones).

---

## 🛠️ Filosofía de Desarrollo

- **Sin Servidor:** Todo corre localmente en el navegador. La lógica se alimenta de colecciones de datos (JSON estático incrustado en el JavaScript).
- **Consistencia de Estilo:** Se respetarán estrictamente las clases CSS ya declaradas en `style.css` para evitar duplicación de código y garantizar una estética pulida.
- **Interactividad Intuitiva:** Las transiciones deben sentirse modernas y ágiles mediante animaciones CSS y manipulación limpia del DOM con JS nativo.
