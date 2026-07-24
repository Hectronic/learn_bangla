## Context

The Welcome page's `.btn-mega-cta` features an exceptionally beautiful style: linear gradients, hover-lifts (`translateY(-5px)`), and drop shadows. We want to apply this same premium visual grammar across *all* regular buttons on the website (`.btn-primary`, `.btn-secondary`, `.btn-outline`), bringing high-end visual cohesion to the SPA.

## Goals / Non-Goals

**Goals:**
- Overhaul the styling of all main button classes in `style.css`.
- Ensure all regular primary buttons (`.btn-primary`) utilize the premium green-dark green linear gradient background.
- Ensure all secondary (`.btn-secondary`) and outline (`.btn-outline`) buttons implement the same smooth hover-lifting transition and soft drop shadows.
- Organise the buttons section inside `style.css` so that all declarations are clean, grouped, and highly readable.

**Non-Goals:**
- We will not change any HTML class names or script click behaviors. The changes are strictly cosmetic and layout-based inside `style.css`.

## Decisions

### 1. Unified Sizing and Base Styling
- **Rationale**: We will unify the base padding, typography, border-radii, and transition speed inside `.btn` so that all children inherit them automatically:
  ```css
  .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: inherit;
      font-weight: 700;
      border-radius: var(--radius-lg); /* Slightly more rounded to feel premium */
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1);
      border: 1px solid transparent;
      text-decoration: none;
      gap: 0.5rem;
  }
  ```

### 2. Gradient-Centered Primary Buttons
- **Rationale**: The core primary button (`.btn-primary`) will match the home page CTA's rich green gradient:
  - Default: `background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%); color: white; box-shadow: 0 4px 15px rgba(0, 106, 78, 0.2);`
  - Hover: `transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0, 106, 78, 0.3); background: linear-gradient(135deg, var(--primary-light) 0%, var(--primary-color) 100%);`

### 3. Styled Secondary & Outline Buttons
- **Rationale**: 
  - `.btn-secondary`: Clean white/slate button with a fine gray border, lifting up and gaining a soft shadow on hover.
  - `.btn-outline`: Transparent background, prominent primary borders, shifting to a soft green glowing glow on hover.

## Risks / Trade-offs

*None*
