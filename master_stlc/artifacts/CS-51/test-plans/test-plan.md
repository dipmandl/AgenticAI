# Test Plan — CS-51
## Display Team Name on Release Cards When Provided

**Test Plan ID**: TP-001  
**Story ID**: CS-51  
**Version**: 1.0  
**Date**: 2026-11-24  
**Author**: Test Planning Agent  
**Overall Risk Rating**: HIGH  
**Requirement Analysis Reference**: `artifacts/CS-51/requirements/requirement-analysis.md`  
**Impact Analysis Reference**: `artifacts/CS-51/impact/impact-analysis.md`

---

## 1. Test Objective

Verify that the Product Release Dashboard conditionally displays the team name on release cards, removes the mandatory validation on the teamName form field, updates the form label to signal optionality, and changes the `getDisplayTeamName()` CSV fallback from `"Unknown"` to an empty string — while keeping all existing dashboard functionality intact and flagging downstream integration risk introduced by the CSV export breaking change.

---

## 2. Story and Requirement References

| Reference Type | ID | Description |
|---|---|---|
| Story | CS-51 | Display Team Name on release cards when provided |
| Functional Req | FR-1 | .release-team element in card template |
| Functional Req | FR-2 | Show "Team: <teamName>" for non-empty value |
| Functional Req | FR-3 | Hide team row for empty / whitespace-only / undefined / absent teamName |
| Functional Req | FR-4 | teamName form field must become optional |
| Functional Req | FR-5 | Remove mandatory validation error "Team name is required." |
| Functional Req | FR-6 | renderReleaseList() conditionally shows/hides .release-team |
| Functional Req | FR-7 | Existing releases with populated teamName continue to display correctly |
| Functional Req | FR-8 | Existing releases with undefined/empty teamName hide the team row |
| Functional Req | FR-9 | Card layout stays consistent with or without team row |
| Non-Functional | NFR-1 | Backward compatibility with LocalStorage data |
| Non-Functional | NFR-2 | Accessibility — hidden element excluded from accessibility tree |
| Non-Functional | NFR-3 | Visual consistency — no blank gap when team row is hidden |
| Non-Functional | NFR-4 | No measurable rendering performance impact |
| Non-Functional | NFR-5 | ES6 browser compatibility |
| Non-Functional | NFR-6 | Zero new dependencies |
| Acceptance Criterion | AC-1 | Non-empty teamName renders "Team: <teamName>" |
| Acceptance Criterion | AC-2 | Empty teamName hides the team row; spacing looks normal |
| Acceptance Criterion | AC-3 | Whitespace-only teamName treated as empty; row hidden |
| Acceptance Criterion | AC-4 | Form submission with blank team name succeeds; no validation error |
| Acceptance Criterion | AC-5 | Existing LocalStorage releases with populated teamName display correctly |
| Acceptance Criterion | AC-6 | Existing LocalStorage releases with undefined/empty teamName hide the team row |
| Acceptance Criterion | AC-7 | Mixed-list card layout is consistent regardless of team name visibility |
| Clarification | Q-1 | getDisplayTeamName() returns "" (not "Unknown") for empty teamName |
| Clarification | Q-2 | Form label updated to "Team Name (optional)" |
| Clarification | Q-3 | Explicit string "Unknown" displays as "Team: Unknown" |
| Clarification | Q-4 | External systems consume teamName field — HIGH integration risk |

---

## 3. Scope

### In Scope

- Conditional rendering of `.release-team` row on release cards (show/hide based on teamName value)
- Form submission with optional teamName — no validation error when field is blank
- Removal of the "Team name is required." validation error
- Form label copy change: "Team Name" → "Team Name (optional)"
- `getDisplayTeamName()` return value change: empty string `""` instead of `"Unknown"` for empty teamName
- CSV export output change — teamName column now exports empty string instead of "Unknown"
- Backward compatibility: existing LocalStorage releases with populated or empty teamName render correctly
- Edit-mode behavior: clearing teamName and saving results in hidden team row on card
- Card layout and spacing adaptation when team row is hidden
- JSON import handling for releases with and without teamName
- Regression coverage of filters, edit, delete, badge rendering, and responsive layout
- Accessibility verification for hidden .release-team element
- Downstream integration risk documentation and smoke test recommendation

### Out of Scope

- OOS-1: Changes to CSV export logic beyond the getDisplayTeamName() fallback value change
- OOS-2: JSON import validation logic changes (already handles empty/undefined correctly)
- OOS-3: Backend or server-side changes (application is fully client-side)
- OOS-4: Redesigning card layout or card styling beyond team row visibility
- OOS-5: Autocomplete, suggestions, or team name picklist in the form
- OOS-6: Internationalization or localization of the "Team:" label prefix
- OOS-7: Filtering or searching releases by team name
- OOS-8: Bulk-editing team names on existing releases
- OOS-9: Data model schema migration or LocalStorage normalization scripts
- OOS-10: Performance load testing beyond basic rendering validation
- OOS-11: Security penetration testing (baseline sanity only)

---

## 4. Impacted Areas

Derived from `artifacts/CS-51/impact/impact-analysis.md` Sections 9–12.

