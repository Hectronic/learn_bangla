# Directivas Obligatorias del Repositorio - Amar Bangla 🇧🇩

Este archivo define los mandatos fundamentales, estándares de ingeniería y flujos de trabajo específicos para este repositorio. **Cualquier agente de IA o desarrollador que trabaje en este proyecto debe cumplir estas directivas de manera absoluta.**

---

## 🚀 Flujo de Trabajo Obligatorio: "OpenSpec" (Specification-Driven Development)

Para asegurar que la documentación técnica del proyecto refleje exactamente el código implementado y evitar inconsistencias, el proyecto utiliza el framework **OpenSpec** (`@fission-ai/openspec`). 

Todo el flujo de trabajo ante nuevas funcionalidades, refactorizaciones o correcciones debe canalizarse obligatoriamente a través del ciclo de vida de OpenSpec:

### 1. El Marco de Trabajo OpenSpec (`openspec/`)
Las especificaciones formales ahora residen en `openspec/specs/`. Ya no se usa la antigua carpeta `specs/`.

### 2. Flujo de Comandos AI
El agente principal debe coordinar los cambios invocando los comandos o skills de OpenSpec correspondientes, o instruyendo a los subagentes específicos:
1. **Explorar y Proponer:** Antes de codificar, se crea una propuesta en `openspec/changes/<nombre-del-cambio>/` que incluye `proposal.md`, `design.md`, `tasks.md`, y actualiza los borradores de las especificaciones en la carpeta `specs/` de ese cambio. Esto se logra usando el flujo de `/opsx:propose`.
2. **Revisar:** Se asegura de que la especificación y el `tasks.md` abarquen los estándares técnicos, pruebas a crear (`tests.html`, Playwright E2E) y modificaciones al DOM.
3. **Aplicar Implementación:** Se delega la implementación a los subagentes de desarrollo (`@spec-developer`) o mediante `/opsx:apply`, quienes ejecutarán la lista de verificación `tasks.md` de forma rigurosa y quirúrgica.
4. **Verificar Pruebas (`@spec-tester`):** Tras la implementación, es mandatorio que todos los tests pasen corriendo la suite completa `npm run test:e2e`.
5. **Archivar:** Una vez implementado y testeado con éxito, se finaliza el proceso con el comando de archivo `/opsx:archive`, el cual consolida las especificaciones definitivas en `openspec/specs/` y mueve el espacio de trabajo activo a `openspec/changes/archive/`.

### 3. Automatización de Agentes (Flujo Pasivo Requerido)
El usuario **no tiene la obligación** de conocer ni tipear manualmente los comandos de OpenSpec ni los nombres de los subagentes (`@spec-developer`, `@spec-tester`).
- Cuando el usuario indique una nueva característica o reporte un error, el agente de IA principal de la sesión **DEBE asumir la responsabilidad completa de orquestar el flujo OpenSpec de forma autónoma**.
- La IA se encargará de desencadenar toda la ejecución en cascada: proponer el cambio, aplicarlo paso a paso, codificar los tests, ejecutarlos y archivar el feature.

---

## 🎨 Estándares Técnicos del Proyecto

- **Ecosistema Puro (Client-Side):** El proyecto es y seguirá siendo una SPA estática compuesta únicamente por **HTML5, CSS3 Vanilla y JavaScript Moderno (ES6+)**. No se permiten lenguajes ni frameworks de servidor (Node.js, Express, etc.), ni bundlers de compilación pesados.
- **Consistencia de Diseño:** Antes de crear nuevas clases CSS, se deben revisar y reusar las propiedades personalizadas (variables) de `:root` definidas en `style.css` (colores verde `#006A4E` y rojo `#F42A41`, fuentes, bordes y sombras).
- **Animaciones y Rendimiento:** Se prefieren las animaciones controladas por clases CSS nativas (como `.flipped` en tarjetas 3D o `.show` en menús colapsables) manipuladas mediante asignación simple de clases en JavaScript (`classList.toggle`, `classList.add`).
- **Uso Restringido de Emojis:** Se debe evitar el uso de emojis en los botones, pestañas, cabeceras y menús de la interfaz de usuario, salvo que sea estrictamente necesario para la funcionalidad o que el usuario lo solicite de manera explícita, priorizando un diseño de alto nivel limpio, profesional e iconos tipográficos puros.
