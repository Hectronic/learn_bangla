## Why

Currently, the end of a lesson quiz or milestone exam lacks a visually engaging and celebratory response, and offers limited navigation options. Improving this part with rich animations (such as beautiful custom-animated CSS falling confetti), an arpeggiated retro victory fanfare sound, and convenient dual navigation options ("Volver al Mapa" and "¡Siguiente Lección!") will elevate user engagement, satisfaction, and flow.

## What Changes

- **Enhanced Visual Celebration**: Add a custom client-side falling confetti animation to the quiz/exam results view upon successfully passing.
- **Triumphant Sound Effect**: Add a high-quality, arpeggiated major chord synthesizer sound (`victory` sound type) played using the Web Audio API when passing.
- **Dual Action Navigation on Success**: Offer two distinct choices upon passing a quiz/exam:
  - **"¡Siguiente Lección! 🚀"**: Saves progress and immediately loads the next sequential lesson in the learning path.
  - **"Volver al Mapa 🗺️"**: Saves progress and returns to the main learning hub/roadmap view.
  - If there is no next lesson in sequence, gracefully hide the "¡Siguiente Lección!" option and display a celebratory completed message.
- **Improved Fail State Navigation**: Provide a "Volver al Mapa 🗺️" action in addition to "Volver a Intentar 🔄" on the failure screen, allowing users to return to the roadmap to study more.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Enhance the quiz completion / exam results screen experience with victory sounds, custom confetti animations, and dual action navigation ("Siguiente Lección" / "Volver al Mapa").

## Impact

- `script.js`:
  - Update `showQuizResults()` to dynamically render action buttons based on whether the user passed/failed and if there is a next lesson available.
  - Add `playSynthSound('victory')` featuring a retro Web Audio API arpeggiated major chord sound.
  - Add a helper function `triggerConfetti()` to dynamically inject and animate falling confetti particles in the results summary.
- `index.html`:
  - Revamp `#quiz-results-view` to support the new layout for dual action buttons.
- `style.css`:
  - Add `.confetti-particle` style rules and keyframe definitions for the falling and rotating confetti.
  - Style the new dual action button container (`.results-actions-container`) to be responsive and beautiful.
