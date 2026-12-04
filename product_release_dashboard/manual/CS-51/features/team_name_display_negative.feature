Feature: Team Name Display — Negative / Conditional Scenarios
  As a dashboard user
  I want the team name row to be hidden when teamName is empty, undefined, or otherwise invalid
  So that the release card layout remains clean and uncluttered

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  # TC-008
  @TC-008 @AC-2 @REQ-CS51 @story_CS51 @negative @smoke @critical @ui
  Scenario: TC-008 Release card with empty string teamName hides the .release-team row
    Given a release exists with teamName set to empty string "" and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" element is not visible
    And the ".release-team" element does not occupy space in the card layout
    And neither "Team: " nor "Team: Unknown" is rendered on the card

  # TC-009
  @TC-009 @AC-2 @AC-6 @REQ-CS51 @story_CS51 @negative @smoke @critical @ui
  Scenario: TC-009 Release card with undefined teamName hides the .release-team row
    Given a release exists with the teamName field set to undefined and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" element is not visible
    And the card layout remains clean with no blank gap where the team row would have appeared

  # TC-010
  @TC-010 @AC-2 @REQ-CS51 @story_CS51 @negative @regression @critical @ui
  Scenario: TC-010 Release card with null teamName hides the .release-team row
    Given a JSON import file containing a release object with "teamName": null and all other required fields populated
    When the user imports the JSON file via the import function
    Then the imported release card renders without a visible ".release-team" row
    And no JavaScript runtime error is thrown during renderReleaseList() rendering

  # TC-011
  @TC-011 @AC-2 @REQ-CS51 @story_CS51 @negative @boundary @high @ui
  Scenario: TC-011 Non-string falsy teamName value 0 is treated as empty and row is hidden
    Given a JSON import file containing a release object with "teamName": 0 (numeric zero) and all other required fields populated
    When the user imports the JSON file
    Then the imported release card's ".release-team" row is not visible
    And no JavaScript runtime error is thrown from attempting to call .trim() on a non-string value

  # TC-012
  @TC-012 @AC-4 @REQ-CS51 @story_CS51 @negative @smoke @critical @ui
  Scenario: TC-012 Form submission with empty teamName field succeeds without a validation error
    Given the create release form is open
    And all required fields (product, version, title, description, releaseDate) are filled with valid data
    And the "#teamName" field is left empty
    When the user submits the release form
    Then the form submits successfully and a new release card appears in "#release-list"
    And the "#team-name-error" element does not display any error message
    And the text "Team name is required." is not shown anywhere on the page

  # TC-013
  @TC-013 @AC-4 @REQ-CS51 @story_CS51 @negative @smoke @critical @ui
  Scenario: TC-013 "Team name is required." error message is never shown for empty teamName input
    Given the create release form is open
    When the user clicks on the "#teamName" input to focus it
    And the user removes focus from "#teamName" without entering any value
    And the user submits the form with all required fields filled and "#teamName" left empty
    Then the "#team-name-error" element is not visible
    And the "#team-name-error" element does not contain the text "Team name is required."
    And the "#teamName" input does not have the "input-error" CSS class applied to it

  # TC-014
  @TC-014 @AC-4 @REQ-CS51 @story_CS51 @negative @regression @high @ui
  Scenario: TC-014 Form label for teamName input reads "Team Name (optional)"
    Given the user has opened the application in the browser
    When the user inspects the label element associated with the "#teamName" input in index.html
    Then the label text reads exactly "Team Name (optional)"

  # TC-015
  @TC-015 @AC-4 @REQ-CS51 @story_CS51 @negative @regression @critical @ui
  Scenario: TC-015 Clearing teamName in edit mode and saving results in hidden team row
    Given a release exists with teamName "Platform Team" and the card is visible in the release list
    When the user clicks the Edit button on that release card
    And the user clears the "#teamName" field value to empty
    And the user submits the edit form
    Then the updated release card's ".release-team" row is not visible
    And the text "Team: Platform Team" is no longer displayed on that card
    And the release is updated in localStorage with an empty or undefined teamName value

  # TC-016
  @TC-016 @AC-6 @REQ-CS51 @story_CS51 @negative @regression @critical @ui
  Scenario: TC-016 Existing LocalStorage releases with undefined or empty teamName hide the team row after change
    Given localStorage key "releaseNotesDashboard.releases" is pre-populated with a release object containing teamName set to empty string ""
    When the user loads the application page
    Then the release card for that entry does not display a visible ".release-team" row
    And neither "Team: Unknown" nor "Team: " is visible on the card
