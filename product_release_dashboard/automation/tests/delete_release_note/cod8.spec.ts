/**
 * Automation suite for COD-8: Delete a Release Note with Confirmation
 *
 * Story       : COD-8 — Delete a release note with confirmation
 * Framework   : Playwright (TypeScript/Node.js)
 * Browser     : Chromium
 * Workers     : 1 — sequential to avoid localStorage contention
 * Scope       : 15 CRITICAL + HIGH test cases
 *               TC-001 through TC-009, TC-011, TC-012, TC-014 through TC-018
 * Storage key : releaseNotesDashboard.releases
 *
 * TC-to-Requirement traceability:
 * -----------------------------------------------------------------------
 * TC-001 | REQ-001          | AC-1       | Positive   | HIGH    | Smoke
 *        | Delete button visible and enabled on every card
 * TC-002 | REQ-003, REQ-005 | AC-2       | Positive   | CRITICAL| Smoke
 *        | Confirmed deletion removes target entry from UI
 * TC-003 | REQ-004          | AC-2       | Positive   | CRITICAL|
 *        | Confirmed deletion removes target entry from localStorage
 * TC-004 | REQ-002          | AC-1       | Positive   | HIGH    |
 *        | Delete button triggers confirmation dialog with correct message
 * TC-005 | REQ-003, REQ-005 | AC-2       | Positive   | HIGH    |
 *        | Deleting one entry leaves all other entries intact
 * TC-006 | REQ-003          | AC-2       | Positive   | MEDIUM  |
 *        | Deleting entry in edit mode resets the form to default state
 * TC-007 | REQ-006          | AC-3       | Negative   | CRITICAL| Smoke
 *        | Cancelling dialog leaves entry visible and unchanged in UI
 * TC-008 | REQ-006          | AC-3       | Negative   | HIGH    |
 *        | Cancelling dialog leaves entry unchanged in localStorage
 * TC-009 | REQ-003,004,005  | AC-2       | Boundary   | HIGH    |
 *        | Deleting last entry produces empty state without crash
 * TC-011 | REQ-005          | AC-2       | Regression | HIGH    |
 *        | Add Release Note form works correctly after a deletion
 * TC-012 | REQ-005          | AC-2       | Regression | HIGH    |
 *        | Edit feature works correctly on surviving entries after deletion
 * TC-014 | REQ-004          | AC-2       | Regression | HIGH    |
 *        | Deleted entry does not reappear after page reload
 * TC-015 | REQ-001–005      | AC-1, AC-2 | E2E        | CRITICAL| Smoke
 *        | Full confirmed delete flow: button → dialog → removed → reload
 * TC-016 | REQ-006          | AC-3       | E2E        | HIGH    |
 *        | Full cancelled delete flow: no changes in UI/storage/reload
 * TC-017 | REQ-001, REQ-002 | AC-1       | Smoke      | CRITICAL| Smoke
 *        | Delete button present and clicking triggers dialog
 * TC-018 | REQ-004          | AC-2       | Integration| HIGH    |
 *        | deleteRelease() writes correct filtered array, persists on reload
 * -----------------------------------------------------------------------
 *
 * Skipped (MEDIUM priority — out of scope for this run):
 *   TC-010 — Boundary: delete while product filter is active
 *   TC-013 — Regression: filter dropdown updates after last-product deletion
 */

import { test, expect } from '@playwright/test';
import { seedReleases, getReleases, Release, STORAGE_KEY } from '../../utils/helpers';

// ==============================================================================
// Shared fixture data
// ==============================================================================

const RELEASE_A: Release = {
  id: 'r-entry-a',
  product: 'Billing API',
  version: 'v2.0.0',
  teamName: 'Platform Team',
  title: 'Billing API v2.0.0',
  description: 'Major billing update',
  releaseDate: '2026-01-15',
  isBreaking: false,
};

const RELEASE_B: Release = {
  id: 'r-entry-b',
  product: 'Auth Service',
  version: 'v1.5.0',
  teamName: 'Identity Team',
  title: 'Auth Service v1.5.0',
  description: 'Security improvements',
  releaseDate: '2026-01-20',
  isBreaking: false,
};

// ==============================================================================
// Test suite
// ==============================================================================

