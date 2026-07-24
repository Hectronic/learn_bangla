## Context

We are redesigning the Alphabet section (`#alfabeto`) to give it a premium, cohesive "eye-candy" style. This change also implements a strict design standard to replace raw, platform-dependent emojis with vector SVGs and sleek typography.

## Goals / Non-Goals

**Goals:**
- Replace raw emojis (`⬅️`, `🔊`, `📖`) in the Alphabet section with vector SVGs or text markers (`←`).
- Overhaul the Alphabet catalog grid and cards (`.alphabet-card`) in `style.css` to use smooth green hover glows.
- Re-style the big letter practice card (`.practice-letter-header-card`) with a beautiful paper-like card layout and a faded watermark.
- Move the inline styling of `.practice-word-card` from `script.js` to `style.css` and style them with modern shadows and button transitions.

**Non-Goals:**
- We will not change any core alphabet filtering or audio playback logic (all JS triggers remain functional).

## Decisions

### 1. Vector SVG Speaker Buttons
- **Rationale**: Emojis (like `🔊`) render differently on iOS, Android, Windows, and Linux, which degrades visual consistency. Replacing them with a clean, vector SVG stroke icon:
  ```html
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="speaker-icon-svg" style="width: 14px; height: 14px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
  ```
  ensures the icon renders identically on all operating systems and looks incredibly premium. We will create a CSS class `.speaker-icon-svg` to manage its coloring and scaling smoothly.

### 2. Parent-Styled Practice Word Cards
- **Rationale**: The practice word cards `.practice-word-card` generated in `script.js` currently use inline `style.cssText` properties. This violates clean code standards. We will move all of these properties to `style.css` and enrich them with hover rises, subtle gradients, and custom alignments, keeping `script.js` lightweight.

### 3. Faded Letter Watermark
- **Rationale**: To add an immersive "eye-candy" touch to `#alphabet-practice-screen`, we will style `.practice-letter-header-card` with `position: relative; overflow: hidden;` and insert a large, faded background watermark of the letter itself on the right side using a custom CSS background pseudo-element or absolute positioning, making it look like a piece of high-end stationery.

## Risks / Trade-offs

*None*
