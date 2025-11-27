import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly cartTable: Locator;
  private readonly cartTableBody: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    // Locators for cart page elements
    this.cartTable = page.locator('table');
    this.cartTableBody = page.locator('table tbody');
    this.checkoutButton = page.getByRole('button', { name: /Checkout/i });
  }

  /**
   * Wait for cart page to load
   */
  async waitForCartPageToLoad(): Promise<void> {
    await this.page.waitForSelector('table tbody tr', { timeout: 10000 });
  }

  /**
   * Check if a product is in the cart by product name
   * @param productName - The name of the product to verify
   */
  async isProductInCart(productName: string): Promise<boolean> {
    try {
      const productRow = this.cartTableBody.locator('tr').filter({ hasText: new RegExp(productName, 'i') }).first();
      await productRow.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get cart items count
   */
  async getCartItemsCount(): Promise<number> {
    const rows = this.cartTableBody.locator('tr');
    return await rows.count();
  }

  /**
   * Get product row by name
   * @param productName - The name of the product
   */
  private getProductRow(productName: string): Locator {
    return this.cartTableBody.locator('tr').filter({ hasText: new RegExp(productName, 'i') }).first();
  }

  /**
   * Verify product details in cart
   * @param productName - The product name to verify
   */
  async verifyProductInCart(productName: string): Promise<boolean> {
    const productRow = this.getProductRow(productName);
    const isVisible = await this.isElementVisible(productRow);
    
    if (isVisible) {
      const rowText = await this.getElementText(productRow);
      return rowText ? rowText.toLowerCase().includes(productName.toLowerCase()) : false;
    }

    return false;
  }

  /**
   * Verify cart contains the heading with product name
   * @param productName - The product name to verify
   */
  async verifyProductHeadingInCart(productName: string): Promise<boolean> {
    try {
      const iPhoneXHeading = this.cartTableBody.getByRole('heading', { name: new RegExp(productName, 'i') });
      return await this.isElementVisible(iPhoneXHeading);
    } catch {
      return false;
    }
  }

  /**
   * Get all products in cart
   */
  async getAllProductsInCart(): Promise<string[]> {
    const rows = this.cartTableBody.locator('tr');
    const count = await rows.count();
    const products: string[] = [];

    for (let i = 0; i < count; i++) {
      const text = await rows.nth(i).textContent();
      if (text) {
        products.push(text.trim());
      }
    }

    return products;
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
  }

  /**
   * Verify cart page is loaded
   */
  async isCartPageLoaded(): Promise<boolean> {
    try {
      await this.page.waitForSelector('table tbody tr', { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
