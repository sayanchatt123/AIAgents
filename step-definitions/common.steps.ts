import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { chromium } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { CartPage } from '../src/pages/CartPage';

// Set default timeout for Cucumber steps (60 seconds)
setDefaultTimeout(60 * 1000);

let browser: Browser;
let context: BrowserContext;
let page: Page;
let loginPage: LoginPage;
let productsPage: ProductsPage;
let cartPage: CartPage;

// Store credentials for reuse across steps
let storedUsername: string = '';
let storedPassword: string = '';

/**
 * Hook to run before each scenario
 */
Before(async function() {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  
  // Initialize page objects
  loginPage = new LoginPage(page);
  productsPage = new ProductsPage(page);
  cartPage = new CartPage(page);
});

/**
 * Hook to run after each scenario
 */
After(async function() {
  if (page) await page.close();
  if (context) await context.close();
  if (browser) await browser.close();
});

// ============== Login Step Definitions ==============

/**
 * Navigate to login page
 */
Given('I navigate to the login page', async function() {
  await loginPage.navigateToLoginPage();
  const isLoaded = await loginPage.isLoginPageLoaded();
  expect(isLoaded).toBeTruthy();
});

/**
 * Enter username
 */
When('I enter username {string}', async function(username: string) {
  storedUsername = username;
  const usernameInput = page.locator('input[type="text"]').first();
  await loginPage.fillField(usernameInput, username);
});

/**
 * Enter password
 */
When('I enter password {string}', async function(password: string) {
  storedPassword = password;
  const passwordInput = page.locator('input[type="password"]');
  await loginPage.fillField(passwordInput, password);
});

/**
 * Accept terms and conditions
 */
When('I accept the terms and conditions', async function() {
  await loginPage.acceptTermsAndConditions();
});

/**
 * Click sign in button
 */
When('I click the sign in button', async function() {
  await loginPage.clickSignInButton();
});

/**
 * Verify redirect to products page
 */
Then('I should be redirected to the products page', async function() {
  await loginPage.waitForLoginSuccess();
  const currentUrl = await loginPage.getCurrentURL();
  expect(currentUrl).toContain('shop');
});

// ============== Products Step Definitions ==============

/**
 * Wait for products to load
 */
When('I wait for products to load', async function() {
  await productsPage.waitForProductsToLoad();
});

/**
 * Add product to cart
 */
When('I add {string} to the cart', async function(productName: string) {
  const added = await productsPage.addProductToCart(productName);
  expect(added).toBeTruthy();
});

/**
 * Verify cart update
 */
Then('the cart should be updated with {int} item', async function(count: number) {
  await productsPage.waitForCartUpdate(count);
});

/**
 * Verify products page is loaded
 */
Then('the products page should display products', async function() {
  const isLoaded = await productsPage.isProductsPageLoaded();
  expect(isLoaded).toBeTruthy();
  const productCount = await productsPage.getProductCount();
  expect(productCount).toBeGreaterThan(0);
});

// ============== Cart Step Definitions ==============

/**
 * Proceed to checkout
 */
When('I proceed to checkout', async function() {
  await productsPage.goToCheckout();
  await cartPage.waitForCartPageToLoad();
});

/**
 * Verify product in cart
 */
Then('I should see {string} in the cart', async function(productName: string) {
  const isInCart = await cartPage.isProductInCart(productName);
  expect(isInCart).toBeTruthy();
});

/**
 * Verify cart page is loaded
 */
Then('the cart page should be loaded', async function() {
  const isLoaded = await cartPage.isCartPageLoaded();
  expect(isLoaded).toBeTruthy();
});
