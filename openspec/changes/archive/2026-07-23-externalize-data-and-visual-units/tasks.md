## 1. Data Extraction & Async Initialization

- [ ] 1.1 Create a temporary node script `extract_data.js` to safely parse the `LECCIONES_DATA` array from `script.js` and write it as valid JSON to a new file: `data/course_data.json`.
- [ ] 1.2 Remove the hardcoded `const LECCIONES_DATA = [...]` array from `script.js` (around lines 2370 to 3980), replacing it with `let LECCIONES_DATA = [];`.
- [ ] 1.3 In `index.html`, remove `onload="initializeProgress()"` from the `<body>` tag.
- [ ] 1.4 At the bottom of `script.js`, create an async IIFE or function `initApp()` that calls `fetch('./data/course_data.json')`, assigns the result to `LECCIONES_DATA`, and then manually calls `initializeProgress()` and `showTab('inicio')`.

## 2. Roadmap Visual Containers

- [ ] 2.1 In `script.js`'s `updateRoadmapDOM()`, refactor the rendering loop to group lessons by `.unidad`. Create a `.unit-box` wrapper div for each unit.
- [ ] 2.2 Inside each `.unit-box`, append the unit banner (using `createUnitBanner(unitId)`), then create a `.unit-nodes-container` div, and append all lesson nodes belonging to that unit into the container. Finally, append the `.unit-box` to `treeContainer`.
- [ ] 2.3 Modify the "Global Final Exam" node in `updateRoadmapDOM()` to either be appended in its own final `.unit-box` or nicely separated at the end of the tree.
- [ ] 2.4 In `style.css`, add styles for `.unit-box` (soft background, border, border-radius, margin-bottom) and `.unit-nodes-container` (padding to contain the nodes). Adjust any vertical line styles (`.roadmap-node::before`) if necessary to ensure the timeline track doesn't break visually.

## 3. Verification and Testing

- [ ] 3.1 Update E2E tests in `tests/e2e/learn_bangla.spec.js` (like test `12. Aprendizaje: Hub del Camino...`) to check for `.unit-box` instead of just the root tree container.
- [ ] 3.2 Run `npm run test:e2e` to verify all 32 Playwright E2E tests pass 100% cleanly in the local HTTP server environment.
