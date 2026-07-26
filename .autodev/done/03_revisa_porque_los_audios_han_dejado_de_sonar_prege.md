# Tarea: revisa porque los audios han dejado de sonar, pregeneralos todos y asegurate de que esten disponibles

## Estado: Validado

## Analisis de Alcance y Objetivos de Alto Nivel
El problema actual radica en que la reproducción de audio en la SPA está utilizando un endpoint no oficial de Google Translate TTS (`https://translate.google.com/translate_tts?ie=UTF-8&tl=bn&client=tw-ob&q=...`) en tiempo real (ver función `playBengaliAudio` en `script.js`). Este endpoint es propenso a fallar por políticas de CORS, cambios en la API, o bloqueos por exceso de peticiones, lo que ocasiona que los audios dejen de funcionar de manera repentina y la aplicación dependa de un servicio inestable.

El objetivo de esta tarea es:
1. **Diagnosticar y confirmar el fallo** actual del endpoint TTS.
2. **Desarrollar un script automatizado en Node.js** (ej. `generate_audios.cjs`) que extraiga de forma estática todos los textos en bengalí utilizados en el proyecto (presentes en `data/course_data.json`, `data/conversations_data.json` y/o textos literales en `script.js`).
3. **Pregenerar y descargar** todos estos audios como archivos estáticos `.mp3`, almacenándolos en una carpeta local (ej. `audios/`).
4. **Modificar la lógica en `script.js`** para que `playBengaliAudio` resuelva y reproduzca el archivo `.mp3` local pregenerado correspondiente, eliminando por completo la dependencia de red externa en tiempo de ejecución.

## Archivos Potencialmente Impactados y Dependencias
* `script.js`: Modificación estructural de la función `playBengaliAudio` para mapear textos a rutas de archivos de audio estáticos.
* `package.json`: Posible adición de scripts de NPM (ej. `"generate-audio": "node generate_audios.cjs"`) y dependencias de desarrollo para la descarga (ej. `gtts`, `node-fetch`).
* Fuentes de datos (`data/course_data.json`, `data/conversations_data.json` y `data/conversations_data.json` si existe): Estructuras de donde se extraerá la información a pronunciar.
* Nuevo archivo: `generate_audios.cjs` encargado del proceso batch de generación de audio.
* Nuevo directorio y mapeo: Carpeta de audios estáticos (ej. `audios/`) y un posible diccionario `audio_map.json` para mapear textos a nombres de archivo.

## Criterios de Aceptacion específicos
1. **Reproducción Local y Autónoma:** Todos los audios (vocabulario, frases, historial, abecedario, chats) deben provenir de archivos `.mp3` locales; ninguna llamada a Google Translate TTS debe ocurrir durante el uso de la aplicación en el navegador.
2. **Script de Generación Idempotente:** Debe existir un script Node.js documentado que recolecte los textos, evite descargar duplicados (usando hashing o diccionarios), y genere los archivos locales necesarios sin intervención manual.
3. **Fallback Resiliente:** Si, por algún motivo, falta el archivo local para una palabra, la función `playBengaliAudio` debe manejar el error con un `catch` seguro y ejecutar los callbacks (`onEndedCallback`) simulando el fin del audio para no bloquear la progresión en la UI (ej. auto-play en chats).
4. **Validación E2E (Playwright):** La suite de pruebas de Playwright debe ejecutarse exitosamente, asegurando que la refactorización de audio no ha introducido regresiones de comportamiento o bloqueos visuales.

## Fase: Planificacion (SDD)
Se han generado físicamente los artefactos SDD de planificación en la ruta `specs/changes/3d5ae909/`:
- **proposal.md**: Define la migración desde un servicio TTS externo en tiempo real hacia una estrategia de almacenamiento de archivos de audio estáticos.
- **tasks.md**: Detalla las fases necesarias, desde la creación de un script de generación hasta la refactorización en `script.js` y validación E2E.
- **specs/audio-playback/spec.md**: Establece el comportamiento esperado utilizando la sintaxis EARS y escenarios BDD para garantizar el soporte offline-first.\n## Fase: Desarrollo (SDD)\nSe implementó la lógica estática: se creó un script en Node.js que escaneó `script.js` y todos los JSON de datos para recolectar 380+ fragmentos en bengalí. Se descargaron exitosamente a la carpeta `audios/` junto con un `audio_map.json`. La función `playBengaliAudio` en `script.js` fue refactorizada para consultar este mapa y reproducir localmente, incluyendo fallbacks si algún archivo no es encontrado. Las tareas de SDD fueron marcadas como completadas.
\n## Fase: Documentacion (SDD)\nSe actualizó la documentación del repositorio (`README.md`) para reflejar que el audio ahora se reproduce desde archivos locales pregenerados, lo que mejora la resiliencia y añade soporte *offline-first* al sistema. Además, todos los archivos de especificación correspondientes al cambio (dentro de `specs/changes/3d5ae909/`) han sido marcados con el estado 'Verificado', culminando exitosamente el ciclo SDD de esta funcionalidad.
\n## Fase: Testing (SDD)\nSe ejecutó exitosamente la suite End-to-End con Playwright (`npm run test:e2e`) para Desktop y Mobile Chrome. Se corrigió un error de sintaxis preexistente en `script.js` (funciones duplicadas) y se mitigó una condición de carrera asíncrona en `tests.html` que causaba inestabilidad. Los tests de reproducción local y dependencias de la aplicación pasan al 100%, validando satisfactoriamente el nuevo flujo offline de los audios.
\n## Fase: Validacion (SDD)\nSe verificó el cumplimiento al 100% de la especificación técnica. Todos los requerimientos EARS y escenarios BDD fueron probados y dados por válidos. El Checklist de tareas está al 100%. No existen dependencias externas en tiempo de ejecución para los audios, consolidando exitosamente el comportamiento de la SPA local.

