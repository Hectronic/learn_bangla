## Context

We are separating content from code by migrating the massive `LECCIONES_DATA` structure out of `script.js` into a dedicated JSON file (`data/course_data.json`). Simultaneously, we are improving the visual layout of the Learning Hub roadmap by grouping related lessons into styled `.unit-box` containers.

## Goals / Non-Goals

**Goals:**
- Externalize all hardcoded course data into a standalone `data/course_data.json` file.
- Update `script.js` to initialize the app asynchronously via `fetch`.
- Refactor the roadmap rendering function `updateRoadmapDOM()` to group lessons into `.unit-box` wrappers.
- Style `.unit-box` in `style.css` with subtle backgrounds and borders to visually group the lessons of a single unit.

**Non-Goals:**
- Do not change the actual content or progress logic. The data object remains exactly the same; it's simply loaded via HTTP instead of a script constant.

## Decisions

### 1. Unified JSON Data File
- **Rationale**: We will extract the exact literal value of the `LECCIONES_DATA` array and write it into `data/course_data.json`. While we could theoretically split it into multiple files (one per lesson), a single unified JSON file is optimal for this SPA because:
  1. It requires only 1 fast asynchronous HTTP request during app init.
  2. The roadmap (`updateRoadmapDOM`) requires the metadata (titles, icons, unit mappings) of *all* lessons upfront to draw the tree.
  A custom Node.js script (`extract_data.js`) will be used to safely stringify and extract the data array into valid JSON format without manually copying thousands of lines.

### 2. Async App Initialization
- **Rationale**: `script.js` will declare `let LECCIONES_DATA = [];` globally. We will remove the `onload="initializeProgress()"` attribute from `index.html`'s `<body>`. Instead, we will add an `initApp()` async function at the bottom of `script.js` that fetches the JSON, assigns it to `LECCIONES_DATA`, and then calls `initializeProgress()` and `showTab('inicio')`.

### 3. Roadmap Unit Containers
- **Rationale**: `updateRoadmapDOM` will group lessons by `lesson.unidad`. For each unit, we will create a `<div class="unit-box">`. Inside it, we will append the unit banner `<div class="unit-banner">`, followed by a wrapper `<div class="unit-nodes-container">` that holds the timeline track and lesson nodes.
  `style.css` will define `.unit-box` as:
  ```css
  .unit-box {
      background: rgba(0,0,0,0.015);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      padding: 0 0 2rem 0;
      margin-bottom: 2.5rem;
      overflow: hidden;
  }
  .unit-nodes-container {
      padding: 0 1.5rem;
  }
  ```

## Risks / Trade-offs

- **[Risk 1] CORS issues on local `file://` execution**: Fetching JSON locally without a server causes CORS errors in Chrome/Safari.
  - *Mitigation*: The app uses Playwright for E2E tests, which inherently boots a local server (`http-server`). The user must be advised to use a local web server (like VSCode Live Server) to run the SPA locally going forward.
