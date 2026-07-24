## Context

The current application is a Single Page Application (SPA) running entirely client-side with HTML5, CSS3, and ES6+ JavaScript. The lesson quiz and milestone exam results are rendered inside `#quiz-results-view`. While highly functional, this screen is currently static and lacks rich auditory/visual celebrations. Additionally, navigation is limited to saving and returning to the main hub on success, or retrying on failure.

## Goals / Non-Goals

**Goals:**
- Implement a lightweight, pure CSS/JS falling confetti animation within the results view on success.
- Integrate a triumphant synthesized victory audio fanfare using the Web Audio API on success.
- Provide a dual-button navigation layout on success: "¡Siguiente Lección! 🚀" (loads the next sequential lesson directly) and "Volver al Mapa 🗺️" (returns to the roadmap).
- Provide a dual-button navigation layout on failure: "Volver a Intentar 🔄" (restarts the quiz) and "Volver al Mapa 🗺️" (returns to the roadmap to review theory first).
- Clean up all created DOM elements and audio nodes immediately to maintain low memory footprint and high context efficiency.

**Non-Goals:**
- Do not import external JS libraries (like `canvas-confetti` or `howler.js`) to keep the project a zero-dependency static SPA.
- Do not alter the core structures of `LECCIONES_DATA` or `userProgress`.

## Decisions

### 1. Pure CSS & JS Falling Confetti Particles
- **Rationale**: Instead of a third-party canvas-based particle system, we will dynamically instantiate 60 DOM elements with randomly selected colors, shapes (circles, squares, triangles), sizes, delays, and durations. They will be styled with an absolute position at the top of the `.results-summary` card (which will have `position: relative; overflow: hidden;`), and animated using a CSS `@keyframes confetti-fall` rule that translates them downwards and rotates them.
- **Alternatives Considered**: Using HTML5 Canvas. A canvas requires setting up a canvas context, rendering loops with `requestAnimationFrame`, and handling size adjustments. Using absolute DOM particles with CSS keyframes is much simpler, performs extremely well, and blends seamlessly with Vanilla CSS styling.

### 2. Triangle-Wave Arpeggiated Major Chord Fanfare
- **Rationale**: Extend `playSynthSound(type)` with a new `'victory'` case. To make it sound joyful and distinct from a simple beep, we will trigger 4 overlapping oscillators playing C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz), and C6 (1046.50Hz) in an arpeggiated sequence (spaced by 80ms each). Using a `'triangle'` wave type provides a warmer, chip-tune retro game sound.
- **Alternatives Considered**: Playing an `.mp3` file. However, external audio files increase page load times, could cause network latency, and may fail if files are moved/deleted. Web Audio API synthesis is 100% reliable, zero-latency, and zero-bytes overhead.

### 3. Sequential Lesson Navigation
- **Rationale**: To find the "next lesson", we will find the index of `currentQuizLesson` in `LECCIONES_DATA` and select `LECCIONES_DATA[index + 1]`. When clicked, this button will save the progress and transition immediately to `openLesson(nextLesson.id)`.
- **Alternatives Considered**: Searching for the first uncompleted lesson as the "next" option. Sequential lesson progression is more natural, as the user typically wants to proceed in the designed pedagogical order, even if they have already finished future lessons or skipped ahead.

## Risks / Trade-offs

- **[Risk 1] Memory Leak / DOM Bloat**: Having 60+ absolute divs appended to the document could degrade performance if multiple quizzes are finished.
  - *Mitigation*: Each confetti particle will have an automatic `setTimeout` in JavaScript that calls `confetti.remove()` exactly when its animation ends, guaranteeing complete garbage collection.
- **[Risk 2] Audio Context Autoplay Blocks**: Browsers block audio context creation if there is no user interaction.
  - *Mitigation*: The `showQuizResults()` function (which plays the sound) is triggered in response to a direct user click on the "Ver Resultados 🎉" button, satisfying browser requirements for user gesture activation.
