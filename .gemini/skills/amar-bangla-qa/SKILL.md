---
name: amar-bangla-qa
description: Mandatos de calidad y pruebas automatizadas para Amar Bangla. Se activa automáticamente cuando se solicita hacer cambios en el código, implementar nuevas secciones, refactorizar o corregir errores para garantizar el flujo OpenSpec y pruebas E2E.
---

# Amar Bangla QA - Aseguramiento de Calidad y Flujo OpenSpec (SDD)

Este skill define las directivas operativas obligatorias para cualquier modificación del codebase, refactorización o corrección de errores en el proyecto **Amar Bangla**. Su objetivo es garantizar la sincronía perfecta de las especificaciones, la implementación de código y el paso exitoso de las pruebas de extremo a extremo utilizando el framework **OpenSpec**.

---

## 🚀 Flujo de Trabajo Mandatado (OpenSpec)

Cuando este skill se active ante solicitudes de modificación, debes seguir obligatoriamente estos pasos secuenciales impulsados por OpenSpec:

### Step 1: Explorar y Proponer (`/opsx:propose`)
- Antes de escribir cualquier código, debes crear una propuesta estructurada utilizando el flujo de OpenSpec.
- Analiza las especificaciones existentes en `openspec/specs/` (`openspec/specs/alphabet.md`, `openspec/specs/vocabulary.md`, etc.).
- Propon el cambio, lo cual generará los archivos `proposal.md`, `design.md`, y `tasks.md` en un directorio activo bajo `openspec/changes/`.

### Step 2: Revisión de Tareas (`tasks.md`)
- Asegúrate de que las tareas incluyan no solo los cambios al código físico (`script.js`, `index.html`, `style.css`), sino también la actualización de aserciones locales en `tests.html` y los tests de integración en `tests/e2e/learn_bangla.spec.js`.
- Los cambios deben respetar los estándares técnicos (HTML5/CSS3/JS Vanilla puro, sin bundlers o servidor).

### Step 3: Implementar y Aplicar (`/opsx:apply` / `@spec-developer`)
- Ejecuta de forma rigurosa la lista de verificación `tasks.md` (o delega la ejecución al subagente experto de desarrollo).

### Step 4: Validación Científica Obligatoria (`@spec-tester`)
- **Debes ejecutar la suite completa de pruebas** para garantizar un estado estable del código de extremo a extremo.
- Invoca de manera obligatoria al subagente experto de pruebas (`@spec-tester`) o ejecuta directamente:
  `npm run test:e2e`
- Certifica que el 100% de las pruebas (tanto en navegador local como en Playwright) pasen exitosamente con salida verde sin regresiones ni advertencias en consola.

### Step 5: Archivar el Cambio (`/opsx:archive`)
- Tras certificar las pruebas, debes archivar el cambio para consolidar las especificaciones actualizadas en el repositorio maestro (`openspec/specs/`).

---

## 🤖 Automatización y Flujo Pasivo (Mandato Absoluto)

El usuario no necesita llamar de forma explícita a `/opsx:propose`, `/opsx:apply`, o `@spec-tester` en sus prompts.
- Cuando el usuario exprese una idea, deseo de cambio, o reporte un error, el agente de Gemini CLI debe **asumir el control del pipeline de OpenSpec de forma transparente y pasiva**.
- Es obligación del agente **encadenar automáticamente el ciclo SDD completo**.
- El usuario solo describe la intención, y el agente entrega el código verificado y empaquetado.

---

## 📝 Guía para Dar de Alta Nuevo Material en `data/`

Todo el contenido didáctico (lecciones, vocabulario, alfabeto, niveles, etc.) se encuentra centralizado de forma limpia, estructurada e independiente en archivos JSON dentro de la carpeta `data/`. Para registrar nuevo material, sigue estas directrices:

### 1. Modificar o Añadir Contenido en los JSON Maestros:
-   **Lecciones y Preguntas:** Añade lecciones en `data/course_data.json`.
    -   *Estructura:* Cada lección tiene un `id` (`"leccion_XX"`), un número de `unidad`, `paginasTeoria` (HTML opcional con `enlacesGramatica` y un `notaCorto` para tip-boxes contextuales), una lista de `vocabulario` de lección, y un `cuestionario` (banco de preguntas de opción múltiple con su respectiva `explicacion` y propiedad `audioText` opcional si incluye audio).
-   **Diccionario del Alfabeto:** Añade caracteres en `data/alphabet_data.json` con llaves `{ char, name, sound, example, category }`.
-   **Diccionario de Vocabulario (Flashcards):** Añade fichas en `data/vocab_data.json` con `{ category, bangla, pronunciation, spanish }`.
-   **Gimnasio de Números:** Añade niveles en `data/num_game_levels.json` con `{ id, block, blockName, name, range, mode, target, ttsRequired }` y el mapeo directo de caracteres en `data/numeros_map.json` para conversor dinámico.
-   **Fichas de Consulta Rápida:** Añade términos temáticos estructurados en `data/fichas_data.json`.
-   **Unidades de Gramática:** Registra nuevos temas y umbriles de desbloqueo en `data/grammar_units_data.json` con `{ id, title, icon, desc, requiredLessons }`.
-   **Conversaciones (Simulador):** Registra diálogos interactivos y decisiones ramificadas en `data/conversations_data.json`.

### 2. Generación Obligatoria de Audios (100% Pregenerados):
Una vez añadido cualquier texto en bengalí en los JSON (usando propiedades como `bangla`, `char`, `bengali`, `audioText`, `digits` o `letter`), es **obligatorio y mandatorio** pregenerar y verificar sus correspondientes archivos `.mp3` locales para el modo offline-first. Para hacerlo de forma automática, ejecuta:
```bash
node generate_audios.cjs
```
Este script:
1.  Escanea dinámicamente todos los JSON en `data/` y los patrones de texto de `script.js`.
2.  Extrae los textos bengalíes únicos filtrando explicaciones en español y falsos positivos.
3.  Compara con la carpeta estática `audios/` y descarga automáticamente mediante la API Google TTS únicamente las pistas faltantes.
4.  Consolida, unifica y actualiza de manera determinista el mapa en `data/audio_map.json`.

### 3. Validación y Pruebas del Nuevo Material:
Tras registrar contenido y actualizar el mapa de audios, ejecuta de manera obligatoria la suite de validación científica:
```bash
npm run test:e2e
```
Esto asegura que el nuevo material no genere referencias nulas en el visor del DOM y que todo el flujo multimedia (autoplay de preguntas, reproducción local y transiciones) funcione al 100% de éxito.


