# Framework Selection — CS-51
## Display Team Name on Release Cards When Provided

**Story**: CS-51
**Date**: 2026-11-24
**Status**: CONFIRMED by user 2026-11-24

**Confirmed decisions**:
- Framework: Playwright (Node/TypeScript)
- Server mode: file:// protocol (direct file access, no http-server)
- Browsers: Chromium only

---

## 1. Framework Candidates

### Option A: Playwright (Node/TypeScript) — RECOMMENDED
- **Pros**: Native browser automation; excellent for vanilla JS apps; can run against static files directly; best DOM inspection; native CSV file download handling; built-in LocalStorage access; DevTools integration for accessibility tree inspection
- **Cons**: Requires Node.js setup
- **Fit**: 46 test cases covering DOM assertions, form submission, CSV download, LocalStorage verification, and accessibility
- **Test file format**: `.spec.ts` files

### Option B: Cypress (JavaScript)
- **Pros**: JavaScript-native; real-time feedback; strong debugging; excellent for SPA/vanilla apps
- **Cons**: Runs only in Chromium-based browsers by default; file download handling more complex; slower for large suites
- **Test file format**: `.cy.js` files

### Option C: pytest + Jest + jsdom (Python/JavaScript hybrid)
- **Pros**: Python-based; lightweight
- **Cons**: DOM testing without real browser; unsuitable for vanilla JS event handling and CSS pseudo-states; 46 TCs include visual/DOM assertions requiring a real browser
- **Verdict**: Not recommended for this stack

---

## 2. Recommended Framework: Playwright (Node/TypeScript)

**Rationale**:
- Static vanilla JS app requires real browser automation (not jsdom mocks)
- 46 TCs are predominantly DOM-centric (`.release-team` visibility, form validation, card rendering)
- CSV download verification (TC-037–TC-042) — Playwright's file download handling is production-grade
- LocalStorage access required — Playwright has built-in support
- Accessibility testing (TC-044–TC-046) — DevTools integration for accessibility tree inspection
- Zero source dependencies means tests can run against `file://` or a simple http-server

---

## 3. Test Structure

```
master_stlc/automation/CS-51/
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── pages/
│   └── release-dashboard.ts        (Page Object Model)
├── utils/
│   └── test-helpers.ts             (shared helpers)
└── tests/
    ├── team-name-positive.spec.ts   (TC-001–TC-007)
    ├── team-name-negative.spec.ts   (TC-008–TC-016)
    ├── team-name-boundary.spec.ts   (TC-017–TC-023)
    ├── regression.spec.ts           (TC-024–TC-036)
    └── csv-export.spec.ts           (TC-037–TC-042)
```

Accessibility scenarios (TC-043–TC-046) are marked `@manual_only` and will not be automated.

---

## 4. Dependencies

```json
{
  "devDependencies": {
    "@playwright/test": "^1.48.0",
    "@types/node": "^22.0.0",
    "typescript": "^5.6.0"
  }
}
```

Install command: `npm install && npx playwright install chromium`

---

## 5. Configuration

```typescript
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npx http-server ../../../../product_release_dashboard -p 8080 --silent',
    url: 'http://localhost:8080',
    reuseExistingServer: !process.env.CI,
  },
});
```

---

## 6. Open Questions for User Confirmation

1. **Framework**: Accept Playwright (Node/TypeScript) or choose an alternative?
2. **Server mode**: Tests run via `http-server` serving the static files at `localhost:8080` (recommended) or `file://` protocol?
3. **Browsers**: Chromium only (fastest, recommended for CI) or Chromium + Firefox?

---

## 7. Pending Gate

**Pipeline is paused — awaiting user confirmation before automation generation proceeds.**
