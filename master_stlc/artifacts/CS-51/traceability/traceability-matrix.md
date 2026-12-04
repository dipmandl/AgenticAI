# Traceability Matrix — CS-51
## Display Team Name on Release Cards When Provided

**Story**: CS-51  
**Generated**: 2026-11-24  
**Automation Root**: `automation/CS-51/`  
**Framework**: Playwright (Node/TypeScript)

---

## Full Traceability Matrix

| TC-ID  | REQ-ID            | AC     | Scenario (abbreviated)                                          | Automation File                          | Test Function Name                                                                                   | Status        |
|--------|-------------------|--------|-----------------------------------------------------------------|------------------------------------------|------------------------------------------------------------------------------------------------------|---------------|
| TC-001 | FR-2, FR-6        | AC-1   | Non-empty teamName displays "Team: <value>"                     | tests/team-name-positive.spec.ts         | TC-001: Release card with non-empty teamName displays formatted label                                | AUTOMATED     |
| TC-002 | FR-2, FR-6, FR-9  | AC-1, AC-7 | Multiple cards display distinct teamName values             | tests/team-name-positive.spec.ts         | TC-002: Multiple cards each display their own distinct teamName                                      | AUTOMATED     |
| TC-003 | FR-2, FR-4        | AC-1, AC-4 | Form submission with teamName creates correct card          | tests/team-name-positive.spec.ts         | TC-003: Form submission with teamName creates a card that shows the team name                        | AUTOMATED     |
| TC-004 | FR-2, FR-6        | AC-1, AC-5 | Edit and change teamName updates card correctly             | tests/team-name-positive.spec.ts         | TC-004: Editing a release and changing teamName updates the card correctly                           | AUTOMATED     |
| TC-005 | FR-7, NFR-1       | AC-5   | LocalStorage releases with teamName display after change        | tests/team-name-positive.spec.ts         | TC-005: Existing LocalStorage releases with populated teamName display correctly after change        | AUTOMATED     |
| TC-006 | FR-2              | AC-1   | Single-character teamName "A" displays                          | tests/team-name-positive.spec.ts         | TC-006: Single-character non-whitespace teamName displays as "Team: A"                               | AUTOMATED     |
| TC-007 | FR-2              | AC-1   | Explicit string "Unknown" renders as "Team: Unknown"            | tests/team-name-positive.spec.ts         | TC-007: Explicit string "Unknown" renders as "Team: Unknown" (no special-casing)                     | AUTOMATED     |
| TC-008 | FR-3, FR-6        | AC-2   | Empty string teamName hides team row                            | tests/team-name-negative.spec.ts         | TC-008: Release card with empty string teamName hides the .release-team row                          | AUTOMATED     |
| TC-009 | FR-3, FR-8        | AC-2, AC-6 | Undefined teamName hides team row                           | tests/team-name-negative.spec.ts         | TC-009: Release card with undefined teamName hides the .release-team row                             | AUTOMATED     |
| TC-010 | FR-3              | AC-2   | Null teamName hides team row                                    | tests/team-name-negative.spec.ts         | TC-010: Release card with null teamName hides the .release-team row                                  | AUTOMATED     |
| TC-011 | FR-3              | AC-2   | Non-string falsy teamName (0) hides team row                    | tests/team-name-negative.spec.ts         | TC-011: Non-string falsy teamName value (0) is treated as empty and row is hidden                    | AUTOMATED     |
| TC-012 | FR-4, FR-5        | AC-4   | Form submission with empty teamName succeeds                    | tests/team-name-negative.spec.ts         | TC-012: Form submission with empty teamName field succeeds without a validation error                | AUTOMATED     |
| TC-013 | FR-5              | AC-4   | "Team name is required." error never shown                      | tests/team-name-negative.spec.ts         | TC-013: "Team name is required." error message is never shown for empty teamName                     | AUTOMATED     |
| TC-014 | FR-4              | AC-4   | Form label reads "Team Name (optional)"                         | tests/team-name-negative.spec.ts         | TC-014: Form label for teamName input reads "Team Name (optional)"                                   | AUTOMATED     |
| TC-015 | FR-3, FR-6        | AC-4   | Clear teamName in edit mode — row hidden after save             | tests/team-name-negative.spec.ts         | TC-015: Clearing teamName in edit mode and saving results in hidden team row                         | AUTOMATED     |
| TC-016 | FR-8, NFR-1       | AC-6   | LocalStorage releases with empty teamName hide row              | tests/team-name-negative.spec.ts         | TC-016: Existing LocalStorage releases with undefined or empty teamName hide the team row            | AUTOMATED     |
| TC-017 | FR-3              | AC-3   | Whitespace-only (3 spaces) teamName hides row                   | tests/team-name-boundary.spec.ts         | TC-017: Whitespace-only teamName (3 spaces) is treated as empty and row is hidden                    | AUTOMATED     |
| TC-018 | FR-3              | AC-3   | Single space teamName hides row                                 | tests/team-name-boundary.spec.ts         | TC-018: Single space teamName " " is treated as empty and row is hidden                              | AUTOMATED     |
| TC-019 | FR-3              | AC-3   | Tab/newline padding teamName hides row                          | tests/team-name-boundary.spec.ts         | TC-019: Mixed whitespace teamName (tab and newline) is treated as empty                              | AUTOMATED     |
| TC-020 | FR-2              | AC-1   | Leading/trailing whitespace trims and displays                  | tests/team-name-boundary.spec.ts         | TC-020: teamName with leading/trailing whitespace trims to non-empty value and displays              | AUTOMATED     |
| TC-021 | FR-9              | AC-7   | Mixed list renders each card independently                      | tests/team-name-boundary.spec.ts         | TC-021: Mixed list — releases with and without teamName render each card independently               | AUTOMATED     |
| TC-022 | FR-3, FR-9        | AC-2, AC-7 | All-empty list — no team rows; layout consistent            | tests/team-name-boundary.spec.ts         | TC-022: All releases have empty teamName — no team rows shown; layout consistent                     | AUTOMATED     |
| TC-023 | FR-2, FR-9        | AC-1, AC-7 | All-populated list — all team rows; layout consistent       | tests/team-name-boundary.spec.ts         | TC-023: All releases have populated teamName — all team rows shown; layout consistent                | AUTOMATED     |
| TC-024 | FR-9, NFR-3       | AC-7   | Breaking change badge renders correctly                         | tests/regression.spec.ts                 | TC-024: Breaking change badge still renders correctly on cards                                       | AUTOMATED     |
| TC-025 | FR-9, NFR-3       | AC-7   | Product filter continues to work                                | tests/regression.spec.ts                 | TC-025: Product filter continues to work correctly                                                   | AUTOMATED     |
| TC-026 | FR-9, NFR-3       | AC-7   | Text search still works                                         | tests/regression.spec.ts                 | TC-026: Text search / title filter continues to work correctly                                       | AUTOMATED     |
| TC-027 | FR-9, NFR-3       | AC-7   | Breaking change filter still works                              | tests/regression.spec.ts                 | TC-027: Breaking change filter still functions correctly                                             | AUTOMATED     |
| TC-028 | FR-7              | AC-5   | Edit button pre-populates teamName                              | tests/regression.spec.ts                 | TC-028: Edit button loads form with correct release data including teamName                           | AUTOMATED     |
| TC-029 | FR-9, NFR-3       | AC-7   | Delete button removes release                                   | tests/regression.spec.ts                 | TC-029: Delete button removes a release from the list                                                | AUTOMATED     |
| TC-030 | FR-7, NFR-1       | AC-5   | JSON import with teamName populates card                        | tests/regression.spec.ts                 | TC-030: JSON import works for releases that include a populated teamName                             | AUTOMATED     |
| TC-031 | FR-8, NFR-1       | AC-6   | JSON import without teamName hides team row                     | tests/regression.spec.ts                 | TC-031: JSON import works for releases without a teamName field — card hides team row                | AUTOMATED     |
| TC-032 | FR-9, NFR-3       | AC-7   | Card layout consistent with and without team row                | tests/regression.spec.ts                 | TC-032: Card layout and spacing remain consistent whether team row is shown or hidden                | AUTOMATED     |
| TC-033 | FR-5              | AC-4   | Required field validation unchanged (product, version, etc.)    | tests/regression.spec.ts                 | TC-033: Form validation still requires product, version, title, description, and releaseDate         | AUTOMATED     |
| TC-034 | FR-9, NFR-3       | AC-7   | Cancel Edit discards changes                                    | tests/regression.spec.ts                 | TC-034: Cancel Edit button discards changes and returns to list view                                 | AUTOMATED     |
| TC-035 | FR-9, NFR-3, NFR-5| AC-7   | Responsive layout unaffected on mobile viewport (< 760px)       | tests/regression.spec.ts                 | TC-035: Responsive layout on mobile viewport is unaffected by team row change                        | AUTOMATED     |
| TC-036 | FR-9, NFR-3       | AC-7   | Empty state message shows when no matches                       | tests/regression.spec.ts                 | TC-036: Empty state message appears when no releases match active filters                            | AUTOMATED     |
| TC-037 | FR-7              | AC-5   | CSV export includes teamName column header                      | tests/csv-export.spec.ts                 | TC-037: CSV export includes the teamName column header                                               | AUTOMATED     |
| TC-038 | FR-7              | AC-1   | CSV exports actual team name for populated teamName             | tests/csv-export.spec.ts                 | TC-038: CSV export outputs actual team name for releases with populated teamName                     | AUTOMATED     |
| TC-039 | NFR-1             | AC-6   | CSV exports "" (not "Unknown") for empty teamName               | tests/csv-export.spec.ts                 | TC-039: CSV export outputs empty string for releases without teamName — not "Unknown"                | AUTOMATED     |
| TC-040 | FR-7              | AC-5   | CSV export is valid CSV format with correct escaping            | tests/csv-export.spec.ts                 | TC-040: CSV export produces valid, well-formed CSV with proper escaping for teamName containing comma| AUTOMATED     |
| TC-041 | NFR-1             | —      | CSV filename has correct year-month stamp                       | tests/csv-export.spec.ts                 | TC-041: CSV export filename includes the correct year-month timestamp                                | AUTOMATED     |
| TC-042 | FR-8, NFR-1       | AC-6   | CSV with empty teamName re-imports correctly                    | tests/csv-export.spec.ts                 | TC-042: Exported CSV (with empty teamName) can be re-imported as JSON without errors                 | AUTOMATED     |
| TC-043 | —                 | —      | INTEGRATION RISK — downstream smoke test placeholder            | N/A                                      | N/A — manual coordination required with downstream system owners                                     | MANUAL_ONLY   |
| TC-044 | NFR-2             | AC-2   | Hidden team element excluded from accessibility tree            | N/A                                      | N/A — requires browser DevTools / screen reader                                                      | MANUAL_ONLY   |
| TC-045 | NFR-2             | AC-2   | No orphaned aria attributes when team row hidden                | N/A                                      | N/A — requires Axe / Lighthouse audit                                                                | MANUAL_ONLY   |
| TC-046 | NFR-2             | AC-7   | aria-live region still functions correctly                      | N/A                                      | N/A — requires screen reader (NVDA / VoiceOver)                                                      | MANUAL_ONLY   |