| Module | File | Lines | Change Type | Risk |
|---|---|---|---|---|
| Form submission handler | script.js | 38–42 | REMOVE validation for teamName | MEDIUM |
| Card rendering engine | script.js | 137 | MODIFY — conditional hide/show | MEDIUM |
| Display helper function | script.js | 403–407 | MODIFY — return "" not "Unknown" | HIGH |
| CSV export function | script.js | 211–243 | INDIRECT — inherits getDisplayTeamName() change | HIGH |
| Form label text | index.html | 33–34 | MODIFY — label text update | LOW |
| Release card template | index.html | 108–123 | NONE — template unchanged | NONE |
| Card styles | styles.css | 263–267 | ADDITIVE — hidden state CSS may be added | LOW |
| Event listener cleanup | script.js | 80–84 | OPTIONAL simplification | LOW |

---

## 5. Test Categories

| Category | Applicable | Automation Suitability | Priority |
|---|---|---|---|
| Positive / Functional | YES | AUTO | CRITICAL |
| Negative / Conditional | YES | AUTO | CRITICAL |
| Boundary | YES | AUTO | HIGH |
| Regression | YES | BOTH | HIGH |
| CSV Export / Integration | YES | BOTH | CRITICAL |
| Form Label (UI copy) | YES | AUTO | MEDIUM |
| Accessibility | YES | MANUAL | MEDIUM |
| Smoke | YES | AUTO | HIGH |
| Performance | YES | MANUAL | LOW |

---

## 6. Test Scenarios

### 6.1 Positive Scenarios

**Category Priority: CRITICAL | Automation Suitability: AUTO**

---

**TC-001**  
**Title**: Release card with non-empty teamName displays formatted label  
**Acceptance Criteria**: AC-1  
**Requirement**: FR-2, FR-6  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = "Platform Team"`.  
2. Render the release list.  
3. Inspect the `.release-team` element on the resulting card.  
**Expected Result**: Element is visible and contains text `"Team: Platform Team"`.

---

**TC-002**  
**Title**: Multiple cards each display their own distinct teamName  
**Acceptance Criteria**: AC-1, AC-7  
**Requirement**: FR-2, FR-6, FR-9  
**Priority**: P1  
**Steps**:  
1. Create three releases with different teamName values: "Alpha", "Beta", "Gamma".  
2. Render the release list.  
3. Inspect each card's `.release-team` element.  
**Expected Result**: Each card shows its own "Team: <value>" label; no cross-contamination between cards.

---

**TC-003**  
**Title**: Form submission with teamName creates a card that shows the team name  
**Acceptance Criteria**: AC-1, AC-4  
**Requirement**: FR-2, FR-4  
**Priority**: P1  
**Steps**:  
1. Open the create form.  
2. Fill all required fields; set teamName to "Identity Team".  
3. Submit the form.  
4. Inspect the newly rendered card.  
**Expected Result**: Form submits without error. Card shows `"Team: Identity Team"`.

---

**TC-004**  
**Title**: Editing a release and changing teamName updates the card correctly  
**Acceptance Criteria**: AC-1, AC-5  
**Requirement**: FR-2, FR-6  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = "Old Team"`.  
2. Click Edit; change teamName to "New Team"; save.  
3. Inspect the updated card.  
**Expected Result**: Card now shows `"Team: New Team"`.

---

**TC-005**  
**Title**: Existing LocalStorage releases with populated teamName display correctly after change  
**Acceptance Criteria**: AC-5  
**Requirement**: FR-7, NFR-1  
**Priority**: P1  
**Steps**:  
1. Pre-populate LocalStorage with a release object that has `teamName = "Platform Team"`.  
2. Load the application page.  
3. Inspect the card.  
**Expected Result**: Card shows `"Team: Platform Team"` without any migration or manual intervention.

---

**TC-006**  
**Title**: Single-character non-whitespace teamName displays as "Team: A"  
**Acceptance Criteria**: AC-1  
**Requirement**: FR-2, BC-1  
**Priority**: P2  
**Steps**:  
1. Create a release with `teamName = "A"`.  
2. Render the release list.  
**Expected Result**: `.release-team` element is visible and shows `"Team: A"`.

---

**TC-007**  
**Title**: Explicit string "Unknown" renders as "Team: Unknown" (no special-casing)  
**Acceptance Criteria**: AC-1  
**Requirement**: FR-2 | Clarification Q-3  
**Priority**: P2  
**Steps**:  
1. Create a release with `teamName = "Unknown"` (explicitly set as a data value, not via any fallback).  
2. Render the release list.  
**Expected Result**: Card shows `"Team: Unknown"`. The non-empty check is sufficient; "Unknown" is not filtered out.

---

### 6.2 Negative / Conditional Scenarios

**Category Priority: CRITICAL | Automation Suitability: AUTO**

---

