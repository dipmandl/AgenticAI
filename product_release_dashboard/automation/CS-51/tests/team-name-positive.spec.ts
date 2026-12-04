/**
 * Positive test cases — TC-001 through TC-007
 * Story: CS-51 — Display Team Name on Release Cards When Provided
 *
 * NOTE (file:// CORS): script.js uses only LocalStorage — no fetch/XHR — so
 * file:// protocol is safe for this suite. If that ever changes, re-evaluate.
 */

import { test, expect } from '@playwright/test';
import { ReleaseDashboardPage, DASHBOARD_URL } from '../pages/ReleaseDashboardPage';
import { buildRelease, clearLocalStorage } from '../utils/test-helpers';

test.beforeEach(async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);
  await dashboard.goto();
  await clearLocalStorage(page);
  // Reload after clearing so the app starts fresh (no seed data)
  await page.reload();
  await page.locator('#release-list').waitFor({ state: 'attached' });
});

// ---------------------------------------------------------------------------
// TC-001
// ---------------------------------------------------------------------------
test('TC-001: Release card with non-empty teamName displays formatted label', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC001 Release', teamName: 'Platform Team' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).toBeVisible();
  await expect(teamLabel).toHaveText('Team: Platform Team');
});

// ---------------------------------------------------------------------------
// TC-002
// ---------------------------------------------------------------------------
test('TC-002: Multiple cards each display their own distinct teamName', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'Alpha Release', teamName: 'Alpha' }),
    buildRelease({ title: 'Beta Release', teamName: 'Beta' }),
    buildRelease({ title: 'Gamma Release', teamName: 'Gamma' }),
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(3);

  // Cards render in reverse insertion order (unshift), so index 0 = Gamma
  const teams = ['Gamma', 'Beta', 'Alpha'];
  for (let i = 0; i < 3; i++) {
    const teamLabel = dashboard.teamLabelOnCard(i);
    await expect(teamLabel).toBeVisible();
    await expect(teamLabel).toHaveText(`Team: ${teams[i]}`);
  }
});

// ---------------------------------------------------------------------------
// TC-003
// ---------------------------------------------------------------------------
test('TC-003: Form submission with teamName creates a card that shows the team name', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.fillAndSubmitForm({
    product: 'Identity API',
    version: 'v3.0.0',
    teamName: 'Identity Team',
    title: 'TC003 Identity Release',
    description: 'Identity team release description.',
    releaseDate: '2026-03-01',
  });

  // The form should clear and the new card should appear at the top
  const card = dashboard.cardByTitle('TC003 Identity Release');
  await expect(card).toHaveCount(1);

  const teamLabel = dashboard.teamLabelOn(card.first());
  await expect(teamLabel).toBeVisible();
  await expect(teamLabel).toHaveText('Team: Identity Team');

  // Confirm no validation error was shown
  await expect(dashboard.teamNameError).toBeEmpty();
});

// ---------------------------------------------------------------------------
// TC-004
// ---------------------------------------------------------------------------
test('TC-004: Editing a release and changing teamName updates the card correctly', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC004 Old Team Release', teamName: 'Old Team' }),
  ]);

  // Verify initial state
  await expect(dashboard.teamLabelOnCard(0)).toHaveText('Team: Old Team');

  // Open edit form
  await dashboard.clickEditOnCard('TC004 Old Team Release');

  // Change team name
  await dashboard.teamNameInput.clear();
  await dashboard.teamNameInput.fill('New Team');
  await dashboard.submitButton.click();

  // Verify updated card
  const card = dashboard.cardByTitle('TC004 Old Team Release');
  await expect(card).toHaveCount(1);
  const teamLabel = dashboard.teamLabelOn(card.first());
  await expect(teamLabel).toBeVisible();
  await expect(teamLabel).toHaveText('Team: New Team');
});

// ---------------------------------------------------------------------------
// TC-005
// ---------------------------------------------------------------------------
test('TC-005: Existing LocalStorage releases with populated teamName display correctly after change', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // Pre-populate LocalStorage directly (simulates data already on disk)
  await dashboard.injectReleasesAndReload([
    {
      id: 'legacy-001',
      product: 'Billing API',
      version: 'v1.4.0',
      teamName: 'Platform Team',
      title: 'TC005 Legacy Release',
      description: 'Pre-existing release with teamName.',
      releaseDate: '2026-01-01',
      isBreaking: false,
    },
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).toBeVisible();
  await expect(teamLabel).toHaveText('Team: Platform Team');
});

// ---------------------------------------------------------------------------
// TC-006
// ---------------------------------------------------------------------------
test('TC-006: Single-character non-whitespace teamName displays as "Team: A"', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC006 Single Char Release', teamName: 'A' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).toBeVisible();
  await expect(teamLabel).toHaveText('Team: A');
});

// ---------------------------------------------------------------------------
// TC-007
// ---------------------------------------------------------------------------
test('TC-007: Explicit string "Unknown" renders as "Team: Unknown" (no special-casing)', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // "Unknown" is a valid non-empty string; must not be suppressed
  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC007 Unknown Team Release', teamName: 'Unknown' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).toBeVisible();
  await expect(teamLabel).toHaveText('Team: Unknown');
});
