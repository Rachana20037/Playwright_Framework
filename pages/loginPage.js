import { loginLocators } from '../locators/loginLocators.js';

export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goToLogin() {
    await this.page.goto('https://developerportal.acc.ltd/');
    await this.page.getByRole('link', { name: 'Login' }).click();
  }

  async login(username, password) {
    await this.page.fill(loginLocators.usernameField, username);
    await this.page.fill(loginLocators.passwordField, password);
    await this.page.click(loginLocators.loginButton);
  }

  async verifyDashboard() {
    try {
      // ✅ Wait for Dashboard link OR error
      await this.page.waitForSelector(loginLocators.dashboardLink, { timeout: 10000 });
      return true;
    } catch {
      return false; // login failed, no dashboard
    }
  }
}