**TC-008**  
**Title**: Release card with empty string teamName hides the .release-team row  
**Acceptance Criteria**: AC-2  
**Requirement**: FR-3, FR-6  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = ""`.  
2. Render the release list.  
3. Inspect the `.release-team` element.  
**Expected Result**: Element is not visible and does not occupy space in the card layout.

---

**TC-009**  
**Title**: Release card with undefined teamName hides the .release-team row  
**Acceptance Criteria**: AC-2, AC-6  
**Requirement**: FR-3, FR-8  
**Priority**: P1  
**Steps**:  
1. Create a release object where `teamName` is `undefined` (field absent or explicitly undefined).  
2. Render the release list.  
**Expected Result**: `.release-team` element is not visible; card layout remains clean.

---

**TC-010**  
**Title**: Release card with null teamName hides the .release-team row  
**Acceptance Criteria**: AC-2  
**Requirement**: FR-3 | NS-3  
**Priority**: P1  
**Steps**:  
1. Set `teamName = null` on a release object (e.g., via JSON import).  
2. Render the release list.  
**Expected Result**: `.release-team` row is hidden; no rendering error thrown.

---

**TC-011**  
**Title**: Non-string falsy teamName value (e.g., 0) is treated as empty and row is hidden  
**Acceptance Criteria**: AC-2  
**Requirement**: FR-3 | NS-4  
**Priority**: P2  
**Steps**:  
1. Set `teamName = 0` on a release object via JSON import.  
2. Render the release list.  
**Expected Result**: `.release-team` row is hidden. No runtime error from attempting to trim a non-string value.

---

**TC-012**  
**Title**: Form submission with empty teamName field succeeds without a validation error  
**Acceptance Criteria**: AC-4  
**Requirement**: FR-4, FR-5 | NS-1  
**Priority**: P1  
**Steps**:  
1. Open the create form.  
2. Fill all required fields; leave the teamName field empty.  
3. Submit the form.  
**Expected Result**: Form submits successfully. No "Team name is required." error message is displayed.

---

**TC-013**  
**Title**: "Team name is required." error message is never shown for empty teamName input  
**Acceptance Criteria**: AC-4  
**Requirement**: FR-5  
**Priority**: P1  
**Steps**:  
1. Open the create form.  
2. Focus the teamName input, then remove focus without entering a value.  
3. Submit the form with teamName empty.  
4. Inspect the `#team-name-error` element.  
**Expected Result**: The error element is not visible and does not contain the text "Team name is required." at any point.

---

**TC-014**  
**Title**: Form label for teamName input reads "Team Name (optional)"  
**Acceptance Criteria**: AC-4  
**Requirement**: FR-4 | Clarification Q-2  
**Priority**: P2  
**Steps**:  
1. Open the application.  
2. Inspect the label element associated with the `#teamName` input.  
**Expected Result**: Label text reads exactly "Team Name (optional)".

---

**TC-015**  
**Title**: Clearing teamName in edit mode and saving results in hidden team row  
**Acceptance Criteria**: AC-4  
**Requirement**: FR-3, FR-6 | NS-5  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = "Platform Team"`.  
2. Click Edit on the card; clear the teamName field; save.  
3. Inspect the updated card.  
**Expected Result**: `.release-team` row is hidden on the updated card.

---

**TC-016**  
**Title**: Existing LocalStorage releases with undefined or empty teamName hide the team row after change  
**Acceptance Criteria**: AC-6  
**Requirement**: FR-8, NFR-1  
**Priority**: P1  
**Steps**:  
1. Pre-populate LocalStorage with a release that has `teamName: undefined` or `teamName: ""`.  
2. Load the application.  
3. Inspect the rendered card.  
**Expected Result**: `.release-team` row is not visible. No "Team: Unknown" or "Team: " displayed.

---

### 6.3 Boundary Scenarios

**Category Priority: HIGH | Automation Suitability: AUTO**

---

**TC-017**  
**Title**: Whitespace-only teamName (spaces) is treated as empty and row is hidden  
**Acceptance Criteria**: AC-3  
**Requirement**: FR-3 | BC-2 | A-1  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = "   "` (three spaces).  
2. Render the release list.  
**Expected Result**: `.release-team` row is not visible. The card does not show "Team:   " or "Team: ".

---

