## 1. Differentiated Sidebar Alignment Logic

- [x] 1.1 In `script.js`'s `openUnitAsBook()`, locate the scroll active button centering section.
- [x] 1.2 Refactor it to:
    - On mobile (width <= 768px): Keep calling `activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })`.
    - On desktop (width > 768px): Check `if (sidebarContainer.scrollHeight > sidebarContainer.clientHeight)`. If so, calculate the localized relative centered vertical offset and call `sidebarContainer.scrollTo({ top: offset, behavior: "smooth" })` to strictly confine scrolling within the sidebar element and protect the main viewport scroll.

## 2. Verification and Testing

- [x] 2.1 Run `npm run test:e2e` to verify that all 32 Playwright E2E tests continue to pass 100% cleanly with zero regressions.
