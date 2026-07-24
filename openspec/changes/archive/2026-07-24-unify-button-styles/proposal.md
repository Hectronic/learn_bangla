## Why

To achieve complete visual cohesion and polished aesthetics, the button design must be unified across the entire application. Héctor highly praised the premium look of the Welcome page's `.btn-mega-cta` (which features linear primary gradients, lifting hover translations, and soft shadows). Re-architecting and styling all button classes (`.btn-primary`, `.btn-secondary`, `.btn-outline`) and sizing utility tiers (`.btn-lg`, `.btn`, `.btn-sm`) around this gorgeous design style creates a highly consistent and premium user experience. Organizing the CSS into a tidy, dedicated component section ensures long-term maintainability.

## What Changes

- **Button Style Unification (CSS Component Overhaul)**:
  - **Primary Buttons (`.btn-primary`)**: Change to use the rich, premium green-dark green primary linear gradient, smooth lifting translates on hover, and soft green shadow glows.
  - **Secondary Buttons (`.btn-secondary`)**: Style with a solid clean background, fine border outline, and subtle rise transitions on hover with soft gray shadows.
  - **Outline Buttons (`.btn-outline`)**: Style with transparent backgrounds, prominent primary borders, and soft colored glows on hover.
  - **Unified Sizing Tiers**:
    - **Large (`.btn-lg`)**: `padding: 0.8rem 1.75rem`, `font-size: 1rem`.
    - **Normal (`.btn` base)**: `padding: 0.6rem 1.25rem`, `font-size: 0.9rem`.
    - **Small (`.btn-sm`)**: `padding: 0.4rem 0.85rem`, `font-size: 0.8rem`.
- **CSS Clean-up & Organization**:
  - Consolidate and clean up all main button classes inside a dedicated, perfectly commented "Global Buttons & Components" section in `style.css` to keep the codebase tidy and professional.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `home`: Unify the styling system for all button components across the application to conform with the Welcome page's premium hover-lift gradient style.

## Impact

- `style.css`:
  - Completely rewrite and organize the global `.btn` section (lines 330-380) to incorporate gradients, shadows, borders, scaling, and responsive properties.
