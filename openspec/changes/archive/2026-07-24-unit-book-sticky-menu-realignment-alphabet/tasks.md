## 1. HTML Layout Upgrades (`index.html`)

- [x] 1.1 In `index.html`, locate `#alphabet-practice-screen` (around line 309). Replace the back arrow emoji `⬅️` with `←` inside the return button.
- [x] 1.2 In `index.html` (around line 319), replace the book emoji `📖` with clean text in the category title header: change `📖 Práctica de Palabras y Sonidos` to `Práctica de Palabras y Sonidos`.

## 2. CSS Styles Overhaul (`style.css`)

- [x] 2.1 In `style.css` (around line 835), update the `.alphabet-card` styling rules to implement smooth green shadow glows on hover and slightly rounder corners.
- [x] 2.2 In `style.css` (around line 851), style `.letter-main` with better alignment and typography. Add styles for `.letter-vocab-link` to represent it as a flat secondary action link (`color: var(--primary-color)`).
- [x] 2.3 In `style.css`, create the `.practice-letter-header-card` style rule, complete with a relative viewport, clean box shadow, and a large, semi-transparent watermark letter placed on the absolute right side.
- [x] 2.4 In `style.css`, create the `.practice-word-card`, `.practice-word-bangla`, `.practice-word-pronunciation`, and `.practice-word-spanish` style rules to extract and replace the inline JavaScript styling cleanly. Style the vector `.speaker-icon-svg` inside cards with elegant hover scaling.

## 3. JavaScript Emojis to Vector SVG Migration (`script.js`)

- [x] 3.1 In `script.js`'s `filterAlphabet()`, replace the raw `🔊` emoji with the inline SVG speaker element inside the generated button markup.
- [x] 3.2 In `script.js`'s `practiceLetterWords()`, completely remove the `card.style.cssText` inline styles (letting the new `.practice-word-card` CSS handle it), and replace the raw `🔊` emoji with the inline SVG speaker element inside the generated practice card button markup.

## 4. Verification and Testing

- [x] 4.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly without regressions.
