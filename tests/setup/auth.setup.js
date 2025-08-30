import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { TestDataManager } from '../../utils/TestDataManager.js';

const authFile = 'playwright/.auth/user.json';
const testDataManager = new TestDataManager();

setup('authenticate', async ({ page }) => {
  console.log('🔐 Setting up authentication...');
  
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  
  const user = testDataManager.getUser('standard');
  await loginPage.login(user.username, user.password);
  
  // Wait for successful login
  await expect(page).toHaveURL(/.*inventory.html/);
  
  // Save signed-in state
  await page.context().storageState({ path: authFile });
  
  console.log('✅ Authentication setup completed');
});