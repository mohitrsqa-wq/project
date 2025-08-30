import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Selectors
    this.cartContainer = '.cart_contents_container';
    this.cartItems = '.cart_item';
    this.cartItemName = '.inventory_item_name';
    this.cartItemPrice = '.inventory_item_price';
    this.removeButton = '[data-test*="remove"]';
    this.continueShoppingButton = '[data-test="continue-shopping"]';
    this.checkoutButton = '[data-test="checkout"]';
    this.cartQuantity = '.cart_quantity';
    this.emptyCartMessage = '.cart_desc';
  }

  async isCartPageDisplayed() {
    return await this.isElementVisible(this.cartContainer);
  }

  async getCartItems() {
    if (await this.isElementVisible(this.cartItems)) {
      return await this.page.locator(this.cartItems).all();
    }
    return [];
  }

  async getCartItemsCount() {
    return await this.getElementCount(this.cartItems);
  }

  async removeItemFromCart(itemName) {
    const removeSelector = `[data-test="remove-${itemName}"]`;
    await this.clickElement(removeSelector);
  }

  async continueShopping() {
    await this.clickElement(this.continueShoppingButton);
  }

  async proceedToCheckout() {
    await this.clickElement(this.checkoutButton);
  }

  async getCartItemNames() {
    const items = await this.getCartItems();
    const names = [];
    for (const item of items) {
      const name = await item.locator(this.cartItemName).textContent();
      names.push(name);
    }
    return names;
  }

  async getTotalPrice() {
    const items = await this.getCartItems();
    let total = 0;
    for (const item of items) {
      const priceText = await item.locator(this.cartItemPrice).textContent();
      const price = parseFloat(priceText.replace('$', ''));
      total += price;
    }
    return total;
  }

  async isCartEmpty() {
    const itemCount = await this.getCartItemsCount();
    return itemCount === 0;
  }
}