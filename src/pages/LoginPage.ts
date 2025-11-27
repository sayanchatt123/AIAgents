import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly termsCheckbox: Locator;
  private readonly signInButton: Locator;
  private readonly loginPageTitle: Locator;

  constructor(page: Page) {
    super(page);
    // Locators for login page elements
    this.usernameInput = page.locator('input[type="text"]').first();
    this.passwordInput = page.locator('input[type="password"]');
    this.termsCheckbox = page.getByLabel(/I Agree to the terms and condition/i);
    this.signInButton = page.getByRole('button', { name: /Sign In/i });
    this.loginPageTitle = page.locator('h1'); // Adjust based on actual page structure
  }

  /**
   * Navigate to the login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigateTo('https://rahulshettyacademy.com/loginpagePractise/');
  }

  /**
   * Perform login with username and password
   * @param username - The username to login with
   * @param password - The password to login with
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
  }

  /**
   * Accept terms and conditions
   */
  async acceptTermsAndConditions(): Promise<void> {
    await this.checkCheckbox(this.termsCheckbox);
  }

  /**
   * Click the sign in button
   */
  async clickSignInButton(): Promise<void> {
    await this.clickElement(this.signInButton);
  }

  /**
   * Perform login with username and password
   * @param username - The username to login with
   * @param password - The password to login with
   */
  async performLogin(username: string, password: string): Promise<void> {
    await this.login(username, password);
    await this.acceptTermsAndConditions();
    await this.clickSignInButton();
  }

  /**
   * Wait for successful login redirect to shop page
   */
  async waitForLoginSuccess(): Promise<void> {
    await this.waitForURL('**/shop', 15000);
  }

  /**
   * Verify login page is loaded
   */
  async isLoginPageLoaded(): Promise<boolean> {
    return await this.isElementVisible(this.signInButton);
  }
}
