import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { TestDataManager } from '../../utils/TestDataManager.js';
import { TestHelpers } from '../../utils/TestHelpers.js';

const testDataManager = new TestDataManager();

test.describe('Inventory Page Functionality', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    
    // Login before each test
    await loginPage.navigateToLogin();
    const user = testDataManager.getUser('standard');
    await loginPage.login(user.username, user.password);
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should display all inventory items @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Verifying inventory items display');
    
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    
    const itemsCount = await inventoryPage.getInventoryItemsCount();
    expect(itemsCount).toBeGreaterThan(0);
    expect(itemsCount).toBe(6); // SauceDemo has 6 items
    
    await TestHelpers.logTestStep(`Found ${itemsCount} inventory items`);
  });

  test('should add item to cart successfully @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Testing add to cart functionality');
    
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe('1');
    
    await TestHelpers.logTestStep('Item added to cart successfully');
  });

  test('should remove item from cart successfully @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing remove from cart functionality');
    
    // First add an item
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    let cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe('1');
    
    // Then remove it
    await inventoryPage.removeItemFromCart('sauce-labs-backpack');
    cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe('0');
    
    await TestHelpers.logTestStep('Item removed from cart successfully');
  });

  test('should sort products by name A-Z @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing product sorting by name A-Z');
    
    await inventoryPage.sortProducts('az');
    const productNames = await inventoryPage.getProductNames();
    
    const sortedNames = [...productNames].sort();
    expect(productNames).toEqual(sortedNames);
    
    await TestHelpers.logTestStep('Products sorted correctly by name A-Z');
  });

  test('should sort products by name Z-A @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing product sorting by name Z-A');
    
    await inventoryPage.sortProducts('za');
    const productNames = await inventoryPage.getProductNames();
    
    const sortedNames = [...productNames].sort().reverse();
    expect(productNames).toEqual(sortedNames);
    
    await TestHelpers.logTestStep('Products sorted correctly by name Z-A');
  });

  test('should sort products by price low to high @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing product sorting by price low to high');
    
    await inventoryPage.sortProducts('lohi');
    const productPrices = await inventoryPage.getProductPrices();
    
    const sortedPrices = [...productPrices].sort((a, b) => a - b);
    expect(productPrices).toEqual(sortedPrices);
    
    await TestHelpers.logTestStep('Products sorted correctly by price low to high');
  });

  test('should logout successfully @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Testing logout functionality');
    
    await inventoryPage.logout();
    
    await expect(page).toHaveURL(/.*index.html/);
    expect(await loginPage.isLoginPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Logout completed successfully');
  });

  test('should add multiple items to cart @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing multiple items addition to cart');
    
    const items = ['sauce-labs-backpack', 'sauce-labs-bike-light', 'sauce-labs-bolt-t-shirt'];
    
    for (const item of items) {
      await inventoryPage.addItemToCart(item);
    }
    
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(items.length.toString());
    
    await TestHelpers.logTestStep(`Added ${items.length} items to cart successfully`);
  });
});