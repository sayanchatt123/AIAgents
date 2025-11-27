# AIAgents - BDD Testing Framework with Page Object Model

A comprehensive Behavior-Driven Development (BDD) testing framework built with **Playwright**, **Cucumber**, and the **Page Object Model (POM)** pattern. This framework enables readable, maintainable, and scalable automated testing.

## 🎯 Key Features

✅ **BDD Framework**: Human-readable Gherkin syntax for test scenarios  
✅ **Page Object Model**: Organized page classes with locators and user methods  
✅ **Playwright**: Powerful browser automation with cross-browser support  
✅ **Type-Safe**: Full TypeScript support with strict type checking  
✅ **Modular Design**: Easy to extend with new pages and step definitions  
✅ **Comprehensive Reporting**: HTML and JSON test reports  
✅ **Debug Support**: Built-in debugging and trace collection  

## 📁 Project Structure

```
.
├── features/                          # BDD Feature files (Gherkin)
│   ├── login.feature
│   ├── shopping.feature
│   └── browse-products.feature
├── src/
│   ├── pages/                         # Page Object Model classes
│   │   ├── BasePage.ts                # Base class with common methods
│   │   ├── LoginPage.ts               # Login page object
│   │   ├── ProductsPage.ts            # Products page object
│   │   ├── CartPage.ts                # Shopping cart page object
│   │   └── ExamplePage.ts             # Template for new pages
│   └── utils/
│       └── fixture.ts                 # Browser and page fixtures
├── step-definitions/
│   └── common.steps.ts                # Step definitions mapping Gherkin to code
├── tests/                             # Legacy test files (reference)
├── cucumber.js                        # Cucumber configuration
├── tsconfig.json                      # TypeScript configuration
├── playwright.config.ts               # Playwright configuration
├── package.json                       # Project dependencies
├── BDD_FRAMEWORK_GUIDE.md             # Detailed framework documentation
└── ADD_NEW_TESTS_GUIDE.md             # Guide for adding new tests
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Verify setup
npm test
```

### Run Tests

```bash
# Run all tests
npm test

# Run with browser visible
npm run test:headed

# Debug mode
npm run test:debug

# View HTML report
npm run open:report
```

## 📚 Documentation

- **[BDD Framework Guide](./BDD_FRAMEWORK_GUIDE.md)** - Comprehensive framework documentation
- **[Add New Tests Guide](./ADD_NEW_TESTS_GUIDE.md)** - How to create new page objects and tests

## 🏗️ Architecture

### Page Object Model Pattern

Each page has a dedicated class that:
- Stores all locators for that page
- Provides user-focused methods (e.g., `addProductToCart()`)
- Inherits common methods from `BasePage`

**Example:**
```typescript
export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  
  async login(username: string, password: string): Promise<void> {
    await this.fillField(this.usernameInput, username);
    await this.fillField(this.passwordInput, password);
  }
}
```

### Behavior-Driven Development with Cucumber

Tests are written in human-readable Gherkin syntax:
```gherkin
Feature: Shopping Cart Management
  Scenario: Add iPhone X to cart
    Given I navigate to the login page
    When I enter username "rahulshettyacademy"
    And I enter password "learning"
    Then I should be redirected to the products page
```

Step definitions connect Gherkin to page objects:
```typescript
When('I enter username {string}', async function(username: string) {
  await loginPage.fillField(usernameInput, username);
});
```

## 📝 Test Scenarios Included

### Login Feature
- ✅ Successful login with valid credentials

### Shopping Feature
- ✅ Complete checkout workflow (login → add product → verify cart)

### Browse Products Feature
- ✅ Products page verification after login

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `cucumber.js` | Cucumber test runner configuration |
| `tsconfig.json` | TypeScript compiler settings |
| `playwright.config.ts` | Playwright browser configuration |
| `package.json` | Project dependencies and scripts |

## 📊 Available Commands

```bash
npm test                    # Run all tests with Cucumber
npm run test:headed        # Run with visible browser
npm run test:debug         # Run in debug mode
npm run test:ui            # Playwright UI mode
npm run test:report        # Show Playwright report
npm run open:report        # Open HTML report in browser
```

## ✨ Best Practices

1. **Keep Pages Focused**: Each page class handles one page only
2. **Use Descriptive Names**: Method names should describe user actions
3. **Leverage BasePage**: Reuse common methods instead of duplicating
4. **Simple Gherkin Steps**: Keep steps readable and independent
5. **Modular Step Definitions**: Each step should map to one action
6. **Handle Waits Properly**: Use explicit waits instead of hard sleeps
7. **Data-Driven Tests**: Use Scenario Outline for multiple data sets

## 🛠️ Adding New Tests

### Quick Steps

1. **Create Feature File** in `features/your-feature.feature`
2. **Create Page Object** in `src/pages/YourPage.ts`
3. **Add Step Definitions** in `step-definitions/common.steps.ts`
4. **Run Tests**: `npm test`

For detailed instructions, see [ADD_NEW_TESTS_GUIDE.md](./ADD_NEW_TESTS_GUIDE.md)

## 🐛 Troubleshooting

### Tests not found
```bash
# Ensure feature files are in features/ directory
# Check cucumber.js configuration
npm test
```

### Module not found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### TypeScript errors
```bash
# Check tsconfig.json includes all paths
# Verify imports match file structure
npx tsc --noEmit
```

## 📖 Learning Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Guide](https://github.com/cucumber/cucumber-js)
- [Page Object Model Pattern](https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)

## 📦 Technology Stack

- **Playwright**: ^1.57.0 - Browser automation
- **Cucumber**: ^10.0.0 - BDD framework
- **TypeScript**: ^5.9.3 - Type-safe development
- **Node**: 16+ - JavaScript runtime

## 📄 Project Files

| File | Description |
|------|-------------|
| [BDD_FRAMEWORK_GUIDE.md](./BDD_FRAMEWORK_GUIDE.md) | Complete framework documentation |
| [ADD_NEW_TESTS_GUIDE.md](./ADD_NEW_TESTS_GUIDE.md) | Guide for extending tests |
| [src/pages/BasePage.ts](./src/pages/BasePage.ts) | Base page class |
| [step-definitions/common.steps.ts](./step-definitions/common.steps.ts) | All step definitions |

## 🤝 Contributing

When adding new features:
1. Follow the existing structure
2. Create feature files with clear scenarios
3. Use page objects for UI interactions
4. Add step definitions for new steps
5. Update documentation if needed

## 📝 License

ISC

---

**Version**: 1.0.0 BDD  
**Last Updated**: November 2025  
**Framework**: Playwright + Cucumber + Page Object Model

