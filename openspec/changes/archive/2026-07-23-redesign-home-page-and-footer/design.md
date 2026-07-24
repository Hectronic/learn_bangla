## Context

The Home screen (`#inicio`) sets the tone for the entire SPA. Currently, it has a basic, functional layout. We want to redesign it to look more modern and premium ("eye-candy"), ensuring that the primary feature (The Learning Roadmap) is unmistakably highlighted. Additionally, a persistent footer will be added globally to sign off the page gracefully and credit the author.

## Goals / Non-Goals

**Goals:**
- Completely restyle the `.hero-section` inside `#inicio`. Use modern CSS techniques: rich gradients, overlapping elements, or floating cards.
- Redesign the "Bangladesh" info card to look like a premium asset (like a stylized passport or visa stamp).
- Restructure the `.learning-methods-grid` so the "Camino de Aprendizaje" button is a massive, unmistakable "Hero" CTA rather than just another card in the grid.
- Create a global `<footer>` outside of the tab content that sticks to the bottom of the page, featuring `Desarrollado con ❤️ por Hector Alvarez` linking to `https://hectoralvarez.me`.

**Non-Goals:**
- Do not change any routing logic; `switchTab()` will remain the primary navigation method.

## Decisions

### 1. Hero Redesign & Premium "Passport" Card
- **Rationale**: We will change `.hero-section` to a grid or flex layout with a lush, very subtle green/gold gradient background. The text will use larger, elegant typography. The `.bangladesh-card` will be given a class like `.passport-card` with an aesthetic reminiscent of official travel documents: a prominent red/green circular seal (resembling the flag), dotted borders, and a beautiful watermark effect.

### 2. The Primary CTA (Call To Action)
- **Rationale**: Instead of placing the "Camino de Aprendizaje" inside the secondary grid, we will move it directly into the Hero text area as a massive, glowing button:
  ```html
  <button class="btn-mega-cta" onclick="switchTab('aprendizaje')">
      🚀 Entrar al Camino de Aprendizaje
      <span>Tu ruta estructurada paso a paso</span>
  </button>
  ```
  The secondary tools (Numbers Gym, Alphabet, Conversations) will remain in a clean, 3-column grid below the hero section.

### 3. Global Footer Integration
- **Rationale**: Add a `<footer class="site-footer">` immediately after the `<main>` container in `index.html`.
  ```html
  <footer class="site-footer">
      <div class="footer-content">
          <p class="bengali-quote">"আমার সোনার বাংলা, আমি তোমায় ভালোবাসি"</p>
          <p>Amar Bangla SPA • Construido para el dominio lingüístico expedito</p>
          <p class="creator-credits">Diseñado y desarrollado por <a href="https://hectoralvarez.me" target="_blank" rel="noopener noreferrer">Héctor Álvarez</a></p>
      </div>
  </footer>
  ```
  It will have a dark or very subtle background (`var(--bg-main)` or a soft contrast color), centered text, and elegant typography to close the page properly.

## Risks / Trade-offs

- **[Risk 1] Mobile Layout Overflow**: A massive CTA and complex passport card might overflow or stack poorly on tiny screens.
  - *Mitigation*: Extensive use of flexbox wrapping, relative padding, and `@media (max-width: 768px)` tweaks to scale down the mega CTA and passport card appropriately.
