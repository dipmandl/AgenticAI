/**
 * Boundary test cases — TC-017 through TC-023
 * Story: CS-51 — Display Team Name on Release Cards When Provided
 *
 * NOTE (file:// CORS): script.js uses only LocalStorage — no fetch/XHR — so
 * file:// protocol is safe for this suite.
 */

import { test, expect } from '@playwright/test';
import { ReleaseDashboardPage } from '../pages/ReleaseDashboardPage';
import { buildRelease, clearLocalStorage } from '../utils/test-helpers';

test.beforeEach(async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);
  await dashboard.goto();
  await clearLocalStorage(page);
  await page.reload();
  await page.locator('#release-list').waitFor({ state: 'attached' });
});

// ---------------------------------------------------------------------------
// TC-017
// ---------------------------------------------------------------------------
test('TC-017: Whitespace-only teamName (3 spaces) is treated as empty and row is hidden', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC017 Three Spaces', teamName: '   ' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-018
// ---------------------------------------------------------------------------
test('TC-018: Single space teamName " " is treated as empty and row is hidden', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC018 Single Space', teamName: ' ' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-019
// ---------------------------------------------------------------------------
test('TC-019: Mixed whitespace teamName (tab and newline) is treated as empty', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC019 Tab Newline', teamName: ' \t \n ' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-020
// ---------------------------------------------------------------------------
test('TC-020: teamName with leading/trailing whitespace trims to non-empty value and displays', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC020 Padded Team', teamName: '  Platform Team  ' }),
  ]);

  const teamLabel = dashboard.teamLabelOnCard(0);
  await expect(teamLabel).toBeVisible();
  // After trimming, should display trimmed value
  await expect(teamLabel).toHaveText('Team: Platform Team');
});

// ---------------------------------------------------------------------------
// TC-021
// ---------------------------------------------------------------------------
test('TC-021: Mixed list — releases with and without teamName render each card independently', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC021 Alpha', teamName: 'Alpha' }),
    buildRelease({ title: 'TC021 Empty', teamName: '' }),
    {
      id: 'tc021-absent',
      product: 'Test Product',
      version: 'v1.0.0',
      title: 'TC021 Absent',
      description: 'No team name field.',
      releaseDate: '2026-01-15',
      isBreaking: false,
    },
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(3);

  // Cards render newest-first (unshift), so: index 0 = Absent, 1 = Empty, 2 = Alpha
  const cardAbsent = dashboard.cardByTitle('TC021 Absent').first();
  const cardEmpty = dashboard.cardByTitle('TC021 Empty').first();
  const cardAlpha = dashboard.cardByTitle('TC021 Alpha').first();

  // Alpha card: team name visible
  await expect(dashboard.teamLabelOn(cardAlpha)).toBeVisible();
  await expect(dashboard.teamLabelOn(cardAlpha)).toHaveText('Team: Alpha');

  // Empty card: team row hidden
  await expect(dashboard.teamLabelOn(cardEmpty)).not.toBeVisible();

  // Absent card: team row hidden
  await expect(dashboard.teamLabelOn(cardAbsent)).not.toBeVisible();

  // All other card elements are present and correctly positioned on each card
  for (const card of [cardAlpha, cardEmpty, cardAbsent]) {
    await expect(card.locator('.product-version')).toBeVisible();
    await expect(card.locator('.release-title')).toBeVisible();
    await expect(card.locator('.release-description')).toBeVisible();
    await expect(card.locator('.release-date')).toBeVisible();
    await expect(card.locator('.badge')).toBeVisible();
  }
});

// ---------------------------------------------------------------------------
// TC-022
// ---------------------------------------------------------------------------
test('TC-022: All releases have empty teamName — no team rows shown; layout consistent', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC022 Card A', teamName: '' }),
    buildRelease({ title: 'TC022 Card B', teamName: '' }),
    buildRelease({ title: 'TC022 Card C', teamName: undefined }),
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(3);

  // No .release-team rows visible on any card
  for (let i = 0; i < 3; i++) {
    await expect(dashboard.teamLabelOnCard(i)).not.toBeVisible();
  }

  // Basic layout elements present on all cards
  for (let i = 0; i < 3; i++) {
    await expect(dashboard.nthCard(i).locator('.release-title')).toBeVisible();
    await expect(dashboard.nthCard(i).locator('.badge')).toBeVisible();
  }
});

// ---------------------------------------------------------------------------
// TC-023
// ---------------------------------------------------------------------------
test('TC-023: All releases have populated teamName — all team rows shown; layout consistent', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC023 Card A', teamName: 'Team Alpha' }),
    buildRelease({ title: 'TC023 Card B', teamName: 'Team Beta' }),
    buildRelease({ title: 'TC023 Card C', teamName: 'Team Gamma' }),
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(3);

  // All .release-team rows visible
  for (let i = 0; i < 3; i++) {
    await expect(dashboard.teamLabelOnCard(i)).toBeVisible();
  }

  // No blank-gap layout issues — other elements present
  for (let i = 0; i < 3; i++) {
    await expect(dashboard.nthCard(i).locator('.release-title')).toBeVisible();
    await expect(dashboard.nthCard(i).locator('.release-description')).toBeVisible();
    await expect(dashboard.nthCard(i).locator('.release-date')).toBeVisible();
    await expect(dashboard.nthCard(i).locator('.badge')).toBeVisible();
  }
});
