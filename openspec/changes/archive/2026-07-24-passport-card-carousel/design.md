## Context

We are turning the popular passport styled card on the Home welcome page into an interactive, auto-rotating factual carousel. 

## Goals / Non-Goals

**Goals:**
- Update `index.html` to house a multi-slide structure inside `.passport-card`.
- Implement `startPassportCarousel()` inside `script.js` to cycle slides every 6 seconds, and pause the loop upon manual navigation dot interaction.
- Add styles for the carousel, slider fades, and indicators inside `style.css`.
- Add relevant click-to-redirect button links in slides (e.g. History, Culture) calling `switchTab()` to enhance overall navigation.

**Non-Goals:**
- We will not import any heavy carousel slider JavaScript libraries (like Slick or Swiper). We will build it natively with a few lines of clean JS and CSS transitions, in line with repository standards.

## Decisions

### 1. Pure CSS & JS Transition
- **Rationale**: Stacking `.passport-slide` elements and toggling `.active` via Javascript's `setInterval` is highly efficient, modular, and requires no external libraries. Adding `@keyframes fadeInSlide` creates a beautiful, premium, slightly ascending fade transition.

### 2. Manual Navigation Pause
- **Rationale**: When a user clicks a slide indicator dot manually, we will cancel the autoplay interval (`clearInterval`) to prevent the card from shifting automatically while the user is actively reading it.

## Risks / Trade-offs

- **[Risk 1] Slide Height Shifting**: If slides have slightly different numbers of lines, the passport card container height could jump up and down, causing ugly layout shifts in the hero.
  - *Mitigation*: Set a fixed `min-height: 400px` on `.passport-card` and use vertical flexbox alignments (`display: flex; flex-direction: column; justify-content: space-between;`) to guarantee the card maintains an absolutely stable and gorgeous size across all slide transformations.
