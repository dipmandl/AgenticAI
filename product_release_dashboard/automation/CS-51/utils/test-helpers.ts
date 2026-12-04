import { type Page } from '@playwright/test';
import { STORAGE_KEY, type ReleaseData } from '../pages/ReleaseDashboardPage';

/** Default minimal release fields — override what you need in tests */
export const DEFAULT_RELEASE: Omit<ReleaseData, 'teamName'> = {
  product: 'Test Product',
  version: 'v1.0.0',
  title: 'Test Release',
  description: 'A test release description.',
  releaseDate: '2026-01-15',
  isBreaking: false,
};

/**
 * Build a release object with sane defaults.
 * Pass only the fields you want to override.
 */
export function buildRelease(overrides: Partial<ReleaseData> & { title: string }): ReleaseData {
  return {
    id: `test-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ...DEFAULT_RELEASE,
    ...overrides,
  };
}

/**
 * Inject a release array into LocalStorage directly (bypasses form validation).
 * Does NOT reload — call page.reload() yourself if needed, or use
 * ReleaseDashboardPage.injectReleasesAndReload().
 */
export async function setLocalStorage(page: Page, releases: ReleaseData[]) {
  await page.evaluate(
    ({ key, data }) => {
      localStorage.setItem(key, JSON.stringify(data));
    },
    { key: STORAGE_KEY, data: releases }
  );
}

/**
 * Clear only the dashboard LocalStorage key.
 */
export async function clearLocalStorage(page: Page) {
  await page.evaluate((key) => {
    localStorage.removeItem(key);
  }, STORAGE_KEY);
}

/**
 * Read the current releases array from LocalStorage.
 * Returns an empty array if the key is absent or unparseable.
 */
export async function getLocalStorageReleases(page: Page): Promise<ReleaseData[]> {
  return page.evaluate((key) => {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, STORAGE_KEY);
}

/**
 * Wait for the release list to have at least `count` cards.
 * Useful after form submissions that trigger re-render.
 */
export async function waitForCardCount(page: Page, count: number, timeout = 5000) {
  await page.waitForFunction(
    ({ selector, expected }) => {
      const cards = document.querySelectorAll(selector);
      return cards.length >= expected;
    },
    { selector: '.release-card', expected: count },
    { timeout }
  );
}

/**
 * Trigger CSV export and capture the downloaded file content.
 * Returns the raw string content of the downloaded CSV.
 */
export async function exportAndCaptureCsv(page: Page): Promise<string> {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#export-csv-button').click(),
  ]);
  const stream = await download.createReadStream();
  return new Promise<string>((resolve, reject) => {
    const chunks: Buffer[] = [];
    stream.on('data', (chunk: Buffer) => chunks.push(chunk));
    stream.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')));
    stream.on('error', reject);
  });
}

/**
 * Parse a CSV string into a 2-D array of strings.
 * Handles double-quoted fields and escaped quotes ("").
 */
export function parseCsv(csv: string): string[][] {
  const rows: string[][] = [];
  for (const line of csv.trim().split('\n')) {
    const cols: string[] = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          cols.push(field);
          field = '';
        } else {
          field += ch;
        }
      }
    }
    cols.push(field);
    rows.push(cols);
  }
  return rows;
}