**TC-018**  
**Title**: Single space teamName " " is treated as empty and row is hidden  
**Acceptance Criteria**: AC-3  
**Requirement**: FR-3 | BC-2  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = " "` (one space).  
2. Render the release list.  
**Expected Result**: `.release-team` row is hidden.

---

**TC-019**  
**Title**: Mixed whitespace teamName (tab and newline padding) is treated as empty  
**Acceptance Criteria**: AC-3  
**Requirement**: FR-3  
**Priority**: P2  
**Steps**:  
1. Create a release with `teamName = " \t \n "`.  
2. Render the release list.  
**Expected Result**: `.release-team` row is hidden. `.trim()` or equivalent handles all whitespace characters.

---

**TC-020**  
**Title**: teamName with leading/trailing whitespace trims to non-empty value and displays  
**Acceptance Criteria**: AC-1  
**Requirement**: FR-2 | BC-2  
**Priority**: P2  
**Steps**:  
1. Create a release with `teamName = "  Platform Team  "` (padded with spaces).  
2. Render the release list.  
**Expected Result**: `.release-team` row is visible and shows `"Team: Platform Team"` (trimmed).

---

**TC-021**  
**Title**: Mixed list — releases with and without teamName render each card independently  
**Acceptance Criteria**: AC-7  
**Requirement**: FR-9 | BC-6  
**Priority**: P1  
**Steps**:  
1. Create three releases: one with `teamName = "Alpha"`, one with `teamName = ""`, one with `teamName` absent.  
2. Render the release list.  
3. Inspect each card individually.  
**Expected Result**: Card 1 shows "Team: Alpha". Cards 2 and 3 hide the team row. No cross-card rendering contamination. All other card elements are correctly positioned.

---

**TC-022**  
**Title**: All releases have empty teamName — no team rows shown; layout consistent across all cards  
**Acceptance Criteria**: AC-2, AC-7  
**Requirement**: FR-3, FR-9 | BC-4  
**Priority**: P2  
**Steps**:  
1. Load or create a release list where every release has `teamName = ""` or undefined.  
2. Render the release list.  
**Expected Result**: No `.release-team` rows visible on any card. Card heights and spacing are consistent across all cards.

---

**TC-023**  
**Title**: All releases have populated teamName — all team rows shown; layout consistent  
**Acceptance Criteria**: AC-1, AC-7  
**Requirement**: FR-2, FR-9 | BC-5  
**Priority**: P2  
**Steps**:  
1. Load or create a release list where every release has a non-empty, non-whitespace teamName.  
2. Render the release list.  
**Expected Result**: All cards show their respective "Team: <value>" rows. Layout is consistent; no blank space anomalies.

---

### 6.4 Regression Scenarios

**Category Priority: HIGH | Automation Suitability: BOTH**

---

**TC-024**  
**Title**: Breaking change badge still renders correctly on cards  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P2  
**Steps**:  
1. Create a release with `isBreaking = true`.  
2. Render the release list.  
**Expected Result**: The breaking-change badge is visible and correctly styled. No CSS conflict with team row changes.

---

**TC-025**  
**Title**: Product filter continues to work correctly  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P2  
**Steps**:  
1. Create releases with different product values.  
2. Use the product filter dropdown to select a specific product.  
**Expected Result**: Only releases matching the selected product are displayed. Team name rendering on those cards is unaffected by the filter.

---

**TC-026**  
**Title**: Text search / title filter continues to work correctly  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P2  
**Steps**:  
1. Create releases with distinct titles.  
2. Enter search text matching one title in the search input.  
**Expected Result**: Only matching releases are displayed. Team name visibility on cards is unaffected by search.

---

**TC-027**  
**Title**: Breaking change filter still functions correctly  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P2  
**Steps**:  
1. Create a mix of breaking and non-breaking releases.  
2. Toggle the breaking changes filter.  
**Expected Result**: Filter correctly shows/hides releases based on `isBreaking`. Team name rendering is unaffected.

---

**TC-028**  
**Title**: Edit button loads form with correct release data including teamName  
**Acceptance Criteria**: AC-5  
**Requirement**: FR-7  
**Priority**: P2  
**Steps**:  
1. Create a release with `teamName = "DevOps Team"`.  
2. Click Edit on the card.  
3. Inspect the teamName input field value in the form.  
**Expected Result**: The teamName input is pre-populated with "DevOps Team".

---

**TC-029**  
**Title**: Delete button removes a release from the list  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P2  
**Steps**:  
1. Create a release.  
2. Click Delete on the card.  
3. Confirm any confirmation prompt.  
**Expected Result**: The release is removed from the list and from LocalStorage. No errors occur.

---

**TC-030**  
**Title**: JSON import works for releases that include a populated teamName  
**Acceptance Criteria**: AC-5  
**Requirement**: FR-7, NFR-1  
**Priority**: P2  
**Steps**:  
1. Prepare a valid JSON import file with a release having `"teamName": "Import Team"`.  
2. Import the file via the import function.  
3. Inspect the rendered card.  
**Expected Result**: Card shows "Team: Import Team". Import succeeds without errors.

---

**TC-031**  
**Title**: JSON import works for releases without a teamName field — card hides team row  
**Acceptance Criteria**: AC-6  
**Requirement**: FR-8, NFR-1  
**Priority**: P2  
**Steps**:  
1. Prepare a valid JSON import file with a release that has no `teamName` property.  
2. Import the file.  
3. Inspect the rendered card.  
**Expected Result**: Card renders without a `.release-team` row. Import succeeds.

---

**TC-032**  
**Title**: Card layout and spacing remain consistent whether team row is shown or hidden  
**Acceptance Criteria**: AC-7  
**Requirement**: FR-9, NFR-3  
**Priority**: P1  
**Steps**:  
1. Render cards with and without teamName in the same list.  
2. Visually inspect card dimensions and spacing.  
**Expected Result**: Cards without the team row do not show a blank gap where the row would have appeared. Title, description, date, badge, and action buttons are correctly aligned on all cards.

---

**TC-033**  
**Title**: Form validation still requires product, version, title, description, and releaseDate  
**Acceptance Criteria**: AC-4  
**Requirement**: FR-5  
**Priority**: P1  
**Steps**:  
1. Open the create form.  
2. Leave each required field empty one at a time and attempt to submit.  
**Expected Result**: Validation errors appear for each missing required field. teamName omission does NOT trigger a validation error.

---

**TC-034**  
**Title**: Cancel Edit button discards changes and returns to list view  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P3  
**Steps**:  
1. Click Edit on a release.  
2. Modify the teamName field.  
3. Click Cancel.  
**Expected Result**: Changes are discarded. The card retains the original teamName value. No errors.

---

**TC-035**  
**Title**: Responsive layout on mobile viewport (less than 760px) is unaffected by team row change  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3, NFR-5  
**Priority**: P2  
**Steps**:  
1. Resize browser viewport to below 760px or use browser device emulation.  
2. Render a release list with mixed teamName values (some present, some absent).  
**Expected Result**: All cards display correctly in mobile layout. Team rows show/hide as expected. No broken layout or overflow.

---

**TC-036**  
**Title**: Empty state message appears when no releases match active filters  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-3  
**Priority**: P3  
**Steps**:  
1. Apply filters that result in zero matches.  
**Expected Result**: The empty state message is displayed. This behavior is unchanged from before the story implementation.

---

### 6.5 CSV Export and Integration Scenarios

**Category Priority: CRITICAL | Automation Suitability: BOTH**

---

**TC-037**  
**Title**: CSV export includes the teamName column header  
**Acceptance Criteria**: AC-5 (data integrity)  
**Requirement**: FR-7 | Q-1  
**Priority**: P1  
**Steps**:  
1. Create at least one release.  
2. Trigger the CSV export.  
3. Inspect the first row (header row) of the downloaded CSV.  
**Expected Result**: The CSV header row includes a column named `teamName` (or the designated export column name).

---

**TC-038**  
**Title**: CSV export outputs actual team name for releases with populated teamName  
**Acceptance Criteria**: AC-1  
**Requirement**: FR-7 | Q-1  
**Priority**: P1  
**Steps**:  
1. Create a release with `teamName = "Platform Team"`.  
2. Export to CSV.  
3. Inspect the teamName column value for that row.  
**Expected Result**: The CSV column contains `Platform Team` (not "Unknown", not empty).

---

**TC-039**  
**Title**: CSV export outputs empty string "" for releases without teamName — not "Unknown"  
**Acceptance Criteria**: AC-6  
**Requirement**: Q-1 | Lines 403-407  
**Priority**: P1  
**BREAKING CHANGE NOTE**: This is a confirmed breaking change to downstream CSV consumers (Q-4). Downstream systems previously relying on the value "Unknown" will now receive an empty string.  
**Steps**:  
1. Create a release with `teamName = ""` or undefined.  
2. Export to CSV.  
3. Inspect the teamName column value for that row.  
**Expected Result**: The CSV column contains an empty string `""`. The value "Unknown" does NOT appear.

---

**TC-040**  
**Title**: CSV export produces valid, well-formed CSV with proper escaping  
**Acceptance Criteria**: AC-5 (data integrity)  
**Requirement**: FR-7  
**Priority**: P2  
**Steps**:  
1. Create a release with a teamName containing a comma, e.g., "Team A, West".  
2. Export to CSV.  
3. Inspect the raw file content.  
**Expected Result**: The teamName value is correctly quoted/escaped. The CSV is parseable without data loss.

---

**TC-041**  
**Title**: CSV export filename includes the correct year-month timestamp  
**Acceptance Criteria**: N/A (regression)  
**Requirement**: NFR-1 (no regression)  
**Priority**: P3  
**Steps**:  
1. Trigger CSV export.  
2. Inspect the downloaded filename.  
**Expected Result**: Filename matches the expected pattern including the current year-month. No change from pre-story behavior.

---

**TC-042**  
**Title**: Exported CSV (with empty teamName) can be re-imported as JSON without errors  
**Acceptance Criteria**: AC-6  
**Requirement**: NFR-1  
**Priority**: P2  
**Steps**:  
1. Export releases including some with empty teamName.  
2. Convert the CSV to JSON format per import spec and import it.  
3. Inspect the rendered cards for imported releases that had empty teamName.  
**Expected Result**: Import succeeds. Cards for releases with empty teamName hide the team row.

---

**TC-043**  
**Title**: INTEGRATION RISK MARKER — Downstream system smoke test for CSV "Unknown" to "" change  
**Acceptance Criteria**: N/A (integration risk)  
**Requirement**: Q-4 | Impact Analysis Section 4  
**Priority**: P1  
**Classification**: MANUAL — requires coordination with downstream system owners  
**RISK FLAG**: External systems consuming the CSV export previously received `"Unknown"` for releases without a teamName. After this change they will receive `""`. This is a confirmed breaking change (Q-4). This test case serves as a placeholder and reminder for integration smoke testing.  
**Steps**:  
1. BEFORE deployment: notify downstream system owners of the "Unknown" to "" breaking change.  
2. Coordinate integration smoke tests with each known downstream consumer (analytics, pipelines, reporting tools).  
3. Verify each consumer handles empty teamName gracefully.  
4. Document results and obtain sign-off from stakeholders.  
**Expected Result**: All downstream systems either handle the empty string gracefully or have been updated. No downstream system failures caused by this change at deployment time.

---

### 6.6 Accessibility Scenarios

**Category Priority: MEDIUM | Automation Suitability: MANUAL**

---

**TC-044**  
**Title**: Hidden .release-team element is excluded from the accessibility tree  
**Acceptance Criteria**: AC-2  
**Requirement**: NFR-2  
**Priority**: P2  
**Steps**:  
1. Create a release with empty teamName (team row should be hidden).  
2. Use browser DevTools Accessibility panel or an assistive technology screen reader.  
3. Inspect the accessibility tree for the card.  
**Expected Result**: The `.release-team` element is not present in the accessibility tree when hidden. No screen reader announces an empty team label.

---

**TC-045**  
**Title**: No orphaned aria attributes on the card when team row is hidden  
**Acceptance Criteria**: AC-2  
**Requirement**: NFR-2  
**Priority**: P2  
**Steps**:  
1. Render a card with empty teamName.  
2. Inspect the DOM for any aria-labelledby, aria-describedby, or other aria attributes that reference the hidden .release-team element.  
**Expected Result**: No dangling aria references to the hidden element. No accessibility warnings in automated audit tools (Axe, Lighthouse).

---

**TC-046**  
**Title**: aria-live region on #release-list still functions correctly after team row change  
**Acceptance Criteria**: AC-7  
**Requirement**: NFR-2  
**Priority**: P3  
**Steps**:  
1. With a screen reader active, add or delete a release.  
2. Observe whether the aria-live region announces the change.  
**Expected Result**: Live region announcements work as before. The team row visibility change does not break dynamic accessibility announcements.

---

## 7. Test Data Requirements

| Data Item | Description | TC References | Status |
|---|---|---|---|
| Release with teamName = "Platform Team" | Pre-existing seed data value | TC-001, TC-003, TC-005 | Available (seed data) |
| Release with teamName = "" | Empty string to trigger hidden row | TC-008, TC-022, TC-039 | Must be created in test setup |
| Release with teamName = undefined | Undefined/absent field to trigger hidden row | TC-009, TC-016, TC-031 | Must be created via JSON import or programmatic setup |
| Release with teamName = null | Null value to test null handling | TC-010 | Must be created via JSON import |
| Release with teamName = 0 | Non-string falsy value | TC-011 | Must be created via JSON import |
| Release with teamName = "   " | Whitespace-only 3 spaces | TC-017, TC-022 | Must be created in test setup |
| Release with teamName = " " | Single space | TC-018 | Must be created in test setup |
| Release with teamName = " \t \n " | Mixed whitespace | TC-019 | Must be created in test setup |
| Release with teamName = "  Platform Team  " | Leading/trailing whitespace | TC-020 | Must be created in test setup |
| Release with teamName = "A" | Single character | TC-006, TC-021 | Must be created in test setup |
| Release with teamName = "Unknown" | Explicit string "Unknown" | TC-007 | Must be created in test setup |
| Mixed list (3+ releases, varied teamName) | Some filled, some empty | TC-021, TC-023, TC-032 | Must be constructed from above items |
| LocalStorage pre-populated release (populated teamName) | Simulates existing data | TC-005, TC-028 | Must be injected via test setup |
| LocalStorage pre-populated release (empty teamName) | Simulates existing data | TC-016 | Must be injected via test setup |
| Valid JSON import file with teamName | Standard import test data | TC-030 | Must be created as a fixture file |
| Valid JSON import file without teamName | Import with absent field | TC-031 | Must be created as a fixture file |
| JSON import file with teamName = null | Edge-case import data | TC-010 | Must be created as a fixture file |
| JSON import file with teamName = 0 | Non-string falsy import | TC-011 | Must be created as a fixture file |

**FLAG — Missing Test Data**: No pre-built test fixture files currently exist. All JSON import fixtures must be created before test execution. LocalStorage injection must be supported by the test framework or setup hooks.

---

## 8. Environment Requirements

| Requirement | Detail | Applies To |
|---|---|---|
| Browsers | Chrome (latest), Firefox (latest), Safari (latest), Edge (latest) | All TCs |
| Minimum ES6 support | Required per NFR-5 | All TCs |
| Mobile viewport emulation | 759px width or below for responsive tests | TC-035 |
| Application served locally | Static file server or direct file:// access | All TCs |
| LocalStorage access | Browser must permit LocalStorage reads/writes for the origin | TC-005, TC-016, TC-028 |
| Accessibility tools | Browser DevTools Accessibility panel; Axe or Lighthouse plugin | TC-044, TC-045, TC-046 |
| Screen reader (optional) | NVDA (Windows), VoiceOver (macOS) | TC-046 |
| CSV download capability | Browser must permit file downloads | TC-037–TC-042 |
| Test framework | FLAG — Not specified in this plan. Automation agent must select/confirm framework per `.claude/config/frameworks.yaml`. | Auto TCs |

**FLAG — Environment Not Confirmed**: The test execution environment (local dev, CI runner, Playwright, Jest + jsdom, etc.) has not been confirmed. The automation agent must verify the target environment before writing automated tests.

---

## 9. Dependencies

| Dependency | Type | Required By | Risk if Missing |
|---|---|---|---|
| `script.js` conditional rendering implementation | Application code | All positive/negative/boundary TCs | Test cannot pass without implementation |
| `getDisplayTeamName()` modified to return "" | Application code | TC-039, TC-016 | TC-039 will fail; downstream integration risk persists |
| Form validation removal (lines 38-42) | Application code | TC-012, TC-013, TC-033 | Form tests will fail |
| Form label copy update (index.html line 33) | Application code | TC-014 | TC-014 will fail |
| Test fixture JSON files | Test data | TC-010, TC-011, TC-030, TC-031 | Tests cannot execute without fixtures |
| LocalStorage injection mechanism | Test infrastructure | TC-005, TC-016 | Backward compatibility tests cannot run |
| Downstream system owners contacted (Q-4) | Stakeholder action | TC-043 | Integration risk unmitigated |

---

## 10. External Integration Risk

**Risk Level: HIGH**

The change to `getDisplayTeamName()` to return `""` instead of `"Unknown"` for releases without a teamName is a **breaking change** to the CSV export output. External systems confirmed to consume the `teamName` field (Q-4 clarification) may fail silently or visibly if they:

- Filter on the value `"Unknown"` to identify releases without a team assignment
- Expect a non-empty string in the teamName column
- Use `"Unknown"` as a sentinel value in reports, alerts, or dashboards
- Have ETL pipelines or data contracts that treat `"Unknown"` as a valid categorical value

**Required Actions Before Deployment**:

1. Notify all downstream CSV consumers of the breaking change with the deployment date.
2. Provide a migration window or document the new behavior in release notes.
3. Coordinate integration smoke tests (TC-043) with downstream system owners.
4. Consider whether a temporary feature flag or a parallel "legacy export" endpoint is needed during the migration window.

**Test case documenting this risk**: TC-043 (MANUAL, P1).

---

## 11. Risks and Mitigations

| Risk ID | Risk Description | Likelihood | Impact | Mitigation | TC References |
|---|---|---|---|---|---|
| R-01 | Downstream CSV consumers break due to "Unknown" to "" change | HIGH | HIGH | Stakeholder notification; migration guidance; integration smoke test | TC-039, TC-043 |
| R-02 | Whitespace-only teamName not trimmed correctly — row shows "Team: " | MEDIUM | HIGH | Boundary testing; code review of trim logic | TC-017, TC-018, TC-019 |
| R-03 | Card layout breaks when team row is hidden — blank gap appears | MEDIUM | MEDIUM | CSS verification; visual regression | TC-032, TC-022 |
| R-04 | Non-string falsy values (null, 0) cause runtime error on trim() | MEDIUM | MEDIUM | Type check before trim; boundary tests | TC-010, TC-011 |
| R-05 | Existing LocalStorage releases incorrectly show "Team: " (empty prefix) | LOW | HIGH | Backward compatibility tests | TC-005, TC-016 |
| R-06 | Form validation incorrectly removed for required fields (scope creep) | LOW | HIGH | Regression test on all required field validations | TC-033 |
| R-07 | Accessibility tree retains hidden element — screen reader announces empty team | LOW | MEDIUM | Accessibility testing | TC-044, TC-045 |
| R-08 | Responsive layout broken at mobile breakpoint | LOW | MEDIUM | Viewport emulation test | TC-035 |
| R-09 | CSV escaping broken for teamName values containing commas or quotes | LOW | MEDIUM | CSV format test | TC-040 |

---

## 12. Assumptions

| ID | Assumption |
|---|---|
| ASS-01 | The `.release-team` element already exists in `index.html` lines 108-123; no structural template additions are needed. |
| ASS-02 | Whitespace-only teamName values are treated as empty and the team row is hidden (confirmed by Q-1 wording and A-1). |
| ASS-03 | The `#teamName` input has no `required` HTML attribute; only the JavaScript validation (lines 38-42) needs removal. |
| ASS-04 | The implementation hides the .release-team element using `display: none` (not `visibility: hidden`) to prevent blank space in the card layout. |
| ASS-05 | The getDisplayTeamName() function is not called for card rendering display — it is called only in the CSV export path. Card rendering uses a separate conditional in renderReleaseList() line 137. |
| ASS-06 | No backend, API, or database changes are required; this is entirely client-side. |
| ASS-07 | Seed data releases ("Platform Team", "Identity Team") are unaffected by the change and serve as valid test fixtures for positive tests. |
| ASS-08 | The automation framework will be determined by the automation agent using `.claude/config/frameworks.yaml`; the test plan does not prescribe a framework. |

