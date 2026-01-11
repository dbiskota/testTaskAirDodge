import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';
import { ElementStates } from '../utils/constants';

/**
 * OrangeHRM Login Page Object Model
 * Handles all interactions with the OrangeHRM login page
 */
export class OrangeHRMLoginPage extends BasePage {
  // Locators
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text');
  }

  /**
   * Navigate to the login page
   */
  async goto(): Promise<void> {
    await this.page.goto('/web/index.php/auth/login', { waitUntil: 'networkidle' });
  }

  /**
   * Perform login with provided credentials
   * Waits for navigation to dashboard (for positive test cases)
   * @param username - Username to login with
   * @param password - Password to login with
   * @returns Promise that resolves when navigation to dashboard is complete
   */
  async login(username: string, password: string): Promise<void> {
    // Fill username field
    await this.usernameInput.fill(username);

    // Fill password field
    await this.passwordInput.fill(password);

    // Click login button and wait for navigation to dashboard
    await Promise.all([
      this.page.waitForURL('**/dashboard**', { timeout: 60000 }),
      this.loginButton.click(),
    ]);
  }

  /**
   * Attempt login without waiting for navigation (for negative test cases)
   * @param username - Username to login with
   * @param password - Password to login with
   * @returns Promise that resolves when login button is clicked
   */
  async attemptLogin(username: string, password: string): Promise<void> {
    // Fill username field
    await this.usernameInput.fill(username);

    // Fill password field
    await this.passwordInput.fill(password);

    // Click login button (without waiting for navigation)
    await this.loginButton.click();
  }

  /**
   * Get the error message text for negative testing
   * @returns Promise that resolves to the error message text
   */
  async getErrorMessage(): Promise<string> {
    await this.errorMessage.waitFor({ state: ElementStates.visible, timeout: 10000 });
    return await this.errorMessage.textContent() || '';
  }

  /**
   * Check if error message is visible
   * @returns Promise that resolves to true if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    try {
      await this.errorMessage.waitFor({ state: ElementStates.visible, timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
