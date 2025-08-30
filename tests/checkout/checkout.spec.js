import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { TestDataManager } from '../../utils/TestDataManager.js';
import { TestHelpers } from '../../utils/TestHelpers.js';

const testDataManager = new TestDataManager();

test.describe('Checkout Process', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    
    // Login and add item to cart
    await loginPage.navigateToLogin();
    const user = testDataManager.getUser('standard');
    await loginPage.login(user.username, user.password);
    await inventoryPage.addItemToCart('sauce-labs-backpack');
    await inventoryPage.openShoppingCart();
    await cartPage.proceedToCheckout();
  });

  test('should complete checkout with valid information @smoke', async ({ page }) => {
    await TestHelpers.logTestStep('Starting complete checkout test');
    
    const customer = testDataManager.getCheckoutData('validCustomer');
    
    // Step 1: Fill information
    expect(await checkoutPage.isCheckoutStepOneDisplayed()).toBe(true);
    await checkoutPage.fillCheckoutInformation(
      customer.firstName, 
      customer.lastName, 
      customer.zipCode
    );
    await checkoutPage.continueToStepTwo();
    
    // Step 2: Review order
    expect(await checkoutPage.isCheckoutStepTwoDisplayed()).toBe(true);
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();
    
    expect(subtotal).toBeGreaterThan(0);
    expect(tax).toBeGreaterThan(0);
    expect(total).toBeCloseTo(subtotal + tax, 2);
    
    await checkoutPage.finishOrder();
    
    // Step 3: Completion
    expect(await checkoutPage.isOrderCompleteDisplayed()).toBe(true);
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    
    const completeHeader = await checkoutPage.getCompleteHeader();
    expect(completeHeader).toContain('THANK YOU FOR YOUR ORDER');
    
    await TestHelpers.logTestStep('Checkout completed successfully');
  });

  test('should show error for empty first name @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing empty first name validation');
    
    await checkoutPage.fillCheckoutInformation('', 'Doe', '12345');
    await checkoutPage.continueToStepTwo();
    
    const errorMessage = await checkoutPage.getCheckoutErrorMessage();
    expect(errorMessage).toContain('First Name is required');
    
    await TestHelpers.logTestStep('Empty first name validation working correctly');
  });

  test('should show error for empty last name @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing empty last name validation');
    
    await checkoutPage.fillCheckoutInformation('John', '', '12345');
    await checkoutPage.continueToStepTwo();
    
    const errorMessage = await checkoutPage.getCheckoutErrorMessage();
    expect(errorMessage).toContain('Last Name is required');
    
    await TestHelpers.logTestStep('Empty last name validation working correctly');
  });

  test('should show error for empty zip code @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing empty zip code validation');
    
    await checkoutPage.fillCheckoutInformation('John', 'Doe', '');
    await checkoutPage.continueToStepTwo();
    
    const errorMessage = await checkoutPage.getCheckoutErrorMessage();
    expect(errorMessage).toContain('Postal Code is required');
    
    await TestHelpers.logTestStep('Empty zip code validation working correctly');
  });

  test('should cancel checkout and return to cart @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing checkout cancellation');
    
    await checkoutPage.cancelCheckout();
    
    await expect(page).toHaveURL(/.*cart.html/);
    expect(await cartPage.isCartPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Checkout cancelled successfully');
  });

  test('should return to products after order completion @regression', async ({ page }) => {
    await TestHelpers.logTestStep('Testing return to products after completion');
    
    const customer = testDataManager.getCheckoutData('validCustomer');
    
    // Complete checkout
    await checkoutPage.fillCheckoutInformation(
      customer.firstName, 
      customer.lastName, 
      customer.zipCode
    );
    await checkoutPage.continueToStepTwo();
    await checkoutPage.finishOrder();
    
    // Return to products
    await checkoutPage.backToProducts();
    
    await expect(page).toHaveURL(/.*inventory.html/);
    expect(await inventoryPage.isInventoryPageDisplayed()).toBe(true);
    
    await TestHelpers.logTestStep('Successfully returned to products page');
  });
});