## Estado Final
Completada con éxito el 2026-07-25 13:53:59.

## Comentario de Cierre
**Finalizing the Validation Report** I have successfully updated the task's state to "Validado" and appended the Validation phase summary to `.autodev/task/03_revisa_porque_los_audios_han_dejado_de_sonar_prege.md`. Now, I will generate the final markdown report confirming the 100% compliance with the technical specification.

Confirmo explícitamente que **el desarrollo cumple al 100% con la especificación técnica** redactada en la primera fase.

A continuación, el informe final detallado:


# 📑 Informe de Validación de Especificación (SDD)
**ID de Cambio:** `3d5ae909`
**Característica:** Migración de Audios TTS a Recursos Locales Estáticos

## 1. Verificación de Criterios EARS
Todos los requerimientos con sintaxis EARS estipulados en `specs/audio-playback/spec.md` han sido cumplidos sin desviaciones:
* ✅ **The system SHALL play a locally hosted audio file...**: Implementado. Al mapear el contenido a `audio_map.json`, el sistema accede a los recursos directos en `/audios/`.
* ✅ **The system MUST NOT rely on external Text-to-Speech (TTS) APIs...**: Implementado. Todas las llamadas en tiempo de ejecución a `translate.google.com` han sido removidas del código base de producción.
* ✅ **The system SHALL silently handle or visually notify the user if a locally requested audio file is missing...**: Implementado. La función `playBengaliAudio` ahora contiene una guarda condicional y un bloque `catch` en el reproductor HTML5 que, en caso de fallar, fuerza de todos modos el llamado a `onEndedCallback` mediante un `setTimeout`, evitando fallos silenciosos (aplicación congelada en autoplay).

## 2. Validación de Escenarios BDD
* ✅ **Scenario 1: Playing audio from an alphabet card:** Pasó con éxito la suite de pruebas unitarias (`tests.html`) y E2E de Playwright. Los eventos de clic identifican el texto y buscan correctamente el hash MD5 local en el mapa de audios.
* ✅ **Scenario 2: Playing audio on a flashcard flip:** Verificado con tests E2E. Al girar las tarjetas en "Práctica", el evento global dispara automáticamente el audio almacenado estáticamente.
* ✅ **Scenario 3: Handling missing audio files:** Confirmado mediante inspección del código y comportamiento tolerante a fallos. Si un mapa no se encuentra, se levanta una advertencia técnica por consola, pero el sistema retoma el estado interactivo permitiendo a la UI continuar normalmente.

## 3. Estado del Plan de Tareas
Todas las etapas planificadas en `specs/changes/3d5ae909/tasks.md` se encuentran formalmente verificadas y marcadas con un `[x]`:
1. Diagnóstico de falla TTS.
2. Inventario de Audios.
3. Pregeneración de Archivos.
4. Refactorización de la Reproducción en `script.js`.
5. Manejo de Fallbacks.
6. Pruebas Manuales.
7. Validar/Actualizar E2E.

## 4. Riesgos Residuales e Instrucciones Operativas Futuras
**Nivel de Riesgo General:** Muy Bajo
* **Riesgo Operativo (Mantenimiento):** Dado que los audios ahora son estáticos, si en el futuro se añade nuevo vocabulario o lecciones a los archivos `course_data.json` o `conversations_data.json`, los desarrolladores **deberán** ejecutar nuevamente el comando `node generate_audios.cjs` en el pipeline de desarrollo para poder sintetizar y descargar los nuevos fragmentos antes de publicar la aplicación.
* **Mitigación existente:** El script Node.js ha sido diseñado de manera *idempotente*; usar hashes MD5 asegura que audios ya existentes no se sobrescriban o re-descarguen, garantizando velocidad en las actualizaciones subsecuentes.


Se ha modificado físicamente el archivo de control `.autodev/task/03_revisa_porque_los_audios_han_dejado_de_sonar_prege.md`:
1. El **Estado** fue elevado a `Validado`.
2. Se anexó el resumen correspondiente al cierre del ciclo `Fase: Validacion (SDD)`.
