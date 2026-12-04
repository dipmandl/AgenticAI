# Test Case Inventory — CS-51
## Display Team Name on Release Cards When Provided

**Story ID**: CS-51  
**Test Plan Reference**: `artifacts/CS-51/test-plans/test-plan.md` (TP-001)  
**Requirement Analysis Reference**: `artifacts/CS-51/requirements/requirement-analysis.md`  
**Generated**: 2026-11-24  
**Total Test Cases**: 47 (TC-001 – TC-046, with TC-046 split into TC-046a and TC-046b)  
**Status**: Revised — APPROVED

---

## Feature Group: Team Name Card Display (TC-001 to TC-023)

**Feature files**:
- `manual/CS-51/features/team_name_display_positive.feature` (TC-001 to TC-007)
- `manual/CS-51/features/team_name_display_negative.feature` (TC-008 to TC-016)
- `manual/CS-51/features/team_name_display_boundary.feature` (TC-017 to TC-023)

| TC-ID  | Title                                                                                     | Category | Priority | AC Mapped        | Tags                                              | Status |
|--------|-------------------------------------------------------------------------------------------|----------|----------|------------------|---------------------------------------------------|--------|
| TC-001 | Release card with non-empty teamName displays formatted label                             | Positive | P1       | AC-1             | @positive @smoke @critical @ui                    | Draft  |
| TC-002 | Multiple cards each display their own distinct teamName                                   | Positive | P1       | AC-1, AC-7       | @positive @regression @critical @ui               | Draft  |
| TC-003 | Form submission with teamName creates a card that shows the team name                     | Positive | P1       | AC-1, AC-4       | @positive @smoke @critical @ui                    | Draft  |
| TC-004 | Editing a release and changing teamName updates the card correctly                        | Positive | P1       | AC-1, AC-5       | @positive @regression @critical @ui               | Draft  |
| TC-005 | Existing LocalStorage releases with populated teamName display correctly                  | Positive | P1       | AC-5             | @positive @regression @critical @ui               | Draft  |
| TC-006 | Single-character non-whitespace teamName displays as "Team: A"                            | Positive | P2       | AC-1             | @positive @boundary @high @ui                     | Draft  |
| TC-007 | Explicit string "Unknown" renders as "Team: Unknown" without special-casing               | Positive | P2       | AC-1             | @positive @regression @high @ui                   | Draft  |
| TC-008 | Release card with empty string teamName hides the .release-team row                       | Negative | P1       | AC-2             | @negative @smoke @critical @ui                    | Draft  |
| TC-009 | Release card with undefined teamName hides the .release-team row                          | Negative | P1       | AC-2, AC-6       | @negative @smoke @critical @ui                    | Draft  |
| TC-010 | Release card with null teamName hides the .release-team row                               | Negative | P1       | AC-2             | @negative @regression @critical @ui               | Draft  |
| TC-011 | Non-string falsy teamName value 0 is treated as empty and row is hidden                   | Negative | P2       | AC-2             | @negative @boundary @high @ui                     | Draft  |
| TC-012 | Form submission with empty teamName field succeeds without a validation error             | Negative | P1       | AC-4             | @negative @smoke @critical @ui                    | Draft  |
| TC-013 | "Team name is required." error message is never shown for empty teamName input            | Negative | P1       | AC-4             | @negative @smoke @critical @ui                    | Draft  |
| TC-014 | Form label for teamName input reads "Team Name (optional)"                                | Negative | P2       | AC-4             | @negative @regression @high @ui                   | Draft  |
| TC-015 | Clearing teamName in edit mode and saving results in hidden team row                      | Negative | P1       | AC-2, AC-4       | @negative @regression @critical @ui               | Draft  |
| TC-016 | Existing LocalStorage releases with undefined or empty teamName hide the team row         | Negative | P1       | AC-6             | @negative @regression @critical @ui               | Draft  |
| TC-017 | Whitespace-only teamName (3 spaces) is treated as empty and row is hidden                 | Boundary | P1       | AC-3             | @boundary @smoke @critical @ui                    | Draft  |
| TC-018 | Single space teamName " " is treated as empty and row is hidden                           | Boundary | P1       | AC-3             | @boundary @smoke @critical @ui                    | Draft  |
| TC-019 | Mixed whitespace teamName (tab and newline padding) is treated as empty                   | Boundary | P2       | AC-3             | @boundary @regression @high @ui                   | Draft  |
| TC-020 | teamName with leading/trailing whitespace trims to non-empty value and displays           | Boundary | P2       | AC-1             | @boundary @regression @high @ui                   | Draft  |
| TC-021 | Mixed list — releases with and without teamName render each card independently            | Boundary | P1       | AC-7             | @boundary @smoke @critical @ui                    | Draft  |
| TC-022 | All releases have empty teamName — no team rows shown; layout consistent across all cards | Boundary | P2       | AC-2, AC-7       | @boundary @regression @high @ui                   | Draft  |
| TC-023 | All releases have populated teamName — all team rows shown; layout consistent             | Boundary | P2       | AC-1, AC-7       | @boundary @regression @high @ui                   | Draft  |

