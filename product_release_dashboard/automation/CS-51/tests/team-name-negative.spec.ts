/**
 * Negative / Conditional test cases — TC-008 through TC-016
 * Story: CS-51 — Display Team Name on Release Cards When Provided
 *
 * NOTE (file:// CORS): script.js uses only LocalStorage — no fetch/XHR — so
 * file:// protocol is safe for this suite.
 */

import { test, expect } from '@playwright/test';
import { ReleaseDashboardPage, DASHBOARD_URL } from '../pages/ReleaseDashboardPage';
import { buildRelease, clearLocalStorage } from '../utils/test-helpers';

test.beforeEach(async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);
  await dashboard.goto();
  await clearLocalStorage(page);
  await page.reload();
  await page.locator('#release-list').waitFor({ state: 'attached' });
});

// ---------------------------------------------------------------------------
// TC-008
// ---------------------------------------------------------------------------
test('TC-008: Release card with empty string teamName hides the .release-team row', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC008 Empty Team Release', teamName: '' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-009
// ---------------------------------------------------------------------------
test('TC-009: Release card with undefined teamName hides the .release-team row', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // teamName field entirely absent from the object
  await dashboard.injectReleasesAndReload([
    {
      id: 'tc009',
      product: 'Test Product',
      version: 'v1.0.0',
      title: 'TC009 No Team Release',
      description: 'Release with no teamName field.',
      releaseDate: '2026-01-15',
      isBreaking: false,
    },
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-010
// ---------------------------------------------------------------------------
test('TC-010: Release card with null teamName hides the .release-team row', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // null is a valid JSON value that may arrive via import
  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC010 Null Team Release', teamName: null }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-011
// ---------------------------------------------------------------------------
test('TC-011: Non-string falsy teamName value (0) is treated as empty and row is hidden', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // teamName: 0 simulates a non-string falsy value arriving via JSON import
  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC011 Zero Team Release', teamName: 0 }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-012
// ---------------------------------------------------------------------------
test('TC-012: Form submission with empty teamName field succeeds without a validation error', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // Leave teamName empty — should NOT block submission
  await dashboard.fillAndSubmitForm({
    product: 'Test Product',
    version: 'v1.0.0',
    teamName: '',
    title: 'TC012 No Team Submission',
    description: 'Submitting with no team name.',
    releaseDate: '2026-01-15',
  });

  // A card should have been created (form submitted successfully)
  const card = dashboard.cardByTitle('TC012 No Team Submission');
  await expect(card).toHaveCount(1);

  // No validation error should be visible
  await expect(dashboard.teamNameError).not.toBeVisible();
  await expect(dashboard.teamNameError).toBeEmpty();
});

// ---------------------------------------------------------------------------
// TC-013
// ---------------------------------------------------------------------------
test('TC-013: "Team name is required." error message is never shown for empty teamName', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // Focus teamName then blur without entering a value
  await dashboard.teamNameInput.focus();
  await dashboard.teamNameInput.blur();

  // Inspect error element before submission
  await expect(dashboard.teamNameError).toBeEmpty();
  await expect(dashboard.teamNameError).not.toBeVisible();

  // Submit with teamName empty
  await dashboard.fillAndSubmitForm({
    product: 'Test Product',
    version: 'v1.0.0',
    teamName: '',
    title: 'TC013 Error Check Release',
    description: 'Checking no team name error appears.',
    releaseDate: '2026-01-15',
  });

  // Error must still be absent after submission attempt
  await expect(dashboard.teamNameError).not.toContainText('Team name is required.');
  await expect(dashboard.teamNameError).toBeEmpty();
});

// ---------------------------------------------------------------------------
// TC-014
// ---------------------------------------------------------------------------
test('TC-014: Form label for teamName input reads "Team Name (optional)"', async ({ page }) => {
  // The label element wraps the #teamName input — query the containing label
  const label = page.locator('label').filter({ has: page.locator('#teamName') });
  // The label text node (excluding the input and error span) should contain the copy
  const labelText = await label.evaluate((el: HTMLLabelElement) => {
    // Get the first text node of the label (before the input child)
    for (const node of Array.from(el.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = (node.textContent ?? '').trim();
        if (text) return text;
      }
    }
    return el.textContent ?? '';
  });

  expect(labelText).toContain('Team Name (optional)');
});

// ---------------------------------------------------------------------------
// TC-015
// ---------------------------------------------------------------------------
test('TC-015: Clearing teamName in edit mode and saving results in hidden team row', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC015 Edit Clear Team', teamName: 'Platform Team' }),
  ]);

  // Verify initial visible state
  await expect(dashboard.teamLabelOnCard(0)).toBeVisible();
  await expect(dashboard.teamLabelOnCard(0)).toHaveText('Team: Platform Team');

  // Open edit, clear team name, save
  await dashboard.clickEditOnCard('TC015 Edit Clear Team');
  await dashboard.teamNameInput.clear();
  await dashboard.submitButton.click();

  // After save the team row must be hidden
  const card = dashboard.cardByTitle('TC015 Edit Clear Team');
  await expect(card).toHaveCount(1);
  await expect(dashboard.teamLabelOn(card.first())).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-016
// ---------------------------------------------------------------------------
test('TC-016: Existing LocalStorage releases with undefined or empty teamName hide the team row', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    // Explicitly empty teamName (string)
    {
      id: 'tc016a',
      product: 'Test Product',
      version: 'v1.0.0',
      teamName: '',
      title: 'TC016 Empty Team',
      description: 'Legacy release with empty teamName.',
      releaseDate: '2026-01-01',
      isBreaking: false,
    },
    // No teamName field at all (undefined after JSON parse)
    {
      id: 'tc016b',
      product: 'Test Product',
      version: 'v1.0.0',
      title: 'TC016 Absent Team',
      description: 'Legacy release with no teamName field.',
      releaseDate: '2026-01-02',
      isBreaking: false,
    },
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(2);

  for (let i = 0; i < 2; i++) {
    const teamLabel = dashboard.teamLabelOnCard(i);
    await expect(teamLabel).not.toBeVisible();
  }
});
