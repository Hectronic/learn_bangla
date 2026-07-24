## Why

Héctor is extremely pleased with the welcome page and Unit Book layouts, and wants to extend the visual redesign to the **Alphabet (Alfabeto)** section to make it look equally premium ("eye-candy") and cohesive. Additionally, the user requested a strict design standard: **avoid using raw emojis inside UI controls, buttons, and titles** unless strictly necessary, as they render differently across operating systems and look less professional. Moving to typographic indicators (such as `←`, `→`) and inline high-resolution SVGs (such as a stroke speaker icon) elevates the visual quality and unifies the aesthetic globally.

## What Changes

- **Emoji Restriction & SVG Replacements (No Emojis)**:
  - Add the emoji restriction standard to the technical guidelines.
  - In `index.html`, replace raw emojis (`⬅️` back arrow, `📖` book) in `#alfabeto` headers and back buttons with typographic arrows (`←`) and clean layouts.
  - In `script.js`, replace the raw `🔊` speaker emoji with an elegant, inline SVG vector speaker icon inside both alphabet cards and vocabulary practice cards.
- **Alphabet Section Visual Overhaul (Eye-Candy)**:
  - **Alphabet Grid & Cards (`.alphabet-card`)**: Style cards to use smooth primary border-color transitions, soft green hover glows, and compact typography with tracking (letter-spacing) on subtitles.
  - **Premium Letter Practice Card**: Re-style the big letter container (`.practice-letter-header-card`) with a clean layout and a subtle, faded background character watermark on the right side.
  - **Word Practice Cards (`.practice-word-card`)**: Move inline styles of vocabulary words in `script.js` to a dedicated CSS class inside `style.css`. Style them as modern, shadow-hover cards with custom speaker button scaling.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `alphabet`: Overhaul the visual aesthetics, layout transitions, and card structures of the Alphabet section, replacing raw emoji controls with vector SVGs and clean typography.

## Impact

- `GEMINI.md`:
  - Mandate the "No Emojis" design guideline in technical standards (Done).
- `index.html`:
  - Update the `#alfabeto` section markup to remove raw back-arrow emojis in favor of classic arrow markers.
- `script.js`:
  - Replace the raw `🔊` speaker icon inside `filterAlphabet()` and `practiceLetterWords()` with an inline SVG stroke icon.
- `style.css`:
  - Add styles for the redesigned `.alphabet-card`, `.practice-letter-header-card`, `.practice-word-card`, and SVG speaker hover scales.