---

## Feature Group: Dashboard Functionality (TC-024 to TC-036)

**Feature file**: `manual/CS-51/features/team_name_regression.feature`

| TC-ID  | Title                                                                            | Category   | Priority | AC Mapped | Tags                                      | Status |
|--------|----------------------------------------------------------------------------------|------------|----------|-----------|-------------------------------------------|--------|
| TC-024 | Breaking change badge still renders correctly on cards                           | Regression | P2       | AC-7      | @regression @high @ui                     | Draft  |
| TC-025 | Product filter continues to work correctly                                       | Regression | P2       | AC-7      | @regression @high @ui                     | Draft  |
| TC-026 | Text search title filter continues to work correctly                             | Regression | P2       | AC-7      | @regression @high @ui                     | Draft  |
| TC-027 | Breaking change filter still functions correctly                                 | Regression | P2       | AC-7      | @regression @high @ui                     | Draft  |
| TC-028 | Edit button loads form pre-populated with correct release data including teamName | Regression | P2      | AC-5      | @regression @high @ui                     | Draft  |
| TC-029 | Delete button removes a release from the list and from localStorage              | Regression | P2       | AC-7      | @regression @high @ui                     | Draft  |
| TC-030 | JSON import works for releases that include a populated teamName                 | Regression | P2       | AC-5      | @regression @high @ui                     | Draft  |
| TC-031 | JSON import works for releases without a teamName field — card hides team row    | Regression | P2       | AC-6      | @regression @high @ui                     | Draft  |
| TC-032 | Card layout and spacing remain consistent whether team row is shown or hidden    | Regression | P1       | AC-7      | @regression @critical @ui                 | Draft  |
| TC-033 | Form validation still requires product, version, title, description, releaseDate | Regression | P1       | AC-4      | @regression @critical @ui                 | Draft  |
| TC-034 | Cancel Edit button discards changes and returns to list view                     | Regression | P3       | AC-7      | @regression @medium @ui                   | Draft  |
| TC-035 | Responsive layout on mobile viewport less than 760px is unaffected               | Regression | P2       | AC-7      | @regression @high @ui                     | Draft  |
| TC-036 | Empty state message appears when no releases match active filters                | Regression | P3       | AC-7      | @regression @medium @ui                   | Draft  |

---

## Feature Group: CSV Export and Integration (TC-037 to TC-043)

**Feature file**: `manual/CS-51/features/team_name_csv_integration.feature`

| TC-ID  | Title                                                                            | Category        | Priority | AC Mapped | Tags                                                      | Status |
|--------|----------------------------------------------------------------------------------|-----------------|----------|-----------|-----------------------------------------------------------|--------|
| TC-037 | CSV export includes the teamName column header                                   | CSV Integration | P1       | AC-5      | @positive @smoke @critical @ui                            | Draft  |
| TC-038 | CSV export outputs actual team name for releases with populated teamName         | CSV Integration | P1       | AC-1      | @positive @smoke @critical @ui                            | Draft  |
| TC-039 | CSV export outputs empty string for releases without teamName — not "Unknown"    | CSV Integration | P1       | AC-6      | @negative @smoke @critical @ui                            | Draft  |
| TC-040 | CSV export produces valid well-formed CSV with correct escaping                  | CSV Integration | P2       | AC-5      | @positive @regression @high @ui                           | Draft  |
| TC-041 | CSV export filename includes the correct year-month timestamp                    | CSV Integration | P3       | —         | @regression @medium @ui                                   | Draft  |
| TC-042 | Exported CSV with empty teamName can be re-imported as JSON without errors       | CSV Integration | P2       | AC-6      | @regression @high @ui                                     | Draft  |
| TC-043 | INTEGRATION RISK — Downstream system smoke test for CSV Unknown to empty change  | CSV Integration | P1       | —         | @negative @regression @manual_only @critical              | Draft  |

