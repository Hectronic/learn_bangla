## Context

To clean up the Unit Book view, we will remove the redundant "Libro de Unidad" tag at the top. To maximize visual appeal ("eye-candy"), we will overhaul the CSS styles of the textbook viewer, introducing premium borders, shadows, paper grids, fading gradients, and gorgeous row highlights.

## Goals / Non-Goals

**Goals:**
- Completely remove `#libro-category-tag` from `index.html`.
- Remove tag-updating JavaScript code from `script.js`'s `openUnitAsBook()`.
- Add gorgeous, textbook-like aesthetic features in `style.css`:
  - **Fading Gradient Dividers**: Re-style `.book-lesson-section` to use a custom `linear-gradient` border effect.
  - **Premium Sidebar Anchors**: Re-style `.book-sidebar` and `.book-sidebar-link` with a modern light slate background, padding transitions, and custom hover states.
  - **Polished Vocabulary Cards**: Style `.book-vocab-table` and `.book-vocab-table-wrapper` to have clear headers, alternate row striping, row highlights, and styled speaker `🔊` buttons.

**Non-Goals:**
- Do not affect any functional logic (quizzes, audio triggers, scroll calculations, or tab-routing).

## Decisions

### 1. Tag Removal and Safe JS Clean-up
- **Rationale**: Simply deleting `<span class="lesson-badge-category" id="libro-category-tag">` from `index.html` could cause JS crashes if `script.js` tries to call `.textContent` on `null`. Therefore, we must remove the DOM selection and value assignments `const tagEl = document.getElementById("libro-category-tag");` and its branch mutations entirely from `openUnitAsBook` in `script.js`.

### 2. Premium "Textbook" Aesthetic Overhaul
- **Rationale**:
  - **Dividers**: Applying a `background-image: linear-gradient(to right, ...)` border on `.book-lesson-section` is an extremely high-end UI design pattern. It fades the divider line smoothly at both ends, making it look organic, professional, and elegant.
  - **Sidebar**: By changing `.book-sidebar`'s background to a clean, light slate/blue color (`#f8fafc`) and adding `.active` transition gradients (`linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)`) with shadows, the sidebar feels like a native book catalog.
  - **Vocab Cards**: Instead of rendering table borders directly, wrapping tables in a `.book-vocab-table-wrapper` card with thin light gray borders, clean paddings, and zebra-striping makes vocabulary lists extremely pleasing and easy to read.

## Risks / Trade-offs

*None*