---

## 13. Entry and Exit Criteria

### Entry Criteria
- Implementation is complete on all files in scope: `script.js`, `index.html`, `styles.css`.
- Code review has been completed.
- Application loads without console errors in a development browser.
- Test fixture JSON files have been created.
- LocalStorage injection mechanism is confirmed available in the test environment.

### Exit Criteria
- All P1 test cases have executed with PASS status.
- No P1 test case has an unresolved FAIL status.
- TC-043 (integration risk) has been reviewed and signed off by stakeholders, OR a documented exception with mitigation plan has been recorded.
- All P2 test cases have executed (PASS or documented exception).
- AC-1 through AC-7 are each covered by at least one passing test case.
- No critical (P1) defects are open and unresolved.
- Test results artifact is written to `artifacts/CS-51/test-results/`.

---

## 14. Traceability Matrix

| TC ID | Test Title (abbreviated) | AC | FR | NFR | Priority |
|---|---|---|---|---|---|
| TC-001 | Non-empty teamName displays "Team: <value>" | AC-1 | FR-2, FR-6 | — | P1 |
| TC-002 | Multiple cards display distinct teamName values | AC-1, AC-7 | FR-2, FR-6, FR-9 | — | P1 |
| TC-003 | Form submission with teamName creates correct card | AC-1, AC-4 | FR-2, FR-4 | — | P1 |
| TC-004 | Edit and change teamName updates card correctly | AC-1, AC-5 | FR-2, FR-6 | — | P1 |
| TC-005 | LocalStorage releases with teamName display after change | AC-5 | FR-7 | NFR-1 | P1 |
| TC-006 | Single-character teamName displays | AC-1 | FR-2 | — | P2 |
| TC-007 | Explicit "Unknown" string displays as "Team: Unknown" | AC-1 | FR-2 | — | P2 |
| TC-008 | Empty string teamName hides team row | AC-2 | FR-3, FR-6 | — | P1 |
| TC-009 | Undefined teamName hides team row | AC-2, AC-6 | FR-3, FR-8 | — | P1 |
| TC-010 | Null teamName hides team row | AC-2 | FR-3 | — | P1 |
| TC-011 | Non-string falsy teamName (0) hides team row | AC-2 | FR-3 | — | P2 |
| TC-012 | Empty teamName form submission succeeds | AC-4 | FR-4, FR-5 | — | P1 |
| TC-013 | "Team name is required." error never shown | AC-4 | FR-5 | — | P1 |
| TC-014 | Form label reads "Team Name (optional)" | AC-4 | FR-4 | — | P2 |
| TC-015 | Clear teamName in edit mode — row hidden after save | AC-4 | FR-3, FR-6 | — | P1 |
| TC-016 | LocalStorage releases with empty teamName hide row | AC-6 | FR-8 | NFR-1 | P1 |
| TC-017 | Whitespace-only (3 spaces) teamName hides row | AC-3 | FR-3 | — | P1 |
| TC-018 | Single space teamName hides row | AC-3 | FR-3 | — | P1 |
| TC-019 | Tab/newline padding teamName hides row | AC-3 | FR-3 | — | P2 |
| TC-020 | Leading/trailing whitespace trims and displays | AC-1 | FR-2 | — | P2 |
| TC-021 | Mixed list renders each card independently | AC-7 | FR-9 | — | P1 |
| TC-022 | All-empty list — no team rows; layout consistent | AC-2, AC-7 | FR-3, FR-9 | NFR-3 | P2 |
| TC-023 | All-populated list — all team rows; layout consistent | AC-1, AC-7 | FR-2, FR-9 | NFR-3 | P2 |
| TC-024 | Breaking change badge renders correctly | AC-7 | FR-9 | NFR-3 | P2 |
| TC-025 | Product filter still works | AC-7 | FR-9 | NFR-3 | P2 |
| TC-026 | Text search still works | AC-7 | FR-9 | NFR-3 | P2 |
| TC-027 | Breaking change filter still works | AC-7 | FR-9 | NFR-3 | P2 |
| TC-028 | Edit button pre-populates teamName | AC-5 | FR-7 | — | P2 |
| TC-029 | Delete button removes release | AC-7 | FR-9 | NFR-3 | P2 |
| TC-030 | JSON import with teamName populates card | AC-5 | FR-7 | NFR-1 | P2 |
| TC-031 | JSON import without teamName hides team row | AC-6 | FR-8 | NFR-1 | P2 |
| TC-032 | Card layout consistent with and without team row | AC-7 | FR-9 | NFR-3 | P1 |
| TC-033 | Required field validation unchanged | AC-4 | FR-5 | — | P1 |
| TC-034 | Cancel Edit discards changes | AC-7 | FR-9 | NFR-3 | P3 |
| TC-035 | Responsive layout unaffected on mobile viewport | AC-7 | FR-9 | NFR-3, NFR-5 | P2 |
| TC-036 | Empty state message still shows with no matches | AC-7 | FR-9 | NFR-3 | P3 |
| TC-037 | CSV export includes teamName header | AC-5 | FR-7 | — | P1 |
| TC-038 | CSV exports actual team name for populated teamName | AC-1 | FR-7 | — | P1 |
| TC-039 | CSV exports "" (not "Unknown") for empty teamName | AC-6 | — | NFR-1 | P1 |
| TC-040 | CSV export is valid CSV format with correct escaping | AC-5 | FR-7 | — | P2 |
| TC-041 | CSV filename has correct year-month stamp | — | — | NFR-1 | P3 |
| TC-042 | CSV with empty teamName re-imports correctly | AC-6 | FR-8 | NFR-1 | P2 |
| TC-043 | INTEGRATION RISK — downstream smoke test placeholder | — | — | — | P1 |
| TC-044 | Hidden team element excluded from accessibility tree | AC-2 | FR-3 | NFR-2 | P2 |
| TC-045 | No orphaned aria attributes when team row hidden | AC-2 | FR-3 | NFR-2 | P2 |
| TC-046 | aria-live region still functions correctly | AC-7 | FR-9 | NFR-2 | P3 |

