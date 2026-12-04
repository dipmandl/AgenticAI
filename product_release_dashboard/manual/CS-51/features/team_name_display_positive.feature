Feature: Team Name Display — Positive Scenarios
  As a dashboard user
  I want release cards to display the team name when it is provided
  So that I can quickly identify ownership and traceability on each release

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  # TC-001
  @TC-001 @REQ-CS51 @AC-1 @story_CS51 @positive @smoke @critical @ui
  Scenario: TC-001 Release card with non-empty teamName displays formatted label
    Given a release exists with teamName "Platform Team" and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" element is visible
    And the ".release-team" element text reads "Team: Platform Team"

  # TC-002
  @TC-002 @REQ-CS51 @AC-1 @AC-7 @story_CS51 @positive @regression @critical @ui
  Scenario: TC-002 Multiple cards each display their own distinct teamName
    Given three releases exist with teamNames "Alpha", "Beta", and "Gamma" respectively
    When renderReleaseList() renders the release list
    Then the first card's ".release-team" element shows "Team: Alpha"
    And the second card's ".release-team" element shows "Team: Beta"
    And the third card's ".release-team" element shows "Team: Gamma"
    And each release card displays only its own team name without showing another card's team name

  # TC-003
  @TC-003 @REQ-CS51 @AC-1 @AC-4 @story_CS51 @positive @smoke @critical @ui
  Scenario: TC-003 Form submission with teamName creates a card that shows the team name
    Given the create release form is open
    And the "product", "version", "title", "description", and "releaseDate" fields are filled with valid data
    And the "#teamName" field contains "Identity Team"
    When the user submits the release form
    Then the form submits without displaying any validation error
    And the new release card is visible in the "#release-list"
    And the new card's ".release-team" element shows "Team: Identity Team"

  # TC-004
  @TC-004 @REQ-CS51 @AC-1 @AC-5 @story_CS51 @positive @regression @critical @ui
  Scenario: TC-004 Editing a release and changing teamName updates the card correctly
    Given a release exists with teamName "Old Team"
    When the user clicks the Edit button on that release card
    And changes the "#teamName" field value to "New Team"
    And submits the edit form
    Then the updated release card's ".release-team" element shows "Team: New Team"
    And the value "Team: Old Team" is no longer visible on that card

  # TC-005
  @TC-005 @REQ-CS51 @AC-5 @story_CS51 @positive @regression @critical @ui
  Scenario: TC-005 Existing LocalStorage releases with populated teamName display correctly after change
    Given localStorage key "releaseNotesDashboard.releases" is pre-populated with a release object containing teamName "Platform Team" and all other required fields
    When the user loads the application page
    Then the release card for that release shows "Team: Platform Team" in the ".release-team" element
    And the ".release-team" element is visible without any manual intervention or data migration

  # TC-006
  @TC-006 @REQ-CS51 @AC-1 @story_CS51 @positive @boundary @high @ui
  Scenario: TC-006 Single-character non-whitespace teamName displays as "Team: A"
    Given a release exists with teamName "A" (single non-whitespace character) and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" element is visible
    And the ".release-team" element text reads "Team: A"

  # TC-007
  @TC-007 @REQ-CS51 @AC-1 @story_CS51 @positive @regression @high @ui
  Scenario: TC-007 Explicit string "Unknown" renders as "Team: Unknown" without special-casing
    Given a release exists with teamName explicitly set to the string "Unknown" as a data value (not via any fallback in getDisplayTeamName())
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" element is visible
    And the ".release-team" element text reads "Team: Unknown"
    And the string "Unknown" is not filtered out or treated as an empty fallback placeholder
