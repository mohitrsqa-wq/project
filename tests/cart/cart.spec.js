import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { TestDataManager } from '../../utils/TestDataManager.js';
import { TestHelpers } from '../../utils/TestHelpers.js';

const testDataManager = new TestDataManager();

test.describe('Shopping Cart Functionality', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    
    // Login and navigate to inventory
    await loginPage.navigateToLogin();
    const user = testDataManager.getUser('standard');
    await loginPage.login(user.username, user.password);
    await expect(page).toHaveURL(/.*inventory.html/);
  });

  test('should display cart page correctly @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Testing cart page display');
    
    await inventoryPage.openShoppingCart();
    
    expect(await cartPage.isCartPageDisplayed()).toBe(true);
    await expect(page).toHaveURL(/.*cart.html/);
    
    await TestHelpers.logTestStep('Cart page displayed correctly');
  });

  test('should show added items in cart @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Testing items display in cart');
    
    // Add items to cart
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.addItemToCart('sauce-labs-bike-light');
    
    // Navigate to cart
    await inventoryPage.openShoppingCart();
    
    const cartItems = await cartPage.getCartItems();
    expect(cartItems.length).toBe(2);
    
    const cartItemNames = await cartPage.getCartItemNames();
    expect(cartItemNames).toContain('Sauce Labs Backpack');
    expect(cartItemNames).toContain('Sauce Labs Bike Light');
    
    await TestHelpers.logTestStep('Items displayed correctly in cart');
  });

  test('should remove items from cart @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing item removal from cart');
    
    // Add item to cart
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openShoppingCart();
    
    // Verify item is in cart
    let cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(1);
    
    // Remove item from cart
    await cartPage.removeItemFromCart('sauce-labs-backpack');
    
    // Verify item is removed
    cartItemsCount = await cartPage.getCartItemsCount();
    expect(cartItemsCount).toBe(0);
    expect(await cartPage.isCartEmpty()).toBe(true);
    
    await TestHelpers.logTestStep('Item removed from cart successfully');
  });

  test('should continue shopping from cart @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing continue shopping functionality');
    
    await inventoryPage.openShoppingCart();
    await cartPage.continueShopping();
    
    await expect(page).toHaveURL(/.*inventory.html/);
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Continue shopping functionality working correctly');
  });

  test('should calculate total price correctly @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing total price calculation');
    
    // Add multiple items
    const items = [
      { name: 'sauce-labs-backpack', price: 29.99 },
      { name: 'sauce-labs-bike-light', price: 9.99 }
    ];
    
    for (const item of items) {
      await inventoryPage.addItemToCart(item.name);
    }
    
    await inventoryPage.openShoppingCart();
    
    const totalPrice = await cartPage.getTotalPrice();
    const expectedTotal = items.reduce((sum, item) => sum + item.price, 0);
    
    expect(totalPrice).toBeCloseTo(expectedTotal, 2);
    
    await TestHelpers.logTestStep(`Total price calculated correctly: $${totalPrice}`);
  });

  test('should proceed to checkout from cart @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Testing checkout navigation from cart');
    
    // Add item to cart
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openShoppingCart();
    
    // Proceed to checkout
    await cartPage.proceedToCheckout();
    
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    
    await TestHelpers.logTestStep('Successfully navigated to checkout');
  });
});