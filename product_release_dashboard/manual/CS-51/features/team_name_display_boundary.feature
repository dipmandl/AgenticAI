Feature: Team Name Display — Boundary Scenarios
  As a dashboard user
  I want whitespace and edge-case teamName values to behave consistently
  So that the team name row is shown only for genuinely non-empty values

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  # TC-017
  @TC-017 @AC-3 @REQ-CS51 @story_CS51 @boundary @smoke @critical @ui
  Scenario: TC-017 Whitespace-only teamName (3 spaces) is treated as empty and row is hidden
    Given a release exists with teamName set to "   " (three space characters) and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" row is not visible
    And neither "Team:   " nor "Team: " is rendered on the card

  # TC-018
  @TC-018 @AC-3 @REQ-CS51 @story_CS51 @boundary @smoke @critical @ui
  Scenario: TC-018 Single space teamName " " is treated as empty and row is hidden
    Given a release exists with teamName set to " " (one space character) and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" row is not visible
    And neither "Team: " nor any other team label is rendered on the card

  # TC-019
  @TC-019 @AC-3 @REQ-CS51 @story_CS51 @boundary @regression @high @ui
  Scenario: TC-019 Mixed whitespace teamName containing tab and newline characters is treated as empty
    Given a release exists with teamName set to " \t \n " (a string containing tab and newline characters padded with spaces) and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" row is not visible
    And no team label text is rendered on the card

  # TC-020
  @TC-020 @AC-1 @REQ-CS51 @story_CS51 @boundary @regression @high @ui
  Scenario: TC-020 teamName with leading and trailing whitespace trims to non-empty value and displays
    Given a release exists with teamName set to "  Platform Team  " (padded with leading and trailing spaces) and all other required fields populated
    When renderReleaseList() renders the release list
    Then the release card's ".release-team" row is visible
    And the ".release-team" element text reads "Team: Platform Team" (trimmed, with no surrounding spaces)

  # TC-021
  @TC-021 @AC-7 @REQ-CS51 @story_CS51 @boundary @smoke @critical @ui
  Scenario: TC-021 Mixed list — releases with and without teamName render each card independently
    Given three releases exist: one with teamName "Alpha", one with teamName set to empty string "", and one with the teamName field entirely absent from the data object
    When renderReleaseList() renders the release list
    Then the release card for the release with teamName "Alpha" shows "Team: Alpha" in its ".release-team" element
    And the release card for the release with empty string teamName does not show a ".release-team" row
    And the release card for the release with absent teamName does not show a ".release-team" row
    And all other card elements (title, description, date, badge, action buttons) are correctly positioned on all three cards
    And no cross-card rendering contamination occurs between the three cards

  # TC-022
  @TC-022 @AC-2 @AC-7 @REQ-CS51 @story_CS51 @boundary @regression @high @ui
  Scenario: TC-022 All releases have empty teamName — no team rows shown; layout consistent across all cards
    Given a release list where every release has teamName set to empty string "" or undefined
    When renderReleaseList() renders the release list
    Then no ".release-team" row is visible on any release card in the list
    And all release card heights and spacing are visually consistent across all cards
    And no blank gaps appear where the team row would have been on any card

  # TC-023
  @TC-023 @AC-1 @AC-7 @REQ-CS51 @story_CS51 @boundary @regression @high @ui
  Scenario: TC-023 All releases have populated teamName — all team rows shown; layout consistent
    Given a release list where every release has a non-empty non-whitespace teamName value
    When renderReleaseList() renders the release list
    Then every release card shows its respective "Team: <value>" in the ".release-team" element
    And all card layouts are consistent with no blank space anomalies
    And ".release-team" text is correctly styled with the ".release-team" CSS class (blue, bold)
