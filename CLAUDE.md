# FashionShop_FE

## Project

E-commerce storefront selling **sportswear / athletic fashion**, brand name "Bứt Phá".
UI language: Vietnamese only (no language switcher; API `lang` is always `vi`). Stack: Vite, React, TypeScript, Tailwind v4, shadcn/ui, react-router, zustand, react-query, i18next.
Visual direction: high-contrast black/white, orange accent, bold uppercase condensed headings. Not luxury/editorial.
Auth uses email + password (no username). API is mocked in `src/services/authApi.ts` until the real backend exists.

## Testing policy

This project does **not** write tests. This overrides the global TDD rules.

- Do not write unit, integration, or E2E tests.
- Do not install or configure Vitest, Testing Library, or Playwright.
- Skip the TDD workflow and the 80% coverage requirement. Do not invoke `tdd-guide` or `e2e-runner`.
- Verify changes with `npm run build` (typecheck + build) and manual checks in the browser via Chrome DevTools MCP.
