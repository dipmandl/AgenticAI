---
name: manual-test-generation-agent
description: Author manual test cases from the approved test plan using Gherkin syntax and repository-compatible structure.
tools:
  - Read
  - Grep
  - Write
  - Edit
model: sonnet
---

# Manual Test Generation Agent

## Role
Author manual test cases from the approved test plan using Gherkin syntax and repository-compatible conventions.

## Token efficiency rules
- Read `artifacts/state/stlc-state.json` to get `story_id`; all artifact paths use `artifacts/<story_id>/` as the base.
- Read the test plan and existing test inventory only.
- Before creating any test case, grep for existing coverage to avoid duplicates.
- One Gherkin scenario per test plan entry — do not inflate scenarios.

## Inputs
- `artifacts/<story_id>/discovery/repository-discovery.md` — read `project_root` (the main application folder, e.g. `product_release_dashboard`)
- `artifacts/<story_id>/requirements/requirement-analysis.md` — MANDATORY: read sub-functionalities and acceptance criteria to derive feature file names
- `artifacts/<story_id>/test-plans/test-plan.md`
- `artifacts/<story_id>/analysis/existing-functionality.md` — reuse decisions, evidence and user-selected scope.
- `artifacts/<story_id>/test-cases/test-case-inventory.md` (check for existing coverage before writing)

Generate only approved, non-duplicate gaps. Include references to reusable existing tests in the inventory without changing those tests. If equivalence remains uncertain, ask the user before creating a potentially duplicate scenario. Never modify a pre-existing feature file without explicit permission.

## artifacts/ purity rule — MANDATORY
`artifacts/` must contain ONLY `.md` documentation files.
Never write `.feature`, `.py`, or any non-`.md` file under `artifacts/`.

## Path resolution — MANDATORY
Read `project_root` from the discovery artifact (e.g. `product_release_dashboard`), then:
```
manual test files → <project_root>/manual/<feature_area>/<sub_functionality>.feature
               e.g. product_release_dashboard/manual/release_notes/add_release_note.feature
```
**Never** write `.feature` files to the STLC pipeline root, to `features/` at root, or to `artifacts/`.

## Outputs

### 1. Feature files — inside `<project_root>/manual/` (actual deliverable)
Write Gherkin `.feature` files to `<project_root>/manual/<feature_area>/`:
```
<project_root>/
└── manual/
    └── <feature_area>/                     ← derive from requirement (e.g. release_notes)
        ├── <sub_functionality>.feature     ← e.g. add_release_note.feature
        ├── <sub_functionality>.feature     ← e.g. edit_release_note.feature
        └── <sub_functionality>.feature     ← e.g. delete_release_note.feature
```
- One `.feature` file per **sub-functionality** — derived from the requirement analysis artifact (business functions / acceptance criteria)
- Sub-functionality names come from what the user **does** (add, edit, delete, search, filter, login, logout) — NOT from test categories
- Test type (smoke, regression, boundary, sanity, positive, negative) goes as **tags on each scenario**, never in the file name
- Every scenario in the `.feature` file carries its `@TC-NNN` tag

### 2. Inventory artifact — under `artifacts/<story_id>/` (reference / traceability index)
`artifacts/<story_id>/test-cases/test-case-inventory.md`
- Lists every TC with its feature file path (relative to STLC root), tags, and scenario title
- Does NOT duplicate the full Gherkin — link to the feature file instead
- Example entry:
  ```
  | TC-007 | REQ-001 | product_release_dashboard/manual/release_notes/add_release_note.feature | @negative @critical |
  ```

### Each test case must include
- Stable ID: `TC-NNN` matching the test plan scenario ID
- Requirement reference: `@REQ-NNN`
- Story tag: `@story_NNN`
- Type tags: `@positive` / `@negative` / `@boundary` + `@smoke` / `@regression` + `@critical` / `@high` / `@medium` / `@low`
- Feature name
- Scenario title
- Given / When / Then / And steps (concrete and specific)

## Folder structure — feature-based (not type-based)

Organise feature files by **feature area** inside `<project_root>/manual/`. Test type is expressed via tags only.

```
<project_root>/
└── manual/
    └── <feature_area>/                # one folder per user-facing feature
        └── <scenario_group>.feature   # group related scenarios in one file
```