test.describe('COD-8: Delete a release note with confirmation', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to root so localStorage is scoped to the correct origin
    await page.goto('/');
    await page.evaluate((key: string) => localStorage.removeItem(key), STORAGE_KEY);
  });

  // ============================================================================
  // TC-001 | AC-1 | REQ-001 | Positive | HIGH | Smoke
  // ============================================================================
  test('TC-001 Delete button is visible and enabled on every release note card', async ({ page }) => {
    // TC-001 | AC-1 | REQ-001
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cards = page.locator('.release-card');
    await expect(cards).toHaveCount(2);

    // Each card must expose a visible, enabled delete button
    for (let i = 0; i < 2; i++) {
      const deleteBtn = cards.nth(i).locator('.delete-btn');
      await expect(deleteBtn, `Card ${i + 1} delete button should be visible`).toBeVisible();
      await expect(deleteBtn, `Card ${i + 1} delete button should be enabled`).toBeEnabled();
    }
  });

  // ============================================================================
  // TC-002 | AC-2 | REQ-003, REQ-005 | Positive | CRITICAL | Smoke
  // ============================================================================
  test('TC-002 Confirming deletion removes the target entry from the release list in the UI', async ({ page }) => {
    // TC-002 | AC-2 | REQ-003, REQ-005
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    // Accept the confirm dialog, then click delete on card A
    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();

    // Card A must be gone; card B must remain
    await expect(page.locator('.release-card')).toHaveCount(1);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toHaveCount(0);
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-003 | AC-2 | REQ-004 | Positive | CRITICAL
  // ============================================================================
  test('TC-003 Confirming deletion removes the target entry from localStorage', async ({ page }) => {
    // TC-003 | AC-2 | REQ-004
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();

    // localStorage must hold only release B
    const remaining = await getReleases(page);
    expect(remaining).toHaveLength(1);
    expect(remaining[0].id).toBe('r-entry-b');
    expect(remaining.find(r => r.id === 'r-entry-a')).toBeUndefined();
  });

  // ============================================================================
  // TC-004 | AC-1 | REQ-002 | Positive | HIGH
  // ============================================================================
  test('TC-004 Clicking the Delete button triggers a browser confirmation dialog with the correct message', async ({ page }) => {
    // TC-004 | AC-1 | REQ-002
    await seedReleases(page, [RELEASE_A]);

    let dialogMessage = '';
    page.once('dialog', dialog => {
      dialogMessage = dialog.message();
      dialog.accept();
    });
    await page.locator('.delete-btn').first().click();

    expect(dialogMessage).toBe('Delete this release note?');
  });

  // ============================================================================
  // TC-005 | AC-2 | REQ-003, REQ-005 | Positive | HIGH
  // ============================================================================
  test('TC-005 Deleting one entry leaves all other entries intact in both the UI and localStorage', async ({ page }) => {
    // TC-005 | AC-2 | REQ-003, REQ-005
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();

    // UI: only card B remains
    await expect(page.locator('.release-card')).toHaveCount(1);
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();

    // localStorage: only release B remains with all original fields intact
    const remaining = await getReleases(page);
    expect(remaining).toHaveLength(1);
    expect(remaining[0].id).toBe('r-entry-b');
    expect(remaining[0].product).toBe('Auth Service');
    expect(remaining[0].version).toBe('v1.5.0');
    expect(remaining[0].title).toBe('Auth Service v1.5.0');
    expect(remaining[0].teamName).toBe('Identity Team');
    expect(remaining[0].description).toBe('Security improvements');
    expect(remaining[0].releaseDate).toBe('2026-01-20');
    expect(remaining[0].isBreaking).toBe(false);
  });

  // ============================================================================
  // TC-006 | AC-2 | REQ-003 | Positive | MEDIUM
  // ============================================================================
  test('TC-006 Deleting an entry that is currently loaded in the edit form resets the edit form to its default state', async ({ page }) => {
    // TC-006 | AC-2 | REQ-003
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    // Enter edit mode for card A
    await cardA.locator('.edit-btn').click();

    // Confirm edit mode is active: submit button text changes to "Update Release Note"
    await expect(page.locator('#submit-button')).toHaveText('Update Release Note');

    // Delete card A while it is loaded in the edit form
    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();

    // Card A must be removed from the list
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toHaveCount(0);

    // Edit form must have reset: submit button should no longer read "Update Release Note"
    await expect(page.locator('#submit-button')).not.toHaveText('Update Release Note');
  });

  // ============================================================================
  // TC-007 | AC-3 | REQ-006 | Negative | CRITICAL | Smoke
  // ============================================================================
  test('TC-007 Cancelling the deletion dialog leaves the entry visible and unchanged in the UI', async ({ page }) => {
    // TC-007 | AC-3 | REQ-006
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const initialCount = await page.locator('.release-card').count();

    page.once('dialog', dialog => dialog.dismiss());
    await page.locator('.delete-btn').first().click();

    // Both entries must still be visible
    await expect(page.locator('.release-card')).toHaveCount(initialCount);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toBeVisible();
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-008 | AC-3 | REQ-006 | Negative | HIGH
  // ============================================================================
  test('TC-008 Cancelling the deletion dialog leaves the entry unchanged in localStorage', async ({ page }) => {
    // TC-008 | AC-3 | REQ-006
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    page.once('dialog', dialog => dialog.dismiss());
    await page.locator('.delete-btn').first().click();

    // localStorage must still contain both entries
    const releases = await getReleases(page);
    expect(releases).toHaveLength(2);
    expect(releases.find(r => r.id === 'r-entry-a')).toBeDefined();
    expect(releases.find(r => r.id === 'r-entry-b')).toBeDefined();
  });

  // ============================================================================
  // TC-009 | AC-2 | REQ-003, REQ-004, REQ-005 | Boundary | HIGH
  // ============================================================================
  test('TC-009 Deleting the only remaining entry results in an empty release list with no crash or stale data', async ({ page }) => {
    // TC-009 | AC-2 | REQ-003, REQ-004, REQ-005
    await seedReleases(page, [RELEASE_A]);

    page.once('dialog', dialog => dialog.accept());
    await page.locator('.delete-btn').first().click();

    // Empty state element must become visible
    await expect(page.locator('.empty-state')).toBeVisible();

    // No release cards must remain
    await expect(page.locator('.release-card')).toHaveCount(0);

    // localStorage must reflect an empty list (no stale data)
    const remaining = await getReleases(page);
    expect(remaining).toHaveLength(0);
  });

  // ============================================================================
  // TC-011 | AC-2 | REQ-005 | Regression | HIGH
  // ============================================================================
  test('TC-011 The Add Release Note form works correctly after a deletion has been performed', async ({ page }) => {
    // TC-011 | AC-2 | REQ-005
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    // Delete card A
    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });
    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();
    await expect(page.locator('.release-card')).toHaveCount(1);

    // Fill in the add form with a new entry
    await page.locator('#product').fill('Payment Service');
    await page.locator('#version').fill('v3.0.0');
    await page.locator('#teamName').fill('Finance Team');
    await page.locator('#title').fill('Payment Service v3.0.0');
    await page.locator('#description').fill('New payment gateway integration');
    await page.locator('#releaseDate').fill('2026-02-01');
    await page.locator('#submit-button').click();

    // New entry must appear in the list alongside the surviving card B
    await expect(page.locator('.release-card')).toHaveCount(2);
    await expect(
      page.locator('.product-version', { hasText: 'Payment Service - v3.0.0' }),
    ).toBeVisible();
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-012 | AC-2 | REQ-005 | Regression | HIGH
  // ============================================================================
  test('TC-012 The Edit feature operates correctly on surviving entries after a deletion', async ({ page }) => {
    // TC-012 | AC-2 | REQ-005
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    // Delete card A
    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });
    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();
    await expect(page.locator('.release-card')).toHaveCount(1);

    // Click edit on surviving card B
    const cardB = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    });
    await cardB.locator('.edit-btn').click();

    // Form must be pre-filled with card B's data
    await expect(page.locator('#product')).toHaveValue('Auth Service');
    await expect(page.locator('#version')).toHaveValue('v1.5.0');
    await expect(page.locator('#submit-button')).toHaveText('Update Release Note');

    // Update the title field and save
    await page.locator('#title').fill('Auth Service v1.5.0 Updated');
    await page.locator('#submit-button').click();

    // Updated card must appear; count must remain at 1; no duplicates
    await expect(page.locator('.release-card')).toHaveCount(1);
    await expect(
      page.locator('.release-title', { hasText: 'Auth Service v1.5.0 Updated' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-014 | AC-2 | REQ-004 | Regression | HIGH
  // ============================================================================
  test('TC-014 The deleted entry does not reappear in the release list after the page is reloaded', async ({ page }) => {
    // TC-014 | AC-2 | REQ-004
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();

    // Reload the page (simulates user returning or refreshing)
    await page.reload();

    // Card A must remain absent; card B must still be present
    await expect(page.locator('.release-card')).toHaveCount(1);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toHaveCount(0);
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-015 | AC-1, AC-2 | REQ-001, REQ-002, REQ-003, REQ-004, REQ-005 | E2E | CRITICAL | Smoke
  // ============================================================================
  test('TC-015 End-to-end confirmed delete flow — delete button visible, dialog shown, entry removed, reload safe', async ({ page }) => {
    // TC-015 | AC-1, AC-2 | REQ-001, REQ-002, REQ-003, REQ-004, REQ-005
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    // Step 1: Delete button is present and enabled
    await expect(cardA.locator('.delete-btn')).toBeVisible();
    await expect(cardA.locator('.delete-btn')).toBeEnabled();

    // Step 2: Dialog is triggered with the correct message; accept it
    let dialogMessage = '';
    page.once('dialog', dialog => {
      dialogMessage = dialog.message();
      dialog.accept();
    });
    await cardA.locator('.delete-btn').click();
    expect(dialogMessage).toBe('Delete this release note?');

    // Step 3: Entry removed from UI immediately
    await expect(page.locator('.release-card')).toHaveCount(1);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toHaveCount(0);

    // Step 4: Entry removed from localStorage
    const remaining = await getReleases(page);
    expect(remaining).toHaveLength(1);
    expect(remaining[0].id).toBe('r-entry-b');

    // Step 5: Deletion persists after page reload
    await page.reload();
    await expect(page.locator('.release-card')).toHaveCount(1);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toHaveCount(0);
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-016 | AC-3 | REQ-006 | E2E | HIGH
  // ============================================================================
  test('TC-016 End-to-end cancelled delete flow — no changes occur in UI, localStorage, or after page reload', async ({ page }) => {
    // TC-016 | AC-3 | REQ-006
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    // Dismiss the confirmation dialog (cancel)
    page.once('dialog', dialog => dialog.dismiss());
    await page.locator('.delete-btn').first().click();

    // UI must remain unchanged
    await expect(page.locator('.release-card')).toHaveCount(2);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toBeVisible();
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();

    // localStorage must remain unchanged
    const releases = await getReleases(page);
    expect(releases).toHaveLength(2);
    expect(releases.find(r => r.id === 'r-entry-a')).toBeDefined();
    expect(releases.find(r => r.id === 'r-entry-b')).toBeDefined();

    // Verify no changes after page reload either
    await page.reload();
    await expect(page.locator('.release-card')).toHaveCount(2);
    await expect(
      page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    ).toBeVisible();
    await expect(
      page.locator('.product-version', { hasText: 'Auth Service - v1.5.0' }),
    ).toBeVisible();
  });

  // ============================================================================
  // TC-017 | AC-1 | REQ-001, REQ-002 | Smoke | CRITICAL | Smoke
  // ============================================================================
  test('TC-017 Smoke — Delete button is present and clicking it triggers a confirmation dialog', async ({ page }) => {
    // TC-017 | AC-1 | REQ-001, REQ-002
    await seedReleases(page, [RELEASE_A]);

    // Delete button must exist and be actionable
    const deleteBtn = page.locator('.delete-btn').first();
    await expect(deleteBtn).toBeVisible();
    await expect(deleteBtn).toBeEnabled();

    // Clicking must trigger a browser dialog
    let dialogShown = false;
    page.once('dialog', dialog => {
      dialogShown = true;
      dialog.dismiss(); // dismiss to avoid side-effects on other assertions
    });
    await deleteBtn.click();

    expect(dialogShown).toBe(true);
  });

  // ============================================================================
  // TC-018 | AC-2 | REQ-004 | Integration | HIGH
  // ============================================================================
  test('TC-018 Integration — deleteRelease() writes correct filtered array to localStorage, persists across reload', async ({ page }) => {
    // TC-018 | AC-2 | REQ-004
    await seedReleases(page, [RELEASE_A, RELEASE_B]);

    const cardA = page.locator('.release-card').filter({
      has: page.locator('.product-version', { hasText: 'Billing API - v2.0.0' }),
    });

    page.once('dialog', dialog => dialog.accept());
    await cardA.locator('.delete-btn').click();

    // localStorage must hold exactly the surviving entry with all fields intact
    const remaining = await getReleases(page);
    expect(remaining).toHaveLength(1);
    expect(remaining[0].id).toBe('r-entry-b');
    expect(remaining[0].product).toBe('Auth Service');
    expect(remaining[0].version).toBe('v1.5.0');
    expect(remaining[0].teamName).toBe('Identity Team');
    expect(remaining[0].title).toBe('Auth Service v1.5.0');
    expect(remaining[0].description).toBe('Security improvements');
    expect(remaining[0].releaseDate).toBe('2026-01-20');
    expect(remaining[0].isBreaking).toBe(false);

    // Reload and confirm the filtered array is durable
    await page.reload();
    const afterReload = await getReleases(page);
    expect(afterReload).toHaveLength(1);
    expect(afterReload[0].id).toBe('r-entry-b');
  });
});
