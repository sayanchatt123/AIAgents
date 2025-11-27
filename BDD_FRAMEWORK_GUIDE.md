# BDD Testing Framework with Playwright and Cucumber

This project has been transformed into a **Behavior-Driven Development (BDD)** testing framework using **Playwright** and **Cucumber**, combined with the **Page Object Model (POM)** design pattern.

## Project Structure

```
├── src/
│   ├── pages/
│   │   ├── BasePage.ts         # Base page class with common methods
│   │   ├── LoginPage.ts        # Login page object
│   │   ├── ProductsPage.ts     # Products page object
│   │   └── CartPage.ts         # Shopping cart page object
│   └── utils/
│       └── fixture.ts          # Browser and page fixtures
├── features/
│   ├── login.feature           # Login feature scenarios
│   ├── shopping.feature        # Shopping cart feature scenarios
│   └── browse-products.feature # Browse products feature scenarios
├── step-definitions/
│   └── common.steps.ts         # Step definitions for all features
├── cucumber.js                 # Cucumber configuration
└── package.json               # Project dependencies
```

## Key Concepts

### Page Object Model (POM)

The Page Object Model is a design pattern that stores locators and methods for a specific page in a dedicated class. This approach:

- **Improves Maintainability**: All page-specific code is in one place
- **Reduces Code Duplication**: Common methods are reused across steps
- **Enhances Readability**: Test steps are more intuitive and human-readable

#### Base Page Class
The `BasePage.ts` class provides common methods used across all pages:
- `navigateTo(url)` - Navigate to a URL
- `fillField(locator, value)` - Fill a text input
- `clickElement(locator)` - Click an element
- `checkCheckbox(locator)` - Check a checkbox
- `waitForElement(locator)` - Wait for element visibility
- `isElementVisible(locator)` - Verify element is visible
- And many more utility methods

#### Specific Page Classes
Each page has its own class inheriting from `BasePage`:

**LoginPage.ts**
- Locators: `usernameInput`, `passwordInput`, `termsCheckbox`, `signInButton`
- Methods: `login()`, `acceptTermsAndConditions()`, `clickSignInButton()`, `performLogin()`, `waitForLoginSuccess()`

**ProductsPage.ts**
- Locators: `productCards`, `checkoutLink`
- Methods: `addProductToCart()`, `waitForCartUpdate()`, `goToCheckout()`, `getProductCount()`

**CartPage.ts**
- Locators: `cartTable`, `cartTableBody`, `checkoutButton`
- Methods: `isProductInCart()`, `getCartItemsCount()`, `verifyProductInCart()`, `proceedToCheckout()`

### BDD with Cucumber

**Gherkin** is a plain-English syntax used to write test scenarios. Each scenario consists of steps:
- **Given**: Setup the initial state
- **When**: Perform an action
- **Then**: Verify the expected outcome

Example from `shopping.feature`:
```gherkin
Scenario: Add iPhone X to cart and verify checkout
  Given I navigate to the login page
  When I enter username "rahulshettyacademy"
  And I enter password "learning"
  And I accept the terms and conditions
  And I click the sign in button
  Then I should be redirected to the products page
```

### Step Definitions

Step definitions in `common.steps.ts` connect Gherkin steps to actual code execution. Each step definition:
1. Maps to a specific Gherkin step
2. Uses page objects to interact with the application
3. Performs assertions to verify expected behavior

Example:
```typescript
When('I add {string} to the cart', async function(productName: string) {
  const added = await productsPage.addProductToCart(productName);
  expect(added).toBeTruthy();
});
```

## Setup and Installation

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```
   This installs:
   - `@playwright/test` - Browser automation library
   - `@cucumber/cucumber` - BDD framework
   - `ts-node` - TypeScript execution
   - `typescript` - TypeScript compiler

2. **Verify Installation**
   ```bash
   npm list @cucumber/cucumber
   npm list @playwright/test
   ```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Feature
```bash
npx cucumber-js features/login.feature
```

### Run with Debug Mode
```bash
npm run test:debug
```

### View Reports
After tests complete, view the HTML report:
```bash
npm run open:report
```

## Writing New Tests

### Step 1: Create a Feature File
Create a `.feature` file in the `features/` directory using Gherkin syntax:
```gherkin
Feature: My New Feature
  As a user
  I want to do something
  So that I can achieve a goal

  Scenario: My Test Scenario
    Given I navigate to a page
    When I perform an action
    Then I should see a result
```

### Step 2: Create/Update Page Object
Add locators and methods to the appropriate page class in `src/pages/`:
```typescript
private readonly myElement: Locator;

async myMethod(): Promise<void> {
  await this.clickElement(this.myElement);
}
```

### Step 3: Implement Step Definitions
Add corresponding step definitions in `step-definitions/common.steps.ts`:
```typescript
When('I do something', async function() {
  await myPage.myMethod();
});
```

## Test Scenarios Included

### 1. Login Feature (`login.feature`)
- Tests successful user login with valid credentials
- Verifies redirect to products page

### 2. Shopping Feature (`shopping.feature`)
- Complete end-to-end shopping workflow
- Login → Browse Products → Add to Cart → Checkout

### 3. Browse Products Feature (`browse-products.feature`)
- Verifies products page displays after login
- Validates product count and visibility

## Best Practices

1. **Separate Concerns**: Keep page objects for UI interactions, step definitions for behavior mapping
2. **Use Meaningful Names**: Page methods should describe what they do (e.g., `addProductToCart`)
3. **Avoid Hard Coding**: Use data files or parameters for test data
4. **Handle Waits Properly**: Use explicit waits instead of hard sleeps
5. **Keep Features Simple**: Each feature should test one user journey
6. **Reuse Methods**: Create utility methods in BasePage for common operations
7. **Use Data-Driven Tests**: Parameterize tests for multiple data sets

## Configuration Files

### cucumber.js
Configures Cucumber test runner:
- Requires step definitions from `step-definitions/`
- Uses TypeScript via `ts-node`
- Generates HTML and JSON reports
- Sets parallel execution to 2

### tsconfig.json
TypeScript compiler configuration:
- Target: ES2022
- Module: CommonJS
- Includes paths for all source files

### playwright.config.ts
Playwright browser configuration:
- Screenshots on failure
- Video recording on failure
- HTML reports
- Trace collection for debugging

## Package.json Scripts

```json
{
  "test": "cucumber-js",                    // Run all tests
  "test:headed": "cucumber-js ...",         // Run with browser visible
  "test:debug": "cucumber-js ...",          // Run in debug mode
  "test:report": "playwright show-report",  // View Playwright report
  "open:report": "start chrome ..."         // Open HTML report
}
```

## Troubleshooting

### Tests Not Found
- Ensure feature files are in the `features/` directory
- Check that step definitions are in `step-definitions/` directory
- Verify `cucumber.js` configuration points to correct paths

### Module Not Found Errors
```bash
npm install
```

### TypeScript Compilation Issues
- Check `tsconfig.json` includes all necessary paths
- Ensure import statements match file structure

### Tests Timing Out
- Increase timeout in step definitions if needed
- Check application is running and accessible
- Verify network connectivity

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [Page Object Model Pattern](https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)

## Contributing

When adding new tests:
1. Follow the existing folder structure
2. Use meaningful names for features and steps
3. Create page objects for new pages
4. Document complex scenarios with comments
5. Ensure all tests pass before committing

---

**Framework Version**: 1.0.0  
**Last Updated**: November 2025
