# Proposal: Sección de Vocabulario por Lección

**Status:** Implemented and Verified

## Why
Actualmente, el vocabulario se introduce de forma progresiva en las lecciones, pero los usuarios carecen de una vista consolidada de todas las palabras enseñadas en una lección específica. Una sección dedicada al vocabulario servirá como herramienta de referencia rápida y repaso, mejorando la retención de memoria y la experiencia de usuario general sin romper el flujo gamificado de aprendizaje.

## What Changes
- [ ] Añadir una sección de UI de "Resumen de Vocabulario" al final de cada contenedor de lección.
- [ ] Extraer o mapear los elementos de vocabulario específicamente asociados con cada lección en la estructura de datos.
- [ ] Renderizar la lista de vocabulario utilizando patrones de UI consistentes y existentes (texto claro y botones de audio).
- [ ] Actualizar la lógica de renderizado en `script.js` para poblar dinámicamente esta sección de vocabulario.

## Impact
- **Affected Specs:** `specs/conversations.md`, `specs/vocabulary.md`.
- **Affected Code:** `index.html` (nuevas plantillas o contenedores), `style.css` (estilos para el nuevo contenedor respetando variables :root), `script.js` (lógica de iteración e inyección del DOM).