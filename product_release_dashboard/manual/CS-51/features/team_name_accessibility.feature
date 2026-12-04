Feature: Team Name Accessibility
  As a user relying on assistive technologies
  I want the hidden team name row to be excluded from the accessibility tree
  So that screen readers do not announce empty or irrelevant team name information
  And so that the aria-live region continues to function correctly after the team row change

  Background:
    Given the "releaseNotesDashboard.releases" key in localStorage has been cleared
    And the user has opened the application in the browser

  # TC-044
  # Cannot be automated: verification of accessibility tree exclusion requires browser DevTools
  # Accessibility panel or an assistive technology screen reader session, neither of which is
  # programmatically accessible in the standard test framework. Use Axe CLI or Lighthouse for
  # partial coverage; full verification requires manual inspection.
  @TC-044 @REQ-CS51 @AC-2 @story_CS51 @positive @regression @manual_only @high @ui
  Scenario: TC-044 Hidden .release-team element is excluded from the accessibility tree
    Given a release with empty teamName exists so that the ".release-team" row is hidden by renderReleaseList()
    When the tester opens the browser DevTools Accessibility panel or activates an assistive technology screen reader
    And inspects the accessibility tree for the rendered release card
    Then the ".release-team" element is not present in the accessibility tree when hidden
    And the screen reader does not announce any empty team label text for that card
    And the element is completely removed from the accessibility tree (not merely visually hidden with visibility:hidden or opacity:0)

  # TC-045
  # Cannot be automated: inspection of aria attribute references requires browser DevTools
  # DOM panel or Axe/Lighthouse CLI tooling; dangling aria reference detection is not
  # reliably achievable via standard DOM query APIs in the test framework without a full
  # accessibility audit tool. Full verification requires manual inspection.
  @TC-045 @REQ-CS51 @AC-2 @story_CS51 @positive @regression @manual_only @high @ui
  Scenario: TC-045 No orphaned aria attributes on the card when team row is hidden
    Given a release with empty teamName is rendered so that the ".release-team" row is hidden
    When the tester inspects the DOM of the rendered release card for aria attributes
    Then no aria-labelledby, aria-describedby, or other aria attributes on any card element reference the hidden ".release-team" element
    And an automated accessibility audit run with Axe or Lighthouse reports no accessibility warnings related to the hidden team element
    And no dangling aria references exist in the rendered card HTML structure

  # TC-046a
  # Cannot be automated: verification of aria-live announcements requires an active screen reader
  # session (e.g., NVDA, JAWS, VoiceOver) which is not programmatically controllable via standard
  # DOM APIs in the test framework. Full verification requires manual assistive technology testing.
  @TC-046 @REQ-CS51 @AC-7 @story_CS51 @positive @regression @manual_only @medium @ui
  Scenario: TC-046a aria-live region announces new release addition after team row change
    Given a screen reader is active in the browser
    When the user adds a new release to the list via the create form
    Then the aria-live region on "#release-list" announces the update to the screen reader
    And the team row visibility state does not interfere with the dynamic accessibility announcement

  # TC-046b
  # Cannot be automated: verification of aria-live announcements requires an active screen reader
  # session (e.g., NVDA, JAWS, VoiceOver) which is not programmatically controllable via standard
  # DOM APIs in the test framework. Full verification requires manual assistive technology testing.
  @TC-046 @REQ-CS51 @AC-7 @story_CS51 @positive @regression @manual_only @medium @ui
  Scenario: TC-046b aria-live region announces release deletion after team row change
    Given a screen reader is active in the browser
    And at least one release exists in the release list
    When the user deletes an existing release from the list
    Then the aria-live region on "#release-list" announces the deletion correctly to the screen reader
    And the accessibility announcement behavior is unchanged from the pre-story implementation
