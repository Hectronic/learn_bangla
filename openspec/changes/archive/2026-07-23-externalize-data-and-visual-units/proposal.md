## Why

To improve codebase scalability and maintainability, it is essential to externalize the massive hardcoded `LECCIONES_DATA` structure from the core logic (`script.js`). Moving all lesson content, unit properties, theory pages, and quiz questions into a dedicated `data/` directory using JSON files makes the system much cleaner, modular, and easier to update (e.g., adding a new lesson no longer requires editing JavaScript). Furthermore, the Learning Hub Roadmap visually needs an upgrade: instead of lessons floating loose under a banner, visually grouping all lessons belonging to the same unit into a distinct UI container box greatly improves the mental model of progression for the student.

## What Changes

- **Data Externalization**:
  - Extract the `LECCIONES_DATA` array from `script.js`.
  - Create a new directory `data/` containing a `course_data.json` file (or an index pattern) housing the entire curriculum structure (units, lessons, theory, vocab, quizzes).
  - Refactor the app initialization in `script.js` to asynchronously `fetch()` and load this data into the global `LECCIONES_DATA` variable before rendering the DOM.
- **Visual Unit Containers (Roadmap)**:
  - Refactor `updateRoadmapDOM()` so that lessons are grouped by `unidad`.
  - Render a visual `<div class="unit-box">` for each unit. Inside it, place the Unit Banner as the header, followed by a wrapper containing all the lesson nodes of that unit.
  - Apply CSS styles to `.unit-box` (e.g., a subtle background card, rounded corners, padding) to clearly demarcate the boundaries of each unit on the Roadmap tree.

## Capabilities

### New Capabilities
- `data_fetching`: The application natively supports asynchronous JSON data fetching on initialization.

### Modified Capabilities
- `learning_path`: Enhance the Roadmap visual architecture to group lessons into distinct unit containers, and refactor the core data model to load asynchronously from external JSON files.

## Impact

- `script.js`:
  - Heavy refactor to remove the hardcoded `LECCIONES_DATA` array (approx 1600 lines deleted).
  - Implement an asynchronous initialization flow (`async function initApp()`).
  - Modify `updateRoadmapDOM` to group and render lessons inside `.unit-box` elements.
- `data/course_data.json` (New File):
  - Will house the complete curriculum data.
- `style.css`:
  - Add styles for `.unit-box` and `.unit-nodes-container` to maintain the beautiful vertical timeline aesthetic within grouped cards.
- `index.html`:
  - Remove `onload="initializeProgress()"` from `<body>` since initialization is now async and driven by `script.js`.
