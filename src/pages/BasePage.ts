import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Fill a text field
   * @param locator - The locator of the element
   * @param value - The value to fill
   */
  async fillField(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  /**
   * Click on an element
   * @param locator - The locator of the element
   */
  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Check a checkbox
   * @param locator - The locator of the checkbox
   */
  async checkCheckbox(locator: Locator): Promise<void> {
    await locator.check();
  }

  /**
   * Uncheck a checkbox
   * @param locator - The locator of the checkbox
   */
  async uncheckCheckbox(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  /**
   * Wait for an element to be visible
   * @param locator - The locator of the element
   * @param timeout - The timeout in milliseconds
   */
  async waitForElement(locator: Locator, timeout: number = 5000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for URL to match a pattern
   * @param urlPattern - The URL pattern to match
   * @param timeout - The timeout in milliseconds
   */
  async waitForURL(urlPattern: string, timeout: number = 15000): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Get text content of an element
   * @param locator - The locator of the element
   */
  async getElementText(locator: Locator): Promise<string | null> {
    return await locator.textContent();
  }

  /**
   * Verify element is visible
   * @param locator - The locator of the element
   */
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get current URL
   */
  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  /**
   * Wait for timeout
   * @param ms - Milliseconds to wait
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }
}