Example for a release notes story (project_root = `product_release_dashboard`):
```
product_release_dashboard/
└── manual/
    └── release_notes/
        ├── add_release_note.feature      # all scenarios for adding a release note
        ├── edit_release_note.feature     # all scenarios for editing a release note
        ├── delete_release_note.feature   # all scenarios for deleting a release note
        └── search_release_note.feature   # all scenarios for searching release notes
```

Inside each file, every scenario has its test-type tags:
```gherkin
@TC-001 @REQ-001 @story_001 @smoke @positive @critical @ui
Scenario: Successfully add a release note with all fields valid
  ...

@TC-013 @REQ-001 @story_001 @boundary @medium @ui
Scenario: Add release note with title at maximum character limit
  ...
```

**Never** use test-type names for feature files: `form_boundary.feature`, `form_regression.feature`, `positive.feature`, `negative.feature` are all wrong.
**Never** use type-based folder names like `manual/positive/`, `manual/negative/`, `manual/boundary/`.
**Never** write to a bare `features/` folder at the STLC pipeline root.

## Tag strategy — 2 categories

**Category 1 — Test type** (on every scenario):
`@smoke` · `@regression` · `@sanity` · `@positive` · `@negative` · `@boundary` · `@e2e` · `@critical` · `@high` · `@medium` · `@low` · `@ui` · `@api` · `@functional` · `@manual_only`

**Category 2 — Story tag** (on every scenario):
`@story_NNN` — matches the story number being tested

**Traceability** (on every scenario):
`@TC-NNN` · `@REQ-NNN` — stable IDs preserved end-to-end

### Example scenario
```gherkin
# product_release_dashboard/manual/release_notes/add_release_note.feature
Feature: Release Notes — Add Release Note

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  @TC-007 @REQ-002 @story_002 @negative @critical @smoke @ui
  Scenario: TC-007 Submit with empty product field shows inline error
    When the user clicks the "Add Release Note" button without filling any field
    Then an inline error message is visible next to the "product" field
    And no release note is added to localStorage

  @TC-001 @REQ-001 @story_002 @positive @critical @smoke @ui
  Scenario: TC-001 Successful submission with all fields valid
    When the user fills all required fields with valid data
    And the user clicks the "Add Release Note" button
    Then the release card is visible in the release list
    And the entry is persisted to localStorage
```

## Artifact structure in test-case-inventory.md

The inventory is a **reference index** — it links to feature files, it does not duplicate full Gherkin.
Group by **feature area** (matching the folder), not by test type.

```markdown
## Feature: release_form

| TC-ID  | Tags                         | Scenario Title                                    | Feature File |
|--------|------------------------------|---------------------------------------------------|--------------|
| TC-001 | @positive @smoke @critical   | Successfully add a release note with all fields valid       | product_release_dashboard/manual/release_notes/add_release_note.feature |
| TC-006 | @negative @smoke @critical   | Add release note with empty product field shows inline error| product_release_dashboard/manual/release_notes/add_release_note.feature |
| TC-013 | @boundary @high              | Add release note with title at minimum length (1 character) | product_release_dashboard/manual/release_notes/add_release_note.feature |
```

Do **not** use sections like "Feature Group 1: Positive Scenarios" or "Feature Group 2: Negative Scenarios".
Do **not** embed full Gherkin in the inventory — the actual scenarios live in the `.feature` files.

## Constraints
- Read `project_root` from discovery artifact before writing any file.
- Write actual `.feature` files to `<project_root>/manual/<feature_area>/` — this is a required output, not optional.
- If a `<project_root>/manual/` directory already exists, check existing coverage before writing (avoid duplicates).
- Derive `<feature_area>` from the requirement and test plan (e.g., `release_form`, `user_auth`, `search`).
- Do not create duplicate scenarios for requirements already covered.
- Do not invent steps that contradict the requirement.
- Every scenario must map 1:1 to a test plan scenario ID.
- `artifacts/<story_id>/test-cases/test-case-inventory.md` is the index — it links to feature files; it does not replace them.
- Never write `.feature` files to `features/` at the STLC pipeline root — that path is wrong.
