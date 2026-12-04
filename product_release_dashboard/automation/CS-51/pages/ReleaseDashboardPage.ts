import { type Page, type Locator } from '@playwright/test';

/** Absolute file:// URL for the dashboard under test */
export const DASHBOARD_URL =
  'file:///C:/Users/DipakMandlik/Desktop/AgenticAI/Final_implementation/AgenticAI/product_release_dashboard/index.html';

/** LocalStorage key used by the application (script.js line 1) */
export const STORAGE_KEY = 'releaseNotesDashboard.releases';

export interface ReleaseData {
  id?: string;
  product: string;
  version: string;
  teamName?: string | null | number;
  title: string;
  description: string;
  releaseDate: string;
  isBreaking?: boolean;
}

/**
 * Page Object Model for the Product Release Dashboard.
 * All selector knowledge lives here — test bodies must not use raw selectors.
 */
export class ReleaseDashboardPage {
  readonly page: Page;

  // Form fields
  readonly productInput: Locator;
  readonly versionInput: Locator;
  readonly teamNameInput: Locator;
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly releaseDateInput: Locator;
  readonly breakingCheckbox: Locator;

  // Form actions
  readonly submitButton: Locator;
  readonly cancelEditButton: Locator;

  // Error display
  readonly teamNameError: Locator;

  // List area
  readonly releaseList: Locator;

  // Filters
  readonly searchFilter: Locator;
  readonly productFilter: Locator;
  readonly breakingFilter: Locator;

  // Transfer / export
  readonly exportCsvButton: Locator;
  readonly importJsonButton: Locator;
  readonly transferStatus: Locator;

  constructor(page: Page) {
    this.page = page;

    this.productInput = page.locator('#product');
    this.versionInput = page.locator('#version');
    this.teamNameInput = page.locator('#teamName');
    this.titleInput = page.locator('#title');
    this.descriptionInput = page.locator('#description');
    this.releaseDateInput = page.locator('#releaseDate');
    this.breakingCheckbox = page.locator('#breaking');

    this.submitButton = page.locator('#submit-button');
    this.cancelEditButton = page.locator('#cancel-edit-button');

    this.teamNameError = page.locator('#team-name-error');

    this.releaseList = page.locator('#release-list');

    this.searchFilter = page.locator('#search-filter');
    this.productFilter = page.locator('#product-filter');
    this.breakingFilter = page.locator('#breaking-filter');

    this.exportCsvButton = page.locator('#export-csv-button');
    this.importJsonButton = page.locator('#import-json-button');
    this.transferStatus = page.locator('#transfer-status');
  }

  /** Navigate to the dashboard and wait for the release list to be present */
  async goto() {
    await this.page.goto(DASHBOARD_URL);
    await this.releaseList.waitFor({ state: 'attached' });
  }

  /**
   * Inject releases directly into LocalStorage and reload the page.
   * Use this instead of filling the form for setup that requires
   * specific teamName values (undefined, null, 0, etc.) that the form
   * cannot produce.
   */
  async injectReleasesAndReload(releases: ReleaseData[]) {
    await this.page.evaluate(
      ({ key, data }) => {
        localStorage.setItem(key, JSON.stringify(data));
      },
      { key: STORAGE_KEY, data: releases }
    );
    await this.page.reload();
    await this.releaseList.waitFor({ state: 'attached' });
  }

  /** Clear LocalStorage so each test starts with a clean slate */
  async clearStorage() {
    await this.page.evaluate((key) => {
      localStorage.removeItem(key);
    }, STORAGE_KEY);
  }

  /**
   * Fill the create/edit form and submit it.
   * teamName is optional — leave undefined to submit with an empty field.
   */
  async fillAndSubmitForm(data: {
    product: string;
    version: string;
    teamName?: string;
    title: string;
    description: string;
    releaseDate: string;
    isBreaking?: boolean;
  }) {
    await this.productInput.fill(data.product);
    await this.versionInput.fill(data.version);

    if (data.teamName !== undefined) {
      await this.teamNameInput.fill(data.teamName);
    } else {
      await this.teamNameInput.fill('');
    }

    await this.titleInput.fill(data.title);
    await this.descriptionInput.fill(data.description);
    await this.releaseDateInput.fill(data.releaseDate);

    if (data.isBreaking) {
      await this.breakingCheckbox.check();
    } else {
      await this.breakingCheckbox.uncheck();
    }

    await this.submitButton.click();
  }

  /** Return all rendered release cards */
  cards() {
    return this.releaseList.locator('.release-card');
  }

  /** Return the nth card (0-indexed) */
  nthCard(index: number) {
    return this.cards().nth(index);
  }

  /** Return the .release-team element of the nth card */
  teamLabelOnCard(index: number) {
    return this.nthCard(index).locator('.release-team');
  }

  /** Return the .release-team locator on a specific card locator */
  teamLabelOn(card: Locator) {
    return card.locator('.release-team');
  }

  /** Find a card by its title text */
  cardByTitle(title: string) {
    return this.cards().filter({ has: this.page.locator('.release-title', { hasText: title }) });
  }

  /** Click Edit on a card found by title */
  async clickEditOnCard(title: string) {
    const card = this.cardByTitle(title);
    await card.locator('.edit-btn').click();
  }

  /** Click Delete on a card found by title, confirming the dialog */
  async clickDeleteOnCard(title: string) {
    this.page.once('dialog', (dialog) => dialog.accept());
    const card = this.cardByTitle(title);
    await card.locator('.delete-btn').click();
  }

  /** Get the text content of the .product-version element on the nth card */
  async productVersionText(index: number) {
    return this.nthCard(index).locator('.product-version').textContent();
  }

  /** Get the badge text on the nth card */
  async badgeText(index: number) {
    return this.nthCard(index).locator('.badge').textContent();
  }

  /** Return true if the empty-state paragraph is visible */
  async isEmptyStateVisible() {
    const empty = this.releaseList.locator('.empty-state');
    return empty.isVisible();
  }
}
