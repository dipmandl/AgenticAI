Feature: Team Name Display — Regression Scenarios
  As a dashboard user
  I want all existing dashboard functionality to continue working correctly
  So that the team name display change does not introduce regressions in any other feature

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  # TC-024
  @TC-024 @AC-7 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-024 Breaking change badge still renders correctly on cards
    Given a release exists with isBreaking set to true and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card has the "breaking" CSS class applied to the card element
    And the ".badge" element is visible with the text "Breaking Change"
    And the badge has the "breaking" CSS class for red/danger styling
    And no CSS conflict from the team row display changes affects the badge rendering

  # TC-025
  @TC-025 @AC-7 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-025 Product filter continues to work correctly
    Given releases exist for products "ProductA" and "ProductB" with different teamName values
    When the user selects "ProductA" from the "#product-filter" dropdown
    Then only releases with product "ProductA" are displayed in "#release-list"
    And the team name rendering on the displayed cards is unaffected by the filter operation
    And releases with product "ProductB" are not visible in the list

  # TC-026
  @TC-026 @AC-7 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-026 Text search title filter continues to work correctly
    Given releases exist with distinct titles "Release Alpha Notes" and "Release Beta Notes"
    When the user types "Alpha" into the "#search-filter" input
    Then only the release with title "Release Alpha Notes" is displayed in "#release-list"
    And the team name visibility on the displayed card is correct and unaffected by the search filter
    And the release with title "Release Beta Notes" is not visible in the list

  # TC-027
  @TC-027 @AC-7 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-027 Breaking change filter still functions correctly
    Given a mix of breaking and non-breaking releases exists in the release list
    When the user changes the "#breaking-filter" to show only breaking changes
    Then only releases with isBreaking set to true are displayed in "#release-list"
    And the team name rendering on the filtered cards is unaffected by the breaking change filter

  # TC-028
  @TC-028 @AC-5 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-028 Edit button loads the form pre-populated with correct release data including teamName
    Given a release exists with teamName "DevOps Team" and all other required fields
    When the user clicks the Edit button on that release card
    Then the release form is populated with all original release field values
    And the "#teamName" input field value is "DevOps Team"
    And the submit button text changes to "Update Release Note"

  # TC-029
  @TC-029 @AC-7 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-029 Delete button removes a release from the list and from localStorage
    Given a release exists in the release list with a known ID
    When the user clicks the Delete button on that release card
    And confirms the deletion if a confirmation prompt appears
    Then the release card is removed from the visible "#release-list"
    And the release is no longer present in localStorage key "releaseNotesDashboard.releases"
    And no JavaScript errors are thrown during the delete operation

  # TC-030
  @TC-030 @AC-5 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-030 JSON import works for releases that include a populated teamName
    Given a valid JSON import file containing a release object with "teamName": "Import Team" and all other required fields
    When the user clicks the Import JSON button and selects the file
    Then the import completes successfully without displaying any error
    And the imported release card is visible in "#release-list"
    And the imported card's ".release-team" element is visible and shows "Team: Import Team"

  # TC-031
  @TC-031 @AC-6 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-031 JSON import works for releases without a teamName field — card hides team row
    Given a valid JSON import file containing a release object with no "teamName" property and all other required fields
    When the user clicks the Import JSON button and selects the file
    Then the import completes successfully without displaying any error
    And the imported release card is visible in "#release-list"
    And the imported card does not display a ".release-team" row
    And the release card does not display a team name row

  # TC-032
  @TC-032 @AC-7 @REQ-CS51 @story_CS51 @regression @critical @ui
  Scenario: TC-032 Card layout and spacing remain consistent whether team row is shown or hidden
    Given a release list containing both cards with a non-empty teamName and cards with empty or absent teamName
    When renderReleaseList() renders the release list
    Then cards without a team row do not show a blank gap where the ".release-team" row would have appeared
    And the ".release-title", ".release-description", ".release-date", ".badge", and card action buttons are correctly aligned on all cards
    And card dimensions and spacing are visually consistent regardless of team row visibility

  # TC-033
  @TC-033 @AC-4 @REQ-CS51 @story_CS51 @regression @critical @ui
  Scenario Outline: TC-033 Form validation still requires <required_field> and does not require teamName
    Given the create release form is open
    And all required fields except "<required_field>" are filled with valid data
    And the "#teamName" field is left empty
    When the user submits the form
    Then a validation error is displayed for the missing "<required_field>" field
    And no validation error is displayed for the empty "#teamName" field
    And the text "Team name is required." is not shown anywhere on the page

    Examples:
      | required_field |
      | product        |
      | version        |
      | title          |
      | description    |
      | releaseDate    |

  # TC-034
  @TC-034 @AC-7 @REQ-CS51 @story_CS51 @regression @medium @ui
  Scenario: TC-034 Cancel Edit button discards changes and returns to list view
    Given a release exists with teamName "Original Team"
    When the user clicks the Edit button on that release card
    And the user changes the "#teamName" field value to "Changed Team"
    And the user clicks the Cancel button
    Then the form returns to create mode with the "#teamName" field empty
    And the release card still shows "Team: Original Team" with no changes persisted to the data
    And the cancel-edit-button is hidden after returning to create mode

  # TC-035
  @TC-035 @AC-7 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-035 Responsive layout on mobile viewport less than 760px is unaffected by team row change
    Given the browser viewport width is set to below 760px (e.g., 375px for mobile emulation)
    And a release list with mixed teamName values (some with teamName, some without) is loaded
    When renderReleaseList() renders the release list in mobile viewport
    Then all release cards display correctly in the mobile layout defined by the @media (max-width: 760px) CSS breakpoint
    And team rows show or hide as expected based on each card's teamName value
    And no broken layout or horizontal overflow occurs on any card in mobile view

  # TC-036
  @TC-036 @AC-7 @REQ-CS51 @story_CS51 @regression @medium @ui
  Scenario: TC-036 Empty state message appears when no releases match active filters
    Given at least one release exists in the release list
    When the user applies search or filter criteria that result in zero matching releases
    Then the ".empty-state" paragraph with text "No release notes match your current filters." is displayed in "#release-list"
    And this empty state behavior is unchanged from the pre-story implementation
