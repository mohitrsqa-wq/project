import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Selectors
    this.usernameInput = '[data-test="username"]';
    this.passwordInput = '[data-test="password"]';
    this.loginButton = '[data-test="login-button"]';
    this.errorMessage = '[data-test="error"]';
    this.loginLogo = '.login_logo';
    this.loginContainer = '.login-box';
    this.acceptedUsernamesList = '#login_credentials';
  }

  async navigateToLogin() {
    await this.navigateToUrl('/');
    await this.waitForPageLoad();
  }

  async login(username, password) {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async getErrorMessage() {
    if (await this.isElementVisible(this.errorMessage)) {
      return await this.getText(this.errorMessage);
    }
    return null;
  }

  async isLoginPageDisplayed() {
    return await this.isElementVisible(this.loginContainer);
  }

  async clearLoginForm() {
    await this.page.fill(this.usernameInput, '');
    await this.page.fill(this.passwordInput, '');
  }

  async getAcceptedUsernames() {
    const usernamesText = await this.getText(this.acceptedUsernamesList);
    return usernamesText.split('\n').filter(line => line.trim());
  }

  async isUsernameFieldEmpty() {
    const value = await this.page.inputValue(this.usernameInput);
    return value === '';
  }

  async isPasswordFieldEmpty() {
    const value = await this.page.inputValue(this.passwordInput);
    return value === '';
  }
}