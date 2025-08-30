import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { TestDataManager } from '../../utils/TestDataManager.js';
import { TestHelpers } from '../../utils/TestHelpers.js';

const testDataManager = new TestDataManager();

test.describe('End-to-End User Journey', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test('should complete full shopping journey @e2e @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Starting complete shopping journey');
    
    // Step 1: Login
    await loginPage.navigateToLogin();
    const user = testDataManager.getUser('standard');
    await loginPage.login(user.username, user.password);
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    
    // Step 2: Add products to cart
    const productsToAdd = ['sauce-labs-backpack', 'sauce-labs-bike-light'];
    for (const product of productsToAdd) {
      await inventoryPage.addItemToCart(product);
    }
    
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(productsToAdd.length.toString());
    
    // Step 3: Review cart
    await inventoryPage.openShoppingCart();
    expect(await cartPage.isCartPageDisplayed()).toBe(true);
    
    const cartItems = await cartPage.getCartItemsCount();
    expect(cartItems).toBe(productsToAdd.length);
    
    // Step 4: Checkout process
    await cartPage.proceedToCheckout();
    
    const customer = testDataManager.getCheckoutData('validCustomer');
    await checkoutPage.fillCheckoutInformation(
      customer.firstName,
      customer.lastName, 
      customer.zipCode
    );
    await checkoutPage.continueToStepTwo();
    
    // Step 5: Review and finish order
    expect(await checkoutPage.isCheckoutStepTwoDisplayed()).toBe(true);
    
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();
    
    expect(subtotal).toBeGreaterThan(0);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);
    
    await checkoutPage.finishOrder();
    
    // Step 6: Verify order completion
    expect(await checkoutPage.isOrderCompleteDisplayed()).toBe(true);
    
    const completeHeader = await checkoutPage.getCompleteHeader();
    expect(completeHeader).toContain('THANK YOU FOR YOUR ORDER');
    
    await TestHelpers.logTestStep('Complete shopping journey finished successfully');
  });

  test('should handle performance glitch user @performance', async ({ page }) => {
    await TestHelpers.logTestStep('Testing performance glitch user experience');
    
    // Login with performance glitch user
    await loginPage.navigateToLogin();
    const user = testDataManager.getUser('performance');
    
    const startTime = Date.now();
    await loginPage.login(user.username, user.password);
    await inventoryPage.waitForPageLoad();
    const loadTime = Date.now() - startTime;
    
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    console.log(`Page load time: ${loadTime}ms`);
    
    // Add item with potential delay
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe('1');
    
    await TestHelpers.logTestStep(`Performance user test completed in ${loadTime}ms`);
  });

  test('should handle problem user scenarios @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing problem user scenarios');
    
    // Login with problem user
    await loginPage.navigateToLogin();
    const user = testDataManager.getUser('problem');
    await loginPage.login(user.username, user.password);
    
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    
    // Try to add items (might have issues with problem user)
    try {
      await inventoryPage.addItemToCart('sauce-labs-backpack');
      const cartCount = await inventoryPage.getCartItemCount();
      console.log(`Cart count with problem user: ${cartCount}`);
    } catch (error) {
      console.log('Expected behavior for problem user:', error.message);
    }
    
    await TestHelpers.logTestStep('Problem user scenario handled');
  });
});