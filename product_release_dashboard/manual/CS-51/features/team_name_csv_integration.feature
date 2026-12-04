Feature: Team Name CSV Export and Integration
  As a dashboard user
  I want the CSV export to correctly handle the teamName field
  So that exported data reflects the new optional team name behavior and downstream systems are notified of breaking changes

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  # TC-037
  @TC-037 @AC-5 @REQ-CS51 @story_CS51 @positive @smoke @critical @ui
  Scenario: TC-037 CSV export includes the teamName column header
    Given at least one release exists in the release list
    When the user clicks the "Export CSV" button triggering exportReleasesCsv()
    Then a CSV file is downloaded to the browser
    And the first row (header row) of the downloaded CSV file includes a column named "teamName"

  # TC-038
  @TC-038 @AC-1 @REQ-CS51 @story_CS51 @positive @smoke @critical @ui
  Scenario: TC-038 CSV export outputs actual team name for releases with populated teamName
    Given a release exists with teamName "Platform Team" and all other required fields populated
    When the user triggers exportReleasesCsv()
    Then the downloaded CSV row for that release contains the value "Platform Team" in the teamName column
    And the value is not "Unknown" and is not an empty string

  # TC-039
  @TC-039 @AC-6 @REQ-CS51 @story_CS51 @negative @smoke @critical @ui
  # BREAKING CHANGE: Downstream systems previously received "Unknown" for releases without teamName.
  # After this change they will receive an empty string "". Coordinate with downstream owners via TC-043.
  Scenario: TC-039 CSV export outputs empty string for releases without teamName — not "Unknown"
    Given a release exists with teamName set to empty string "" or undefined
    When the user triggers exportReleasesCsv()
    Then the downloaded CSV row for that release contains an empty string in the teamName column
    And the value "Unknown" does NOT appear in the teamName column for that row
    And the value "Unknown" does not appear anywhere in the downloaded CSV file

  # TC-040
  @TC-040 @AC-5 @REQ-CS51 @story_CS51 @positive @regression @high @ui
  Scenario: TC-040 CSV export produces valid well-formed CSV with correct escaping for special characters in teamName
    Given a release exists with teamName "Team A, West" (a value containing a comma character)
    When the user triggers exportReleasesCsv()
    Then the downloaded CSV file content correctly quotes or escapes the teamName value "Team A, West"
    And the CSV file is parseable by standard CSV parsers without data loss or column misalignment

  # TC-041
  @TC-041 @REQ-CS51 @story_CS51 @regression @medium @ui
  Scenario: TC-041 CSV export filename includes the correct year-month timestamp
    Given at least one release exists in the release list
    When the user triggers exportReleasesCsv()
    Then the downloaded filename matches the pattern "release-notes-YYYY-MM.csv" using the current year and month
    And this filename behavior is unchanged from the pre-story implementation

  # TC-042
  @TC-042 @AC-6 @REQ-CS51 @story_CS51 @regression @high @ui
  Scenario: TC-042 Exported CSV with empty teamName can be re-imported as JSON without errors
    Given a release with teamName set to empty string "" or undefined has been exported to CSV
    And that CSV data has been converted to a valid JSON format per the import specification
    When the user imports the resulting JSON file via the import function
    Then the import completes successfully without any errors
    And the imported release card for the entry with empty teamName does not display the ".release-team" row

  # TC-043
  @TC-043 @REQ-CS51 @story_CS51 @negative @regression @manual_only @critical
  # INTEGRATION RISK (HIGH): External systems consuming the CSV export previously received "Unknown"
  # for releases without a teamName. After this change they will receive "". This is a confirmed
  # breaking change per Q-4 clarification. This scenario is a coordination placeholder — it cannot
  # be automated and requires stakeholder action before production deployment.
  Scenario: TC-043 INTEGRATION RISK — Downstream system smoke test for CSV Unknown to empty string change
    Given all downstream systems consuming the "releaseNotesDashboard" CSV export have been identified by the team
    And downstream system owners have been notified in advance of the breaking change from "Unknown" to "" in the teamName column
    When integration smoke tests are coordinated and executed with each known downstream consumer
    Then each downstream consumer handles the empty string teamName value gracefully without failure
    And no downstream system failures are caused by this CSV export breaking change at deployment time
    And written stakeholder sign-off is obtained and recorded before the change is deployed to production
