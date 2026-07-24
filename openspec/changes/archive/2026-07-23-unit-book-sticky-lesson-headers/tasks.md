## 1. Implement Contact-List Sticky Headers in CSS

- [x] 1.1 In `style.css` (around line 4468), locate the `.book-lesson-header` rule.
- [x] 1.2 Update `.book-lesson-header` to apply the sticky attributes:
    ```css
    .book-lesson-header {
        margin-bottom: 1.5rem;
        padding-bottom: 0.75rem;
        padding-top: 1rem;
        border-bottom: 2px solid var(--primary-color);
        position: sticky;
        top: 10.5rem; /* Stacked right below the Unit Header */
        background: var(--bg-color); /* Solid background to prevent overlap bleed */
        z-index: 30; /* Below Unit Header but above lesson content */
    }
    ```

## 2. Implement Mobile Stacking Bypass

- [x] 2.1 In `style.css`'s `@media (max-width: 768px)` media query (around line 4640), update the rule that resets the Unit header (`.lesson-header-bar`) to also include `.book-lesson-header`:
    ```css
        .lesson-header-bar,
        .book-lesson-header {
            position: static;
            background: transparent;
        }
        .book-lesson-header {
            padding-top: 0;
        }
    ```

## 3. Verification and Testing

- [x] 3.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly.
