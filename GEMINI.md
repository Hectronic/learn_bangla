# Directivas Obligatorias del Repositorio - Amar Bangla 🇧🇩

Este archivo define los mandatos fundamentales, estándares de ingeniería y flujos de trabajo específicos para este repositorio. **Cualquier agente de IA o desarrollador que trabaje en este proyecto debe cumplir estas directivas de manera absoluta.**

---

## 🚀 Flujo de Trabajo Obligatorio: "Spec Kit" (Specification-Driven Development)

Para asegurar que la documentación técnica del proyecto refleje exactamente el código implementado y evitar inconsistencias, el proyecto utiliza la metodología de **Spec-Driven Development (SDD)** alineada con las especificaciones de **GitHub Spec Kit** (`github.com/github/spec-kit`).

Todo el flujo de trabajo ante nuevas funcionalidades, refactorizaciones o correcciones debe canalizarse obligatoriamente a través del ciclo de vida de especificaciones:

### 1. El Directorio de Especificaciones (`specs/`)
Las especificaciones de comportamiento del sistema y requisitos funcionales residen de manera estructurada y plana directamente dentro del directorio **`specs/`** en la raíz del proyecto (por ejemplo, `specs/alphabet.md`, `specs/conversations.md`, etc.).

### 2. Ciclo de Vida de Desarrollo Dirigido por Especificaciones (SDD)
Ante cualquier cambio, propuesta o corrección, se deben seguir estos pasos secuenciales:
1. **Especificar (Specify):** Analizar el estado actual de la especificación pertinente en `specs/` (o crear una nueva si corresponde). Los requisitos deben describirse usando terminología clara y aserciones explícitas (por ejemplo, cláusulas *SHALL* / *MUST*).
2. **Planificar (Plan):** Diseñar la solución técnica (cambios de DOM en `index.html`, estilos dinámicos en `style.css` y lógica modular en `script.js`). Las decisiones de diseño se detallan en un plan técnico.
3. **Desglosar Tareas (Tasks):** Crear una lista de verificación atómica, secuencial y medible con pasos concretos de desarrollo y validación.
4. **Implementar (Implement):** Modificar el código de forma quirúrgica siguiendo la lista de tareas definida. No se debe programar "al aire" sin antes haber alineado la especificación.
5. **Validar (Validate):** Ejecutar la suite de pruebas completa running `npm run test:e2e` (Playwright) y abriendo `tests.html` en el navegador para comprobar la corrección de comportamiento. Todo cambio de código debe contar con su correspondiente test automatizado de verificación.
6. **Consolidar:** Al finalizar con éxito, las especificaciones principales en `specs/` quedan 100% actualizadas y en perfecta sincronía con el código fuente implementado.

---

## 🎨 Estándares Técnicos del Proyecto

- **Ecosistema Puro (Client-Side):** El proyecto es y seguirá siendo una SPA estática compuesta únicamente por **HTML5, CSS3 Vanilla y JavaScript Moderno (ES6+)**. No se permiten lenguajes ni frameworks de servidor (Node.js, Express, etc.), ni bundlers de compilación pesados.
- **Consistencia de Diseño:** Antes de crear nuevas clases CSS, se deben revisar y reusar las propiedades personalizadas (variables) de `:root` definidas en `style.css` (colores verde `#006A4E` y rojo `#F42A41`, fuentes, bordes y sombras).
- **Animaciones y Rendimiento:** Se prefieren las animaciones controladas por clases CSS nativas (como `.flipped` en tarjetas 3D o `.show` en menús colapsables) manipuladas mediante asignación simple de clases en JavaScript (`classList.toggle`, `classList.add`).
- **Uso Restringido de Emojis:** Se debe evitar el uso de emojis en los botones, pestañas, cabeceras y menús de la interfaz de usuario, salvo que sea estrictamente necesario para la funcionalidad o que el usuario lo solicite de manera explícita, priorizando un diseño de alto nivel limpio, profesional e iconos tipográficos puros.
