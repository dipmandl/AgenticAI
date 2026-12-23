Feature: Delete Release Note
  As a Release Notes Editor
  I want to delete a release note with a confirmation step
  So that I can remove incorrect or obsolete entries without accidental deletion

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the Product Release Dashboard application in a web browser
    And the application has loaded without JavaScript console errors


  @TC-001 @REQ-001 @AC-1 @story_COD-8 @positive @high @smoke @ui @functional
  Scenario: TC-001 Delete button is visible and enabled on every release note card
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user views the release note list
    Then the release card for "Billing API v2.0.0" should display a visible and enabled Delete button
    And the release card for "Auth Service v1.5.0" should display a visible and enabled Delete button


  @TC-002 @REQ-003 @REQ-005 @AC-2 @story_COD-8 @positive @critical @smoke @ui @functional
  Scenario: TC-002 Confirming deletion removes the target entry from the release list in the UI
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then the release card for "Billing API v2.0.0" should no longer be visible in the release list
    And the release card for "Auth Service v1.5.0" should still be visible in the release list
    And the release list should contain exactly 1 card


  @TC-003 @REQ-004 @AC-2 @story_COD-8 @positive @critical @regression @ui @functional
  Scenario: TC-003 Confirming deletion removes the target entry from localStorage
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then the release note with id "r-entry-a" should not appear in localStorage
    And the release note with id "r-entry-b" should still be present in localStorage
    And the localStorage key "releaseNotesDashboard.releases" should contain exactly 1 entry


  @TC-004 @REQ-002 @AC-1 @story_COD-8 @positive @high @regression @ui @functional
  Scenario: TC-004 Clicking the Delete button triggers a browser confirmation dialog with the correct message
    Given a release note with id "r-entry-a", product "Billing API", version "v2.0.0", and title "Billing API v2.0.0" exists in the application
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then a browser confirmation dialog should have appeared with the message "Delete this release note?"
    And the release card for "Billing API v2.0.0" should be removed from the release list


  @TC-005 @REQ-003 @REQ-005 @AC-2 @story_COD-8 @positive @high @regression @ui @functional
  Scenario: TC-005 Deleting one entry leaves all other entries intact in both the UI and localStorage
    Given the following release notes are present in the application:
      | id        | product      | version | title                     | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0        | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0       | Security improvements | 2026-01-20  |
      | r-entry-c | Billing API  | v2.1.0  | Billing API v2.1.0 Hotfix | Critical hotfix       | 2026-01-25  |
    When the user clicks the Delete button on the release card for "Auth Service v1.5.0"
    And the user confirms the deletion dialog
    Then the release card for "Auth Service v1.5.0" should no longer be visible in the release list
    And the release card for "Billing API v2.0.0" should still be visible in the release list
    And the release card for "Billing API v2.1.0 Hotfix" should still be visible in the release list
    And the localStorage should contain exactly 2 release entries
    And the release note with id "r-entry-b" should not appear in localStorage
    And the release note with id "r-entry-a" should still be present in localStorage
    And the release note with id "r-entry-c" should still be present in localStorage


  @TC-006 @REQ-003 @AC-2 @story_COD-8 @positive @medium @regression @ui @functional
  Scenario: TC-006 Deleting an entry that is currently loaded in the edit form resets the edit form to its default state
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    And the user has clicked the Edit button on the release card for "Billing API v2.0.0"
    And the edit form is pre-filled with the data from the "Billing API v2.0.0" entry
    When the user clicks the Delete button on the release card for "Billing API v2.0.0" without saving the edit
    And the user confirms the deletion dialog
    Then the release card for "Billing API v2.0.0" should no longer be visible in the release list
    And the edit form fields should all be cleared and empty
    And no Save or Cancel edit button should remain active or visible


  @TC-007 @REQ-006 @AC-3 @story_COD-8 @negative @critical @smoke @ui @functional
  Scenario: TC-007 Cancelling the deletion dialog leaves the entry visible and unchanged in the UI
    Given a release note with id "r-entry-a", product "Billing API", version "v2.0.0", and title "Billing API v2.0.0" exists in the application
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user dismisses the deletion dialog
    Then the release card for "Billing API v2.0.0" should still be visible in the release list
    And the release card should display the product "Billing API", version "v2.0.0", and title "Billing API v2.0.0" without any changes
    And the release list should still contain exactly 1 card


  @TC-008 @REQ-006 @AC-3 @story_COD-8 @negative @high @regression @ui @functional
  Scenario: TC-008 Cancelling the deletion dialog leaves the entry unchanged in localStorage
    Given a release note with id "r-entry-a", product "Billing API", version "v2.0.0", and title "Billing API v2.0.0" exists in the application
    And the initial localStorage snapshot shows 1 entry with id "r-entry-a"
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user dismisses the deletion dialog
    Then the localStorage key "releaseNotesDashboard.releases" should still contain exactly 1 entry
    And the release note with id "r-entry-a" should still be present in localStorage with its original data unchanged


  @TC-009 @REQ-003 @REQ-004 @REQ-005 @AC-2 @story_COD-8 @boundary @high @regression @ui @functional
  Scenario: TC-009 Deleting the only remaining entry results in an empty release list with no crash or stale data
    Given exactly one release note with id "r-entry-a", product "Billing API", version "v2.0.0", and title "Billing API v2.0.0" exists in the application
    And exactly 1 release card is visible in the release list
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then no release cards should be visible in the release list
    And the empty-state placeholder should be displayed in the release list area
    And no JavaScript console error should have been thrown during or after the deletion
    And the localStorage key "releaseNotesDashboard.releases" should contain an empty array


  @TC-010 @REQ-005 @AC-2 @story_COD-8 @boundary @medium @regression @ui @functional
  Scenario: TC-010 Deleting an entry while a product filter is active removes only the correct entry and preserves the filter state
    Given the following release notes are present in the application:
      | id        | product      | version | title                     | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0        | Major billing update  | 2026-01-15  |
      | r-entry-b | Billing API  | v2.1.0  | Billing API v2.1.0 Hotfix | Critical hotfix       | 2026-01-25  |
      | r-entry-c | Auth Service | v1.5.0  | Auth Service v1.5.0       | Security improvements | 2026-01-20  |
    And the user has applied the product filter to show only "Billing API" entries
    And exactly 2 "Billing API" release cards are visible in the filtered list
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then the release card for "Billing API v2.0.0" should no longer be visible in the release list
    And the product filter should still be set to "Billing API"
    And the release card for "Billing API v2.1.0 Hotfix" should still be visible in the filtered list
    And the release note with id "r-entry-c" should still be present in localStorage
    And the release note with id "r-entry-a" should not appear in localStorage


  @TC-011 @REQ-005 @AC-2 @story_COD-8 @regression @high @ui @functional
  Scenario: TC-011 The Add Release Note form works correctly after a deletion has been performed
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    And the user fills in the Add Release Note form with product "Platform Service", version "v3.0.0", title "Platform Service v3.0.0", description "New platform release", and releaseDate "2026-02-01"
    And the user submits the Add Release Note form
    Then the release card for "Platform Service v3.0.0" should be visible in the release list
    And the release card for "Auth Service v1.5.0" should still be visible in the release list
    And the localStorage should contain exactly 2 release entries
    And the release note with id "r-entry-b" should still be present in localStorage


  @TC-012 @REQ-005 @AC-2 @story_COD-8 @regression @high @ui @functional
  Scenario: TC-012 The Edit feature operates correctly on surviving entries after a deletion
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    And the user clicks the Edit button on the release card for "Auth Service v1.5.0"
    Then the edit form should be pre-filled with the title "Auth Service v1.5.0"
    And the user updates the title field to "Auth Service v1.5.0 Updated"
    And the user saves the edit
    And the release card for "Auth Service v1.5.0 Updated" should be visible in the release list
    And the localStorage key "releaseNotesDashboard.releases" should contain an entry with title "Auth Service v1.5.0 Updated" for id "r-entry-b"
    And the localStorage should contain exactly 1 release entry


  @TC-013 @REQ-005 @AC-2 @story_COD-8 @regression @medium @ui @functional
  Scenario: TC-013 The product filter dropdown removes a product option when its only entry is deleted
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    And the product filter dropdown lists "Billing API" and "Auth Service" as available options
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then the product filter dropdown should no longer list "Billing API" as an option
    And the product filter dropdown should still list "Auth Service" as an option


  @TC-014 @REQ-004 @AC-2 @story_COD-8 @regression @high @ui @functional
  Scenario: TC-014 The deleted entry does not reappear in the release list after the page is reloaded
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    And the user reloads the page
    Then the release card for "Billing API v2.0.0" should not be visible in the release list after reload
    And the release card for "Auth Service v1.5.0" should still be visible in the release list after reload


  @TC-015 @REQ-001 @REQ-002 @REQ-003 @REQ-004 @REQ-005 @AC-1 @AC-2 @story_COD-8 @e2e @critical @smoke @ui @functional
  Scenario: TC-015 End-to-end confirmed delete flow — delete button visible, dialog shown, entry removed from UI and localStorage, deletion survives page reload
    Given the following release notes have been seeded directly into localStorage before page load:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    And the user opens the application in the browser
    Then exactly 2 release cards should be visible in the release list
    And each release card should display a visible and enabled Delete button
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    Then a browser confirmation dialog should appear with the message "Delete this release note?"
    When the user confirms the deletion dialog
    Then the release card for "Billing API v2.0.0" should not be visible in the release list
    And the release card for "Auth Service v1.5.0" should still be visible in the release list
    And the release note with id "r-entry-a" should not appear in localStorage
    And the release note with id "r-entry-b" should still be present in localStorage
    When the user reloads the page
    Then the release card for "Billing API v2.0.0" should not be visible in the release list after reload
    And the release card for "Auth Service v1.5.0" should still be visible in the release list after reload


  @TC-016 @REQ-006 @AC-3 @story_COD-8 @e2e @high @regression @ui @functional
  Scenario: TC-016 End-to-end cancelled delete flow — no changes occur in UI, localStorage, or after page reload
    Given the following release note has been seeded directly into localStorage before page load:
      | id        | product     | version | title              | description          | releaseDate |
      | r-entry-a | Billing API | v2.0.0  | Billing API v2.0.0 | Major billing update | 2026-01-15  |
    And the user opens the application in the browser
    And exactly 1 release card is visible in the release list
    And the initial localStorage snapshot contains 1 entry with id "r-entry-a"
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user dismisses the deletion dialog
    Then the release card for "Billing API v2.0.0" should still be visible in the release list
    And the localStorage should still contain exactly 1 entry matching the initial snapshot
    And the release note with id "r-entry-a" should still be present in localStorage unchanged
    When the user reloads the page
    Then the release card for "Billing API v2.0.0" should still be visible in the release list after reload


  @TC-017 @REQ-001 @REQ-002 @AC-1 @story_COD-8 @positive @smoke @critical @ui @functional
  Scenario: TC-017 Smoke — Delete button is present on a release card and clicking it triggers a confirmation dialog
    Given a release note with id "r-entry-a", product "Billing API", version "v2.0.0", and title "Billing API v2.0.0" exists in the application
    When the user views the release note list
    Then the Delete button should be visible and enabled on the release card for "Billing API v2.0.0"
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    Then a browser confirmation dialog of type "confirm" should appear
    When the user confirms the deletion dialog
    Then the release card for "Billing API v2.0.0" should no longer be visible in the release list


  @TC-018 @REQ-004 @AC-2 @story_COD-8 @positive @high @regression @ui @functional
  Scenario: TC-018 Integration — deleteRelease() and saveReleases() write the correct filtered array atomically to localStorage, persisting across page reload
    Given the following release notes are present in the application:
      | id        | product      | version | title               | description           | releaseDate |
      | r-entry-a | Billing API  | v2.0.0  | Billing API v2.0.0  | Major billing update  | 2026-01-15  |
      | r-entry-b | Auth Service | v1.5.0  | Auth Service v1.5.0 | Security improvements | 2026-01-20  |
    When the user clicks the Delete button on the release card for "Billing API v2.0.0"
    And the user confirms the deletion dialog
    Then reading the raw localStorage key "releaseNotesDashboard.releases" immediately after deletion should return a JSON array that does not contain an entry with id "r-entry-a"
    And reading the raw localStorage key "releaseNotesDashboard.releases" should return an entry with id "r-entry-b"
    When the user reloads the page
    Then reading the raw localStorage key "releaseNotesDashboard.releases" should still not contain an entry with id "r-entry-a" after reload
    And reading the raw localStorage key "releaseNotesDashboard.releases" should still contain an entry with id "r-entry-b" after reload
