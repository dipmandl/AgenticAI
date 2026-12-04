/**
 * Regression test cases — TC-024 through TC-036
 * Story: CS-51 — Display Team Name on Release Cards When Provided
 *
 * NOTE (file:// CORS): script.js uses only LocalStorage — no fetch/XHR — so
 * file:// protocol is safe for this suite.
 */

import { test, expect } from '@playwright/test';
import { ReleaseDashboardPage } from '../pages/ReleaseDashboardPage';
import { buildRelease, clearLocalStorage } from '../utils/test-helpers';
import * as path from 'path';
import * as fs from 'fs';
import * as os from 'os';

test.beforeEach(async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);
  await dashboard.goto();
  await clearLocalStorage(page);
  await page.reload();
  await page.locator('#release-list').waitFor({ state: 'attached' });
});

// ---------------------------------------------------------------------------
// TC-024
// ---------------------------------------------------------------------------
test('TC-024: Breaking change badge still renders correctly on cards', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC024 Breaking Release', teamName: 'DevOps', isBreaking: true }),
  ]);

  const badge = dashboard.nthCard(0).locator('.badge');
  await expect(badge).toBeVisible();
  await expect(badge).toHaveText('Breaking Change');
  await expect(badge).toHaveClass(/breaking/);
});

// ---------------------------------------------------------------------------
// TC-025
// ---------------------------------------------------------------------------
test('TC-025: Product filter continues to work correctly', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC025 Billing Release', product: 'Billing API', teamName: 'Team A' }),
    buildRelease({ title: 'TC025 Auth Release', product: 'Auth Service', teamName: 'Team B' }),
  ]);

  // Select "Billing API" in filter
  await dashboard.productFilter.selectOption('Billing API');

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(1);
  await expect(cards.first().locator('.product-version')).toContainText('Billing API');

  // Team name on the visible card is unaffected
  await expect(dashboard.teamLabelOnCard(0)).toBeVisible();
  await expect(dashboard.teamLabelOnCard(0)).toHaveText('Team: Team A');
});

// ---------------------------------------------------------------------------
// TC-026
// ---------------------------------------------------------------------------
test('TC-026: Text search / title filter continues to work correctly', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'Invoice Improvements', teamName: 'Team A' }),
    buildRelease({ title: 'Auth Refactor', teamName: 'Team B' }),
  ]);

  await dashboard.searchFilter.fill('Invoice');

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(1);
  await expect(cards.first().locator('.release-title')).toHaveText('Invoice Improvements');

  // Team name visibility unaffected by search
  await expect(dashboard.teamLabelOnCard(0)).toBeVisible();
  await expect(dashboard.teamLabelOnCard(0)).toHaveText('Team: Team A');
});

// ---------------------------------------------------------------------------
// TC-027
// ---------------------------------------------------------------------------
test('TC-027: Breaking change filter still functions correctly', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC027 Breaking', teamName: 'Team A', isBreaking: true }),
    buildRelease({ title: 'TC027 Non-Breaking', teamName: 'Team B', isBreaking: false }),
  ]);

  // Filter to breaking only
  await dashboard.breakingFilter.selectOption('breaking');

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(1);
  await expect(cards.first().locator('.release-title')).toHaveText('TC027 Breaking');
});

// ---------------------------------------------------------------------------
// TC-028
// ---------------------------------------------------------------------------
test('TC-028: Edit button loads form with correct release data including teamName', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC028 DevOps Release', teamName: 'DevOps Team' }),
  ]);

  await dashboard.clickEditOnCard('TC028 DevOps Release');

  // Form should be pre-populated with the existing teamName
  await expect(dashboard.teamNameInput).toHaveValue('DevOps Team');
  // Submit button text should indicate edit mode
  await expect(dashboard.submitButton).toHaveText('Update Release Note');
});

// ---------------------------------------------------------------------------
// TC-029
// ---------------------------------------------------------------------------
test('TC-029: Delete button removes a release from the list', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC029 Delete Me', teamName: 'Team X' }),
  ]);

  await expect(dashboard.cards()).toHaveCount(1);

  // Accept the confirm dialog and delete
  page.once('dialog', (dialog) => dialog.accept());
  await dashboard.cardByTitle('TC029 Delete Me').first().locator('.delete-btn').click();

  // Card should be removed
  await expect(dashboard.cardByTitle('TC029 Delete Me')).toHaveCount(0);
});

// ---------------------------------------------------------------------------
// TC-030
// ---------------------------------------------------------------------------
test('TC-030: JSON import works for releases that include a populated teamName', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  const importData = JSON.stringify([
    {
      id: 'imported-001',
      product: 'Import Product',
      version: 'v2.0.0',
      teamName: 'Import Team',
      title: 'TC030 Imported Release',
      description: 'Imported with teamName.',
      releaseDate: '2026-05-01',
      isBreaking: false,
    },
  ]);

  const tmpFile = path.join(os.tmpdir(), 'tc030-import.json');
  fs.writeFileSync(tmpFile, importData, 'utf-8');

  // Trigger import via hidden file input
  page.once('dialog', (dialog) => dialog.accept());
  const fileInput = page.locator('#import-json-file');
  await fileInput.setInputFiles(tmpFile);

  // Wait for the import confirmation dialog and status
  await page.waitForFunction(() =>
    (document.querySelector('#transfer-status') as HTMLElement)?.textContent?.includes('Imported')
  );

  const card = dashboard.cardByTitle('TC030 Imported Release');
  await expect(card).toHaveCount(1);
  await expect(dashboard.teamLabelOn(card.first())).toBeVisible();
  await expect(dashboard.teamLabelOn(card.first())).toHaveText('Team: Import Team');

  fs.unlinkSync(tmpFile);
});