---

## Summary

| Status       | Count |
|--------------|-------|
| AUTOMATED    | 42    |
| MANUAL_ONLY  | 4     |
| SKIPPED      | 0     |
| **TOTAL**    | **46**|

---

## Acceptance Criteria Coverage

| AC    | Covered By TCs                                                     | Automated TCs                                           |
|-------|--------------------------------------------------------------------|---------------------------------------------------------|
| AC-1  | TC-001, TC-002, TC-003, TC-004, TC-005, TC-006, TC-007, TC-020, TC-023, TC-038 | All 10 — AUTOMATED                      |
| AC-2  | TC-008, TC-009, TC-010, TC-011, TC-022, TC-044, TC-045            | TC-008–TC-011, TC-022 AUTOMATED; TC-044–TC-045 MANUAL   |
| AC-3  | TC-017, TC-018, TC-019                                            | All 3 — AUTOMATED                                       |
| AC-4  | TC-003, TC-012, TC-013, TC-014, TC-015, TC-033                    | All 6 — AUTOMATED                                       |
| AC-5  | TC-004, TC-005, TC-028, TC-030, TC-037, TC-038, TC-040, TC-042    | All 8 — AUTOMATED                                       |
| AC-6  | TC-009, TC-016, TC-031, TC-039, TC-042                            | All 5 — AUTOMATED                                       |
| AC-7  | TC-002, TC-021–TC-036, TC-044–TC-046                              | TC-002, TC-021–TC-036 AUTOMATED; TC-044–TC-046 MANUAL   |

All 7 acceptance criteria are covered. All automated TCs exercise observable DOM/behavior assertions — no internal function call assertions.

---

## Manual-Only Test Cases

| TC-ID  | Reason                                                                                       |
|--------|----------------------------------------------------------------------------------------------|
| TC-043 | Requires human coordination with downstream CSV consumers — no automated equivalent          |
| TC-044 | Requires browser DevTools Accessibility panel or screen reader — not automatable with Playwright assertions alone |
| TC-045 | Requires Axe/Lighthouse audit tooling — out of scope for this Playwright suite               |
| TC-046 | Requires active screen reader (NVDA/VoiceOver) — not automatable in headless Chromium        |

---

## Notes

- All automated tests use the Page Object Model (`pages/ReleaseDashboardPage.ts`).
- `beforeEach` clears LocalStorage and reloads to guarantee test isolation.
- TC-039 carries a **BREAKING CHANGE** notice inline — downstream systems receiving `"Unknown"` will now receive `""`.
- TC-043 is documented as a risk marker; it requires manual stakeholder coordination before deployment.
- The dashboard runs on `file://` protocol. `script.js` uses only LocalStorage (no fetch/XHR), so no CORS issues are expected under file://.