---

## Feature Group: Accessibility (TC-044 to TC-046)

**Feature file**: `manual/CS-51/features/team_name_accessibility.feature`

| TC-ID   | Title                                                                              | Category      | Priority | AC Mapped | Tags                                                        | Status |
|---------|------------------------------------------------------------------------------------|---------------|----------|-----------|-------------------------------------------------------------|--------|
| TC-044  | Hidden .release-team element is excluded from the accessibility tree               | Accessibility | P2       | AC-2      | @positive @regression @manual_only @high @ui                | Draft  |
| TC-045  | No orphaned aria attributes on the card when team row is hidden                    | Accessibility | P2       | AC-2      | @positive @regression @manual_only @high @ui                | Draft  |
| TC-046a | aria-live region announces new release addition after team row change              | Accessibility | P3       | AC-7      | @positive @regression @manual_only @medium @ui              | Draft  |
| TC-046b | aria-live region announces release deletion after team row change                  | Accessibility | P3       | AC-7      | @positive @regression @manual_only @medium @ui              | Draft  |

---

## Acceptance Criteria Coverage Summary

| Acceptance Criterion | Description                                                               | Covered By TCs                                              |
|----------------------|---------------------------------------------------------------------------|-------------------------------------------------------------|
| AC-1                 | Non-empty teamName renders "Team: &lt;teamName&gt;"                       | TC-001, TC-002, TC-003, TC-004, TC-005, TC-006, TC-007, TC-020, TC-023, TC-038 |
| AC-2                 | Empty teamName hides team row; spacing looks normal                       | TC-008, TC-009, TC-010, TC-011, TC-022, TC-044, TC-045      |
| AC-3                 | Whitespace-only teamName treated as empty; row hidden                     | TC-017, TC-018, TC-019                                      |
| AC-4                 | Form submission with blank teamName succeeds; no validation error         | TC-003, TC-012, TC-013, TC-014, TC-015, TC-033              |
| AC-5                 | Existing LocalStorage releases with populated teamName display correctly  | TC-004, TC-005, TC-028, TC-030, TC-037, TC-038, TC-040, TC-042 |
| AC-6                 | Existing LocalStorage releases with undefined/empty teamName hide team row| TC-009, TC-016, TC-031, TC-039, TC-042                      |
| AC-7                 | Mixed-list card layout is consistent regardless of team name visibility   | TC-002, TC-021, TC-022, TC-023, TC-024–TC-036, TC-044–TC-046 |

All 7 acceptance criteria are covered.

---

## Priority Summary

| Priority | Count | TC IDs                                                                                     |
|----------|-------|--------------------------------------------------------------------------------------------|
| P1       | 21    | TC-001–TC-005, TC-008–TC-010, TC-012, TC-013, TC-015–TC-018, TC-021, TC-032, TC-033, TC-037–TC-039, TC-043 |
| P2       | 22    | TC-006, TC-007, TC-011, TC-014, TC-019, TC-020, TC-022–TC-031, TC-035, TC-040, TC-042, TC-044, TC-045 |
| P3       | 4     | TC-034, TC-036, TC-041, TC-046a, TC-046b                                                   |

---

## Notes

- **TC-033** is implemented as a Scenario Outline covering all 5 required fields (product, version, title, description, releaseDate) in one test entry.
- **TC-039** and **TC-043** flag a confirmed HIGH-risk breaking change to downstream CSV consumers. TC-043 is MANUAL-only and requires stakeholder coordination before deployment.
- **TC-044**, **TC-045**, **TC-046a**, **TC-046b** are MANUAL-only accessibility tests requiring browser DevTools, Axe/Lighthouse, or a screen reader. See inline comments in the feature file for the automation exclusion rationale for each scenario.
- **TC-046** was split into TC-046a and TC-046b to satisfy the atomic scenario rule; both retain the `@TC-046` traceability tag to preserve test plan mapping.
- **TC-015** covers both AC-2 (empty teamName hides row after edit-clear) and AC-4 (form submission with blank teamName succeeds); both ACs are listed in the AC Mapped column.
- All feature files reference implementation details: `.release-team` CSS class, `renderReleaseList()`, `#teamName`, `#team-name-error`, and localStorage key `"releaseNotesDashboard.releases"`.
