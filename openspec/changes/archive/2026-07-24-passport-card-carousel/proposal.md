## Why

The user wants to evolve the highly praised premium "Passport" card on the Home screen into an interactive sliding carousel. It should automatically rotate through multiple slides containing interesting country facts, cultural insights, and direct reference links to key application categories (History, Culture, Geography) every 6 seconds. This keeps the home screen engaging, "alive" (fluid animation), and deeply integrated with the rest of the course modules, while preserving its distinctive slanted hover effect.

## What Changes

- **Interactive Passport Carousel (`index.html`)**:
  - Restructure the `.passport-card` element in `index.html` to act as a carousel wrapper (`#passport-carousel-card`).
  - Embed 4 distinctive content slides (`.passport-slide`), including:
    1. **General Info**: Our existing passport data (Capital, Population, Currency, Language).
    2. **El Gran Delta**: Geographic trivia with a direct link to the Geography detailed section.
    3. **Héroes del Idioma**: Historical facts about the language movement with a direct link to the History section.
    4. **Arte del Jamdani**: Cultural heritage trivia (UNESCO Jamdani, Nakshi Kantha) with a direct link to the Culture section.
  - Add navigation dots (`.carousel-indicators`) at the bottom of the card.
- **Carousel Animation & Style (`style.css`)**:
  - Define carousel styles: `.passport-slide` with default `display: none` and opacity fade-ins.
  - Define active slide animations using smooth CSS transitions and keyframes.
  - Style navigation indicator dots `.carousel-indicators` with primary-colored active states.
  - Maintain the existing slanted card hover animation.
- **Carousel Logic (`script.js`)**:
  - Implement a `startPassportCarousel()` function to rotate slides automatically every 6 seconds (6000ms).
  - Support manual dot indicators click navigation to let users skip slides, gracefully pausing the autoplay upon user interaction.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `home`: Enhance the premium Passport Info Card on the welcome landing page to function as an interactive, multi-slide, auto-rotating factual carousel that links directly to corresponding course sections.

## Impact

- `index.html`:
  - Complete rewrite of the `.passport-card` DOM subtree to host the slider elements and manual indicator dots.
- `style.css`:
  - Append styles for `.passport-slide`, active slide fades, and carousel indicator dots.
- `script.js`:
  - Implement `startPassportCarousel()` and invoke it in `initApp()`.
