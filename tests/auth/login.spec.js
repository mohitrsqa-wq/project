import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { TestDataManager } from '../../utils/TestDataManager.js';
import { TestHelpers } from '../../utils/TestHelpers.js';

const testDataManager = new TestDataManager();

test.describe('Login Functionality', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.navigateToLogin();
  });

  test('should login successfully with valid credentials @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Starting valid login test');
    
    const user = testDataManager.getUser('standard');
    await loginPage.login(user.username, user.password);
    
    await expect(page).toHaveURL(/.*inventory.html/);
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Valid login test completed successfully');
  });

  test('should show error for invalid credentials @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Starting invalid login test');
    
    const invalidUser = testDataManager.getUser('invalid');
    await loginPage.login(invalidUser.username, invalidUser.password);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username and password do not match');
    expect(await loginPage.isLoginPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Invalid login test completed successfully');
  });

  test('should show error for locked out user @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Starting locked user test');
    
    const lockedUser = testDataManager.getUser('locked');
    await loginPage.login(lockedUser.username, lockedUser.password);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Sorry, this user has been locked out');
    expect(await loginPage.isLoginPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Locked user test completed successfully');
  });

  test('should show error for empty username @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Starting empty username test');
    
    await loginPage.login('', 'secret_sauce');
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Username is required');
    
    await TestHelpers.logTestStep('Empty username test completed successfully');
  });

  test('should show error for empty password @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Starting empty password test');
    
    await loginPage.login('standard_user', '');
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Password is required');
    
    await TestHelpers.logTestStep('Empty password test completed successfully');
  });

  test('should clear login form successfully', async ({ page }) => {
    await TestHelpers.logTestStep('Starting form clearing test');
    
    await loginPage.fillInput(loginPage.usernameInput, 'test_user');
    await loginPage.fillInput(loginPage.passwordInput, 'test_password');
    
    await loginPage.clearLoginForm();
    
    expect(await loginPage.isUsernameFieldEmpty()).toBe(true);
    expect(await loginPage.isPasswordFieldEmpty()).toBe(true);
    
    await TestHelpers.logTestStep('Form clearing test completed successfully');
  });
});