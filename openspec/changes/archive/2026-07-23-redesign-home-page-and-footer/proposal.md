## Why

The current home page ("Inicio") serves its purpose but lacks a strong, immersive visual impact ("eye-candy"). As the entry point of the app, it should immediately inspire the user, clearly highlight the primary Learning Hub (Camino de Aprendizaje) as the recommended way to use the application, and provide quick, visually distinct access to secondary tools (like the Numbers Gym, Chat Simulator, and Flashcards). Furthermore, the application lacks a proper footer to close the page layout elegantly, and it needs a reference to its creator/owner `hectoralvarez.me`.

## What Changes

- **Hero Section Redesign (Eye-Candy)**:
  - Transform the `.hero-section` to feature a richer, more modern, slightly overlapping layout with better typography, gradients, or subtle background patterns.
  - Enhance the `.bangladesh-card` into a premium "Passport" or "Visa" style card with a prominent flag or elegant typographic styling for the Bengali script.
- **Clear Call to Action (The Roadmap)**:
  - Make the primary CTA button for "Camino de Aprendizaje" massive, glowing, and unmissable.
  - Group secondary tools into a clean, modern grid below the hero section, utilizing modern hover effects (lifting, glowing borders) to make them feel interactive and premium.
- **Global Footer Addition**:
  - Implement a new `<footer>` element at the bottom of the page content.
  - Design the footer to be elegant and minimal, featuring a reference link to `hectoralvarez.me` and perhaps a subtle Dhaka skyline graphic or a Bengali motivational quote to close the experience.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `home`: Overhaul the UI/UX design of the initial landing screen for stronger visual impact and clearer navigation priorities. Include a global footer linked to the creator.

## Impact

- `index.html`:
  - Complete structural rewrite of `<section id="inicio">` to support the new layout.
  - Addition of `<footer class="site-footer">` outside of the main tabs, ensuring it appears globally or at the bottom of the content container.
- `style.css`:
  - Significant additions for `.hero-redesigned`, premium card styles, gradients, and `.site-footer` rules.
