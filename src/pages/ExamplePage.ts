import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Example Page Object
 * This template shows how to create a new page object for your application
 */
export class ExamplePage extends BasePage {
  // Define locators as private properties
  private readonly exampleButton: Locator;
  private readonly exampleInput: Locator;
  private readonly exampleHeader: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize all locators in the constructor
    // Use various Playwright selector strategies
    this.exampleButton = page.getByRole('button', { name: /Example/i });
    this.exampleInput = page.locator('input[placeholder="Enter example"]');
    this.exampleHeader = page.locator('h1:text-is("Example")');
  }

  /**
   * Example method to interact with the page
   * Always use methods from BasePage for common operations
   */
  async clickExampleButton(): Promise<void> {
    await this.clickElement(this.exampleButton);
  }

  /**
   * Example method with parameters
   */
  async enterExampleData(data: string): Promise<void> {
    await this.fillField(this.exampleInput, data);
  }

  /**
   * Example verification method
   */
  async isExampleHeaderVisible(): Promise<boolean> {
    return await this.isElementVisible(this.exampleHeader);
  }

  /**
   * Example of a complex user action combining multiple steps
   */
  async performCompleteExampleFlow(data: string): Promise<void> {
    await this.enterExampleData(data);
    await this.clickExampleButton();
    await this.wait(500); // Brief wait if needed
  }
}
