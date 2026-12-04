/**
 * CSV Export test cases — TC-037 through TC-042
 * Story: CS-51 — Display Team Name on Release Cards When Provided
 *
 * NOTE (file:// CORS): script.js uses only LocalStorage — no fetch/XHR — so
 * file:// protocol is safe for this suite. The Export CSV button uses
 * URL.createObjectURL + a synthetic <a> click for download — Playwright
 * captures this via page.waitForEvent('download').
 */

import { test, expect } from '@playwright/test';
import { ReleaseDashboardPage } from '../pages/ReleaseDashboardPage';
import { buildRelease, clearLocalStorage, exportAndCaptureCsv, parseCsv } from '../utils/test-helpers';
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
// TC-037
// ---------------------------------------------------------------------------
test('TC-037: CSV export includes the teamName column header', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC037 Header Check', teamName: 'Platform Team' }),
  ]);

  const csv = await exportAndCaptureCsv(page);
  const rows = parseCsv(csv);

  // Header row is the first row
  const headerRow = rows[0];
  expect(headerRow).toContain('teamName');
});

// ---------------------------------------------------------------------------
// TC-038
// ---------------------------------------------------------------------------
test('TC-038: CSV export outputs actual team name for releases with populated teamName', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC038 Platform Release', teamName: 'Platform Team' }),
  ]);

  const csv = await exportAndCaptureCsv(page);
  const rows = parseCsv(csv);

  // Header: product,version,teamName,title,description,releaseDate,isBreaking
  const headerRow = rows[0];
  const teamNameColIndex = headerRow.indexOf('teamName');
  expect(teamNameColIndex).toBeGreaterThanOrEqual(0);

  const dataRow = rows[1];
  expect(dataRow[teamNameColIndex]).toBe('Platform Team');
  // Must NOT be "Unknown" and must NOT be empty
  expect(dataRow[teamNameColIndex]).not.toBe('Unknown');
  expect(dataRow[teamNameColIndex]).not.toBe('');
});

// ---------------------------------------------------------------------------
// TC-039 — BREAKING CHANGE
// ---------------------------------------------------------------------------
test('TC-039: CSV export outputs empty string for releases without teamName — not "Unknown"', async ({ page }) => {
  /**
   * BREAKING CHANGE NOTE (TC-039):
   * This is a confirmed breaking change to downstream CSV consumers (Q-4).
   * Downstream systems previously received "Unknown" for releases without a teamName.
   * After the fix, they will receive "". This test verifies the CORRECT post-fix behavior.
   * See test plan Section 10 for integration risk details.
   */
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC039 No Team Release', teamName: '' }),
  ]);

  const csv = await exportAndCaptureCsv(page);
  const rows = parseCsv(csv);

  const headerRow = rows[0];
  const teamNameColIndex = headerRow.indexOf('teamName');
  expect(teamNameColIndex).toBeGreaterThanOrEqual(0);

  const dataRow = rows[1];
  // Must be empty string — NOT "Unknown"
  expect(dataRow[teamNameColIndex]).toBe('');
  expect(dataRow[teamNameColIndex]).not.toBe('Unknown');
});

// ---------------------------------------------------------------------------
// TC-040
// ---------------------------------------------------------------------------
test('TC-040: CSV export produces valid, well-formed CSV with proper escaping for teamName containing a comma', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC040 Comma Team', teamName: 'Team A, West' }),
  ]);

  const csv = await exportAndCaptureCsv(page);
  const rows = parseCsv(csv);

  const headerRow = rows[0];
  const teamNameColIndex = headerRow.indexOf('teamName');
  expect(teamNameColIndex).toBeGreaterThanOrEqual(0);

  const dataRow = rows[1];
  // After correct CSV escaping and parsing, the value should be restored faithfully
  expect(dataRow[teamNameColIndex]).toBe('Team A, West');

  // Verify the CSV has at least 2 rows (header + data)
  expect(rows.length).toBeGreaterThanOrEqual(2);
});

// ---------------------------------------------------------------------------
// TC-041
// ---------------------------------------------------------------------------
test('TC-041: CSV export filename includes the correct year-month timestamp', async ({ page }) => {
  const dashboard = new ReleaseDashboardPage(page);

  await dashboard.injectReleasesAndReload([
    buildRelease({ title: 'TC041 Timestamp Check', teamName: 'Team T' }),
  ]);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#export-csv-button').click(),
  ]);

  const filename = download.suggestedFilename();

  // Expected pattern: release-notes-YYYY-MM.csv
  const now = new Date();
  const year = String(now.getFullYear());
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const expectedStamp = `${year}-${month}`;

  expect(filename).toMatch(/^release-notes-\d{4}-\d{2}\.csv$/);
  expect(filename).toContain(expectedStamp);
});

// ---------------------------------------------------------------------------
// TC-042
// ---------------------------------------------------------------------------
test('TC-042: Exported CSV (with empty teamName) can be re-imported as JSON without errors', async ({ page }) => {
  /**
   * This test validates roundtrip fidelity:
   * 1. Export a release with empty teamName to CSV
   * 2. Convert to JSON and re-import
   * 3. The imported card must hide the team row
   *
   * Since the app only supports JSON import (not CSV import), we simulate
   * the roundtrip by constructing the equivalent JSON payload that a downstream
   * system would produce after consuming the CSV, then import that JSON.
   */
  const dashboard = new ReleaseDashboardPage(page);

  // Step 1: inject a release with empty teamName and export
  await dashboard.injectReleasesAndReload([
    {
      id: 'tc042-original',
      product: 'Roundtrip Product',
      version: 'v1.0.0',
      teamName: '',
      title: 'TC042 Roundtrip Release',
      description: 'Roundtrip test release.',
      releaseDate: '2026-06-01',
      isBreaking: false,
    },
  ]);

  // Step 2: Verify export CSV contains empty teamName (not "Unknown")
  const csv = await exportAndCaptureCsv(page);
  const rows = parseCsv(csv);
  const headerRow = rows[0];
  const teamNameColIndex = headerRow.indexOf('teamName');
  expect(rows[1][teamNameColIndex]).toBe('');

  // Step 3: Construct JSON equivalent of the exported CSV row (simulating a roundtrip consumer)
  const reimportData = JSON.stringify([
    {
      id: 'tc042-reimported',
      product: rows[1][headerRow.indexOf('product')],
      version: rows[1][headerRow.indexOf('version')],
      teamName: rows[1][teamNameColIndex], // empty string from CSV
      title: rows[1][headerRow.indexOf('title')],
      description: rows[1][headerRow.indexOf('description')],
      releaseDate: rows[1][headerRow.indexOf('releaseDate')],
      isBreaking: rows[1][headerRow.indexOf('isBreaking')] === 'yes',
    },
  ]);

  const tmpFile = path.join(os.tmpdir(), 'tc042-reimport.json');
  fs.writeFileSync(tmpFile, reimportData, 'utf-8');

  // Step 4: Import the JSON — accept the confirm dialog
  page.once('dialog', (dialog) => dialog.accept());
  const fileInput = page.locator('#import-json-file');
  await fileInput.setInputFiles(tmpFile);

  await page.waitForFunction(() =>
    (document.querySelector('#transfer-status') as HTMLElement)?.textContent?.includes('Imported')
  );

  // Step 5: The reimported card must hide the team row
  const card = dashboard.cardByTitle('TC042 Roundtrip Release');
  await expect(card).toHaveCount(1);
  await expect(dashboard.teamLabelOn(card.first())).not.toBeVisible();

  fs.unlinkSync(tmpFile);
});
