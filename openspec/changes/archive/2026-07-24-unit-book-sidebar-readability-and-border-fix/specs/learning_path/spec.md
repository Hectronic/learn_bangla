## ADDED Requirements

### Requirement: Enhanced Sidebar Readability and High Contrast
The system SHALL display the Unit Book sidebar links using a high-contrast text color (`#475569` slate 600) to ensure legibility and clear reading paths on all screen displays.

#### Scenario: Displaying lesson menu links
- **WHEN** the user opens the Unit Book reader
- **THEN** all lesson links in the sticky sidebar are cleanly rendered in `#475569`, providing maximum readability.

### Requirement: Pixel-Stable Hover Transitions
The system SHALL keep border bounding boxes pixel-stable during hover transitions on sidebar menu links, preventing layout shifting or single-pixel border line drawing artifacts.

#### Scenario: Hovering over lesson links
- **WHEN** the user hovers over a lesson link in the sidebar
- **THEN** only the background color and text color change, while the border remains fully transparent (`border-color: transparent;`), preventing 1-pixel border jump lines.
