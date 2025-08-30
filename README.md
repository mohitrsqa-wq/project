# SauceDemo Playwright Test Automation Framework (ES Modules)

A modern, comprehensive test automation framework built with Playwright and JavaScript ES Modules, following industry best practices and implementing the Page Object Model pattern.

## 🚀 Features

- **Modern ES Modules**: Uses import/export syntax throughout
- **Playwright with JavaScript**: Fast, reliable web testing
- **Page Object Model**: Maintainable and scalable test architecture
- **Multi-Environment Support**: Dev, Staging, and Production configurations
- **Test Data Management**: Centralized JSON-based test data
- **CI/CD Integration**: GitHub Actions workflow for automated testing
- **Allure Reporting**: Rich, interactive test reports
- **Email Notifications**: Automated test result notifications
- **Cross-Browser Testing**: Chrome, Firefox, and Safari support
- **Mobile Testing**: Responsive design testing

## 📁 Project Structure

```
├── config/
│   ├── environments.js      # Environment configurations
│   └── test-data.json      # Test data for different scenarios
├── pages/
│   ├── BasePage.js         # Base page object with common methods
│   ├── LoginPage.js        # Login page object
│   ├── InventoryPage.js    # Inventory page object
│   ├── CartPage.js         # Shopping cart page object
│   └── CheckoutPage.js     # Checkout flow page object
├── tests/
│   ├── auth/               # Authentication tests
│   ├── inventory/          # Product inventory tests
│   ├── cart/              # Shopping cart tests
│   ├── checkout/          # Checkout process tests
│   ├── e2e/               # End-to-end journey tests
│   ├── setup/             # Test setup files
│   └── teardown/          # Test cleanup files
├── utils/
│   ├── TestDataManager.js  # Test data utilities
│   ├── EmailReporter.js    # Email reporting functionality
│   ├── TestHelpers.js      # Common test utilities
│   ├── Logger.js           # Logging utilities
│   ├── global-setup.js     # Global test setup
│   └── global-teardown.js  # Global test cleanup
└── .github/workflows/
    └── playwright-tests.yml # CI/CD workflow
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npm run install:browsers
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your specific configurations
```

## 🏃‍♂️ Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run only smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Run end-to-end tests
npm run test:e2e

# Debug tests
npm run test:debug
```

### Environment-Specific Testing

```bash
# Run tests against different environments
TEST_ENV=dev npm test
TEST_ENV=staging npm test
TEST_ENV=prod npm test
```

### Browser-Specific Testing

```bash
# Run tests on specific browsers
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=mobile-chrome
```

## 📊 Reporting

### HTML Reports
```bash
npm run report
```

### Allure Reports
```bash
npm run report:allure
```

### Email Reports
Configure email settings in `.env`:
```env
SEND_EMAIL_REPORTS=true
SMTP_HOST=smtp.gmail.com
SMTP_USER=your-email@example.com
SMTP_PASS=your-app-password
REPORT_RECIPIENTS=team@example.com
```

## 🔧 Configuration

### Environment Configuration
Edit `config/environments.js` to add or modify environment settings:

```javascript
export const config = {
  dev: {
    baseURL: 'https://www.saucedemo.com/v1/',
    timeout: 30000,
    retries: 1
  }
  // Add more environments
};
```

### Test Data Configuration
Modify `config/test-data.json` to update test data:

```json
{
  "users": {
    "newUser": {
      "username": "new_user",
      "password": "new_password"
    }
  }
}
```

## 🧪 Test Categories

### Test Tags
- `@smoke`: Critical functionality tests
- `@regression`: Comprehensive feature tests
- `@e2e`: End-to-end user journey tests
- `@performance`: Performance-related tests

### Running Specific Categories
```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
npx playwright test --grep @e2e
```

## 🚀 CI/CD Integration

The framework includes GitHub Actions workflow that:
- Runs tests on pull requests and pushes to main
- Executes tests across multiple browsers
- Generates and deploys Allure reports
- Sends email notifications
- Comments on PRs with test results

### GitHub Secrets Configuration
Add these secrets to your GitHub repository:
- `SMTP_HOST`: Email server host
- `SMTP_USER`: Email username
- `SMTP_PASS`: Email password
- `REPORT_RECIPIENTS`: Email recipients list

## 📈 Best Practices

1. **ES Modules**: Modern import/export syntax throughout
2. **Page Object Model**: Each page has its own class with encapsulated methods
3. **Test Data Management**: Centralized test data in JSON format
4. **Error Handling**: Comprehensive error handling and logging
5. **Retry Logic**: Automatic retries for flaky tests
6. **Screenshot on Failure**: Automatic screenshots and videos on test failures
7. **Parallel Execution**: Tests run in parallel for faster execution
8. **Cross-Browser Testing**: Consistent testing across multiple browsers

## 🐛 Debugging

### Debug Mode
```bash
npm run test:debug
```

### Trace Viewer
```bash
npx playwright show-trace trace.zip
```

### Screenshots and Videos
Failed tests automatically capture:
- Screenshots
- Page source
- Video recordings
- Network logs

## 📝 Contributing

1. Follow the Page Object Model pattern
2. Use ES Modules import/export syntax
3. Add appropriate test tags
4. Update test data in JSON format
5. Include proper error handling
6. Write descriptive test names
7. Add logging for important steps

## 🔗 Useful Links

- [Playwright Documentation](https://playwright.dev/)
- [Allure Reporting](https://docs.qameta.io/allure/)
- [SauceDemo Test Site](https://www.saucedemo.com/v1/)
- [ES Modules Guide](https://nodejs.org/api/esm.html)