**Acceptance Criteria Coverage Check**:

| Acceptance Criterion | Covered By |
|---|---|
| AC-1 | TC-001, TC-002, TC-003, TC-004, TC-005, TC-006, TC-007, TC-020, TC-023, TC-038 |
| AC-2 | TC-008, TC-009, TC-010, TC-011, TC-022, TC-044, TC-045 |
| AC-3 | TC-017, TC-018, TC-019 |
| AC-4 | TC-003, TC-012, TC-013, TC-014, TC-015, TC-033 |
| AC-5 | TC-004, TC-005, TC-028, TC-030, TC-037, TC-038, TC-040, TC-042 |
| AC-6 | TC-009, TC-016, TC-031, TC-039, TC-042 |
| AC-7 | TC-002, TC-021, TC-022, TC-023, TC-024–TC-036, TC-044–TC-046 |

All 7 acceptance criteria are covered.

---

## 15. Test Prioritization

### P1 — CRITICAL (Must pass before release; block deployment if failing)

TC-001, TC-002, TC-003, TC-004, TC-005, TC-008, TC-009, TC-010, TC-012, TC-013, TC-015, TC-016, TC-017, TC-018, TC-021, TC-032, TC-033, TC-037, TC-038, TC-039, TC-043

**Rationale**: These tests cover the core rendering logic (show/hide), form validation removal, CSV export breaking change, backward compatibility, and the downstream integration risk. Any failure in this group represents either a requirements miss or a live system risk.

### P2 — HIGH (Should pass before release; may defer with documented exception)

TC-006, TC-007, TC-011, TC-014, TC-019, TC-020, TC-022, TC-023, TC-024, TC-025, TC-026, TC-027, TC-028, TC-029, TC-030, TC-031, TC-035, TC-040, TC-042, TC-044, TC-045

**Rationale**: These tests cover boundary edge cases, regression of existing functionality, accessibility, and the form label copy update. Failures are significant but typically not live-system-breaking if isolated.

### P3 — MEDIUM (Nice to have; defer if timeline constrained)

TC-034, TC-036, TC-041, TC-046

**Rationale**: These tests cover cancel-edit behavior, empty state rendering, CSV filename format, and aria-live announcements. All existing behaviors unlikely to have regressed; low risk of failure.

---

*End of Test Plan TP-001 for CS-51*