// ---------------------------------------------------------------------------
// TC-031
// ---------------------------------------------------------------------------
test('TC-031: JSON import works for releases without a teamName field — card hides team row', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  const importData = JSON.stringify([
    {
      id: 'imported-002',
      product: 'Import Product',
      version: 'v2.0.0',
      title: 'TC031 No Team Import',
      description: 'Imported without teamName.',
      releaseDate: '2026-05-01',
      isBreaking: false,
    },
  ]);

  const tmpFile = path.join(os.tmpdir(), 'tc031-import.json');
  fs.writeFileSync(tmpFile, importData, 'utf-8');

  page.once('dialog', (dialog) => dialog.accept());
  const fileInput = page.locator('#import-json-file');
  await fileInput.setInputFiles(tmpFile);

  await page.waitForFunction(() =>
    (document.querySelector('#transfer-status') as HTMLElement)?.textContent?.includes('Imported')
  );

  const card = dashboard.cardByTitle('TC031 No Team Import');
  await expect(card).toHaveCount(1);
  await expect(dashboard.teamLabelOn(card.first())).not.toBeVisible();

  fs.unlinkSync(tmpFile);
});

// ---------------------------------------------------------------------------
// TC-032
// ---------------------------------------------------------------------------
test('TC-032: Card layout and spacing remain consistent whether team row is shown or hidden', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC032 With Team', teamName: 'Layout Team' }),
    buildRelease({ title: 'TC032 No Team', teamName: '' }),
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(2);

  for (let i = 0; i < 2; i++) {
    const card = dashboard.nthCard(i);
    // Core layout elements must be present and visible on every card
    await expect(card.locator('.product-version')).toBeVisible();
    await expect(card.locator('.release-title')).toBeVisible();
    await expect(card.locator('.release-description')).toBeVisible();
    await expect(card.locator('.release-date')).toBeVisible();
    await expect(card.locator('.badge')).toBeVisible();
    await expect(card.locator('.edit-btn')).toBeVisible();
    await expect(card.locator('.delete-btn')).toBeVisible();
  }

  // Card with team shows row; card without does not
  const cardWithTeam = dashboard.cardByTitle('TC032 With Team').first();
  const cardNoTeam = dashboard.cardByTitle('TC032 No Team').first();
  await expect(dashboard.teamLabelOn(cardWithTeam)).toBeVisible();
  await expect(dashboard.teamLabelOn(cardNoTeam)).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-033
// ---------------------------------------------------------------------------
test('TC-033: Form validation still requires product, version, title, description, and releaseDate', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  // Attempt submit with everything empty (should not succeed)
  await dashboard.submitButton.click();

  // No release card should have been created
  const emptyState = page.locator('.empty-state');
  await expect(emptyState).toBeVisible();

  // teamName error must NOT appear
  await expect(dashboard.teamNameError).toBeEmpty();

  // The form itself should report native validation on required fields —
  // verify by confirming no card appeared even though teamName is empty
  const cards = dashboard.cards();
  await expect(cards).toHaveCount(0);
});

// ---------------------------------------------------------------------------
// TC-034
// ---------------------------------------------------------------------------
test('TC-034: Cancel Edit button discards changes and returns to list view', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC034 Original Title', teamName: 'Original Team' }),
  ]);

  // Open edit mode
  await dashboard.clickEditOnCard('TC034 Original Title');
  await expect(dashboard.cancelEditButton).toBeVisible();

  // Modify team name
  await dashboard.teamNameInput.clear();
  await dashboard.teamNameInput.fill('Changed Team');

  // Cancel
  await dashboard.cancelEditButton.click();

  // Cancel button should be hidden again (back to create mode)
  await expect(dashboard.cancelEditButton).toBeHidden();
  await expect(dashboard.submitButton).toHaveText('Add Release Note');

  // Original card is unchanged
  const card = dashboard.cardByTitle('TC034 Original Title');
  await expect(card).toHaveCount(1);
  await expect(dashboard.teamLabelOn(card.first())).toHaveText('Team: Original Team');
});

// ---------------------------------------------------------------------------
// TC-035
// ---------------------------------------------------------------------------
test('TC-035: Responsive layout on mobile viewport is unaffected by team row change', async ({ page }) => {
  // Set mobile viewport (< 760px)
  await page.setViewportSize({ width: 375, height: 812 });

  const dashboard = new ReleaseDashboardPage(page);
  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC035 Mobile With Team', teamName: 'Mobile Team' }),
    buildRelease({ title: 'TC035 Mobile No Team', teamName: '' }),
  ]);

  const cards = dashboard.cards();
  await expect(cards).toHaveCount(2);

  // Both cards render without overflow or broken layout
  for (let i = 0; i < 2; i++) {
    await expect(dashboard.nthCard(i).locator('.release-title')).toBeVisible();
    await expect(dashboard.nthCard(i).locator('.badge')).toBeVisible();
  }

  const cardWithTeam = dashboard.cardByTitle('TC035 Mobile With Team').first();
  const cardNoTeam = dashboard.cardByTitle('TC035 Mobile No Team').first();
  await expect(dashboard.teamLabelOn(cardWithTeam)).toBeVisible();
  await expect(dashboard.teamLabelOn(cardNoTeam)).not.toBeVisible();
});

// ---------------------------------------------------------------------------
// TC-036
// ---------------------------------------------------------------------------
test('TC-036: Empty state message appears when no releases match active filters', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC036 Visible Release', product: 'Billing API', teamName: 'Team A' }),
  ]);

  // Search for something that matches nothing
  await dashboard.searchFilter.fill('ZZZNOMATCH');

  const emptyState = page.locator('.empty-state');
  await expect(emptyState).toBeVisible();
  await expect(emptyState).toContainText('No release notes match');
});
