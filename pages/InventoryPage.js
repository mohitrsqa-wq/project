import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Selectors
    this.inventoryContainer = '.inventory_container';
    this.inventoryItems = '.inventory_item';
    this.inventoryItemName = '.inventory_item_name';
    this.inventoryItemPrice = '.inventory_item_price';
    this.addToCartButton = '[data-test*="add-to-cart"]';
    this.removeFromCartButton = '[data-test*="remove"]';
    this.shoppingCartBadge = '.shopping_cart_badge';
    this.shoppingCartLink = '.shopping_cart_link';
    this.hamburgerMenu = '#react-burger-menu-btn';
    this.logoutLink = '#logout_sidebar_link';
    this.sortDropdown = '[data-test="product_sort_container"]';
    this.productSortContainer = '.product_sort_container';
  }

  async isInventoryPageDisplayed() {
    return await this.isElementVisible(this.inventoryContainer);
  }

  async getInventoryItems() {
    await this.waitForElement(this.inventoryItems);
    return await this.page.locator(this.inventoryItems).all();
  }

  async getInventoryItemsCount() {
    return await this.getElementCount(this.inventoryItems);
  }

  async addItemToCart(itemName) {
    const addToCartSelector = `[data-test="add-to-cart-${itemName}"]`;
    await this.clickElement(addToCartSelector);
  }

  async removeItemFromCart(itemName) {
    const removeSelector = `[data-test="remove-${itemName}"]`;
    await this.clickElement(removeSelector);
  }

  async getCartItemCount() {
    if (await this.isElementVisible(this.shoppingCartBadge)) {
      return await this.getText(this.shoppingCartBadge);
    }
    return '0';
  }

  async openShoppingCart() {
    await this.clickElement(this.shoppingCartLink);
  }

  async openHamburgerMenu() {
    await this.clickElement(this.hamburgerMenu);
  }

  async logout() {
    await this.openHamburgerMenu();
    await this.waitForElement(this.logoutLink);
    await this.clickElement(this.logoutLink);
  }

  async sortProducts(sortOption) {
    await this.page.selectOption(this.sortDropdown, sortOption);
    await this.page.waitForTimeout(1000);
  }

  async getProductNames() {
    const names = await this.page.locator(this.inventoryItemName).allTextContents();
    return names;
  }

  async getProductPrices() {
    const prices = await this.page.locator(this.inventoryItemPrice).allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  async getProductByName(productName) {
    const products = await this.getInventoryItems();
    for (const product of products) {
      const name = await product.locator(this.inventoryItemName).textContent();
      if (name === productName) {
        return product;
      }
    }
    return null;
  }
}