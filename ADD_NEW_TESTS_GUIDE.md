# Adding Custom Page Objects and Steps - Quick Guide

## Creating a New Page Object

### Step 1: Create the Page Class
Create a new file in `src/pages/` (e.g., `CheckoutPage.ts`):

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  // Define all locators as private properties
  private readonly shippingAddressInput: Locator;
  private readonly proceedButton: Locator;
  private readonly orderSummary: Locator;

  constructor(page: Page) {
    super(page);
    // Initialize locators with various selector strategies
    this.shippingAddressInput = page.locator('input[name="shippingAddress"]');
    this.proceedButton = page.getByRole('button', { name: /Proceed/i });
    this.orderSummary = page.locator('.order-summary');
  }

  // User interaction methods
  async enterShippingAddress(address: string): Promise<void> {
    await this.fillField(this.shippingAddressInput, address);
  }

  async clickProceed(): Promise<void> {
    await this.clickElement(this.proceedButton);
  }

  // Verification methods
  async isOrderSummaryVisible(): Promise<boolean> {
    return await this.isElementVisible(this.orderSummary);
  }
}
```

### Step 2: Add Feature File
Create `features/checkout.feature`:

```gherkin
Feature: Checkout Process
  Scenario: Complete checkout
    Given I am on the checkout page
    When I enter shipping address "123 Main St"
    And I click proceed
    Then I should see order summary
```

### Step 3: Update Step Definitions
Add to `step-definitions/common.steps.ts`:

```typescript
import { CheckoutPage } from '../src/pages/CheckoutPage';

let checkoutPage: CheckoutPage;

// In the Before hook, add:
// checkoutPage = new CheckoutPage(page);

Given('I am on the checkout page', async function() {
  await checkoutPage.navigateTo('https://example.com/checkout');
});

When('I enter shipping address {string}', async function(address: string) {
  await checkoutPage.enterShippingAddress(address);
});

When('I click proceed', async function() {
  await checkoutPage.clickProceed();
});

Then('I should see order summary', async function() {
  const isVisible = await checkoutPage.isOrderSummaryVisible();
  expect(isVisible).toBeTruthy();
});
```

## Locator Strategies

Choose the best selector for your element:

```typescript
// By role (recommended)
page.getByRole('button', { name: 'Submit' })

// By placeholder
page.getByPlaceholder('Enter name')

// By label
page.getByLabel('Username')

// By CSS selector
page.locator('input[type="text"]')

// By XPath
page.locator('//button[@id="submit"]')

// By text
page.getByText('Click me')

// By test ID
page.getByTestId('special-element')
```

## Best Practices for Page Objects

1. **Private Locators**: Keep all locators private, expose only methods
2. **Descriptive Names**: Use clear method names that describe the action
3. **Single Responsibility**: Each method should do one thing
4. **Inherit from BasePage**: Always extend BasePage for consistency
5. **Reuse BasePage Methods**: Use `fillField()`, `clickElement()`, etc.
6. **Handle Waits**: Use `waitForElement()` for better reliability

## Common BasePage Methods to Use

```typescript
// Navigation
await this.navigateTo(url);
await this.getCurrentURL();
await this.waitForURL(pattern);

// Interactions
await this.fillField(locator, value);
await this.clickElement(locator);
await this.checkCheckbox(locator);
await this.uncheckCheckbox(locator);

// Verification
await this.isElementVisible(locator);
await this.waitForElement(locator);
await this.getElementText(locator);

// Utilities
await this.wait(milliseconds);
```

## Writing Gherkin Steps

### Good Step Examples
```gherkin
Given I navigate to the login page
When I enter username "user123"
And I enter password "pass123"
Then I should see the dashboard
```

### Anti-patterns to Avoid
```gherkin
# Too specific - ties to implementation
When I click the button with id "submit123"

# Too vague - unclear what's happening
When I interact with the page

# Mixing Given/When/Then
When I login and verify I see dashboard
```

## Parameterized Steps

```typescript
// Gherkin
When('I add {int} items to cart', async function(quantity: number) {
  // quantity is automatically parsed as number
});

When('I search for {string}', async function(searchTerm: string) {
  // searchTerm is a string
});

// With pipe-delimited values
When('I select the following options', async function(dataTable) {
  const options = dataTable.raw();
  for (const [option] of options) {
    await page.click(`option:has-text("${option}")`);
  }
});
```

## Data-Driven Testing

```gherkin
# Use Scenario Outline for multiple data sets
Scenario Outline: Login with different users
  Given I navigate to the login page
  When I enter username "<username>"
  And I enter password "<password>"
  Then I should see "<message>"

  Examples:
    | username | password | message |
    | user1 | pass1 | Dashboard |
    | user2 | pass2 | Dashboard |
```

## Debugging Tests

### Enable Debug Mode
```bash
npm run test:debug
```

### Add Breakpoints
```typescript
await page.pause(); // Pauses execution in debug mode
```

### Get Page State
```typescript
const url = page.url();
const title = await page.title();
const content = await page.content();
```

### Take Screenshots
```typescript
async takeScreenshot(filename: string): Promise<void> {
  await this.page.screenshot({ path: `screenshots/${filename}.png` });
}
```

---

For more examples, check the existing page objects:
- [LoginPage.ts](../src/pages/LoginPage.ts)
- [ProductsPage.ts](../src/pages/ProductsPage.ts)
- [CartPage.ts](../src/pages/CartPage.ts)
