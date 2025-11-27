import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private readonly productCards: Locator;
  private readonly checkoutLink: Locator;

  constructor(page: Page) {
    super(page);
    // Locators for products page elements
    this.productCards = page.locator('div.card');
    this.checkoutLink = page.locator('a').filter({ hasText: /Checkout/i });
  }

  /**
   * Wait for products to load on the page
   */
  async waitForProductsToLoad(): Promise<void> {
    await this.page.waitForSelector('h4.card-title', { timeout: 10000 });
  }

  /**
   * Get count of product cards
   */
  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Find a product by name
   * @param productName - The name of the product to find
   */
  private async findProductCard(productName: string): Promise<Locator | null> {
    const cardCount = await this.getProductCount();

    for (let i = 0; i < cardCount; i++) {
      const card = this.productCards.nth(i);
      const cardText = await card.textContent();

      if (cardText && cardText.toLowerCase().includes(productName.toLowerCase())) {
        return card;
      }
    }

    return null;
  }

  /**
   * Add a product to cart by product name
   * @param productName - The name of the product to add
   */
  async addProductToCart(productName: string): Promise<boolean> {
    await this.waitForProductsToLoad();
    
    const productCard = await this.findProductCard(productName);

    if (productCard) {
      await productCard.getByRole('button', { name: /Add/i }).click();
      return true;
    }

    return false;
  }

  /**
   * Wait for checkout link to be updated with cart count
   * @param count - The expected cart count
   */
  async waitForCartUpdate(count: number = 1): Promise<void> {
    await this.page.waitForSelector(`text=/Checkout.*\\(\\s*${count}\\s*\\)/i`, { timeout: 5000 });
  }

  /**
   * Navigate to checkout page
   */
  async goToCheckout(): Promise<void> {
    const checkoutWithItem = this.page.locator('a').filter({ hasText: /Checkout/i }).filter({ hasText: /1/ });
    await checkoutWithItem.click();
  }

  /**
   * Verify products page is loaded
   */
  async isProductsPageLoaded(): Promise<boolean> {
    try {
      await this.page.waitForSelector('h4.card-title', { timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
