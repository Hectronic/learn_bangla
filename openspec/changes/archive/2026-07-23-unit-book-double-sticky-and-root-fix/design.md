## Context

To completely resolve the issue where the lesson menu sidebar does not stick on desktop viewports, we will implement two fixes: changing the root horizontal overflow behavior from `hidden` to `clip`, and implementing a layered, double sticky layout on desktop (making both the Unit Book Header and the lesson sidebar sticky).

## Goals / Non-Goals

**Goals:**
- Fix root horizontal overflow in `style.css` so that descendant sticky containers function natively on all modern web browsers.
- Make the Unit Book Header (`.lesson-header-bar`) sticky at `top: 4.375rem` beneath the main header on desktop.
- Prevent vertical mobile screen crowding by keeping the mobile Unit Header static.
- Position the vertical sidebar (`.book-sidebar`) at `top: 10.5rem` on desktop to stack snuggly underneath the sticky Unit Header.

**Non-Goals:**
- Do not affect vertical scroll synchronization logic or other screens' state machines.

## Decisions

### 1. Root overflow-x: clip Fix
- **Rationale**: Modern web browsers fail to resolve sticky descendants if a parent has `overflow: hidden;`. By replacing `overflow-x: hidden;` on `html, body` with `overflow-x: clip;`, we prevent horizontal viewport overflow without creating an active scroll container. This preserves standard window scrolling and unblocks all descendant `position: sticky` elements instantly.

### 2. Double Sticky Layout (Desktop)
- **Rationale**: We will stack three layers of navigation stickiness vertically:
  1. **Tier 1 (Site Navbar)**: `.main-header` sticks at `top: 0` (height: 70px / `4.375rem`, z-index: 100).
  2. **Tier 2 (Unit Book Header)**: `.lesson-header-bar` sticks at `top: 4.375rem` (height: ~100px / `6rem`, background: `var(--bg-color)`, z-index: 50). This keeps the title and the "Volver al Mapa" button permanently visible.
  3. **Tier 3 (Lesson Navigation Sidebar)**: `.book-sidebar` sticks at `top: 10.5rem` (z-index: 10) on desktop.
  This creates a beautiful, layered textbook layout where all controls and context remain pinned while text rolls underneath.

### 3. Mobile Stacking Bypass (Mobile <= 768px)
- **Rationale**: Stacking multiple headers on mobile would take up too much vertical space. Thus, in the mobile media query, we reset `.lesson-header-bar` to `position: static;` and `background: transparent;`. This keeps mobile clean while preserving the mobile horizontal sticky bar `.book-sidebar` at `top: 3.75rem` (right beneath the main navbar).

## Risks / Trade-offs

*None*
