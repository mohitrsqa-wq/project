import { BasePage } from './BasePage.js';

export class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Selectors - Step 1
    this.firstNameInput = '[data-test="firstName"]';
    this.lastNameInput = '[data-test="lastName"]';
    this.zipCodeInput = '[data-test="postalCode"]';
    this.continueButton = '[data-test="continue"]';
    this.cancelButton = '[data-test="cancel"]';
    this.errorMessage = '[data-test="error"]';
    this.checkoutInfoContainer = '.checkout_info_container';
    
    // Selectors - Step 2
    this.checkoutSummaryContainer = '.checkout_summary_container';
    this.summaryItems = '.cart_item';
    this.summarySubtotal = '.summary_subtotal_label';
    this.summaryTax = '.summary_tax_label';
    this.summaryTotal = '.summary_total_label';
    this.finishButton = '[data-test="finish"]';
    this.cancelButtonStep2 = '[data-test="cancel"]';
    
    // Selectors - Complete
    this.checkoutCompleteContainer = '.checkout_complete_container';
    this.completeHeader = '.complete-header';
    this.completeText = '.complete-text';
    this.backHomeButton = '[data-test="back-to-products"]';
  }

  // Step 1: Information
  async isCheckoutStepOneDisplayed() {
    return await this.isElementVisible(this.checkoutInfoContainer);
  }

  async fillCheckoutInformation(firstName, lastName, zipCode) {
    await this.fillInput(this.firstNameInput, firstName);
    await this.fillInput(this.lastNameInput, lastName);
    await this.fillInput(this.zipCodeInput, zipCode);
  }

  async continueToStepTwo() {
    await this.clickElement(this.continueButton);
  }

  async cancelCheckout() {
    await this.clickElement(this.cancelButton);
  }

  async getCheckoutErrorMessage() {
    if (await this.isElementVisible(this.errorMessage)) {
      return await this.getText(this.errorMessage);
    }
    return null;
  }

  // Step 2: Overview
  async isCheckoutStepTwoDisplayed() {
    return await this.isElementVisible(this.checkoutSummaryContainer);
  }

  async getSummaryItems() {
    return await this.page.locator(this.summaryItems).all();
  }

  async getSubtotal() {
    const subtotalText = await this.getText(this.summarySubtotal);
    return parseFloat(subtotalText.replace('Item total: $', ''));
  }

  async getTax() {
    const taxText = await this.getText(this.summaryTax);
    return parseFloat(taxText.replace('Tax: $', ''));
  }

  async getTotal() {
    const totalText = await this.getText(this.summaryTotal);
    return parseFloat(totalText.replace('Total: $', ''));
  }

  async finishOrder() {
    await this.clickElement(this.finishButton);
  }

  // Step 3: Complete
  async isOrderCompleteDisplayed() {
    return await this.isElementVisible(this.checkoutCompleteContainer);
  }

  async getCompleteHeader() {
    return await this.getText(this.completeHeader);
  }

  async getCompleteText() {
    return await this.getText(this.completeText);
  }

  async backToProducts() {
    await this.clickElement(this.backHomeButton);
  }
}