## Why

Currently, progress statistics (Study Streak, Experience Points, and Gold Badges) are only visible when the user is actively viewing the main learning hub roadmap. Relocating these elements to the site's main sticky header gives them global and permanent visibility across all tabs (Gramática, Cultura, Historia, etc.) as Héctor studies, creating a cohesive, gamified experience. Removing them from the hub dashboard eliminates duplicate IDs and results in a cleaner, more spacious roadmap layout.

## What Changes

- **Global Gamified Header**:
  - Add a compact, elegant user stats bar (`.header-user-stats-bar`) inside `.header-container` in the site `<header>` element.
  - It will contain the elements with the exact same IDs (`user-streak`, `user-xp`, `user-badges`) so that existing Javascript progress-rendering logic continues to update them natively.
- **Roadmap Dashboard Uncluttering**:
  - Completely remove the `.user-stats-panel` container and its card elements from `#aprendizaje-hub-screen` in `index.html`.
- **Responsive Header Stats Styles**:
  - Maquetate `.header-user-stats-bar` with CSS flexbox.
  - On desktop viewports, align them between the logo and navigation menu.
  - On mobile/tablet viewports (screens <= 992px), enable `.header-container { flex-wrap: wrap; }` and let `.header-user-stats-bar` take full width (`width: 100%`) and center its items beneath the logo, keeping them accessible without crowding touch navigation buttons.

## Capabilities

### New Capabilities
*None*

### Modified Capabilities
- `learning_path`: Move Study Streak, XP, and gold badges to the main site navigation header for global persistent visibility, removing the duplicate card panel from the learning hub dashboard.

## Impact

- `index.html`:
  - Relocate the stats elements and their exact IDs from `#aprendizaje-hub-screen` to the main site `<header>`'s `.header-container`.
- `style.css`:
  - Add styles for `.header-user-stats-bar` and its items, making badges ultra-compact inside the header.
  - Add responsive rules inside the media query to center the stats bar on a new row for mobile screens.
