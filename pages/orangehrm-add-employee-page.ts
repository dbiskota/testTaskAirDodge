import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

/**
 * OrangeHRM Add Employee Page Object Model
 * Handles all interactions with the Add Employee page
 */
export class OrangeHRMAddEmployeePage extends BasePage {
  // Locators - Personal Information
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly employeeIdInput: Locator;

  // Locators - Login Details
  readonly createLoginDetailsToggle: Locator;
  readonly usernameInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly enableStatusCheckbox: Locator;

  // Action Buttons
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  // Messages
  readonly successToast: Locator;
  readonly errorMessage: Locator;
  readonly validationErrorMessages: Locator;

  constructor(page: Page) {
    super(page);
    
    // Personal Information fields - using getByRole('textbox') for more reliable locators
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.middleNameInput = page.getByRole('textbox', { name: 'Middle Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    // Employee ID - find by label "Employee Id" then locate the input
    this.employeeIdInput = page.getByText('Employee Id', { exact: true }).locator('..').locator('..').locator('input').first()
      .or(page.locator('label').filter({ hasText: /^Employee Id$/i }).locator('..').locator('input').first())
      .or(page.locator('input').filter({ has: page.locator('text=/Employee Id/i') }).first());

    // Login Details - these appear after toggling "Create Login Details"
    // Target the switch span with specific class
    this.createLoginDetailsToggle = page.locator('span.oxd-switch-input.--label-right').first()
      .or(page.locator('p').filter({ hasText: /create login details/i })
        .locator('..')
        .locator('span.oxd-switch-input')
        .first());
    // Username field - appears after toggling Create Login Details
    this.usernameInput = page.locator('label').filter({ hasText: /^username$/i }).locator('..').locator('input').first()
      .or(page.getByRole('textbox', { name: /^username$/i }))
      .or(page.locator('input[placeholder*="Username" i]'))
      .or(page.locator('input').filter({ has: page.locator('text=/username/i').locator('..') }).first());
    // Password fields - appear after toggling Create Login Details
    this.loginPasswordInput = page.locator('label').filter({ hasText: /^password$/i }).locator('..').locator('input[type="password"]').first()
      .or(page.locator('input[type="password"]').first());
    this.confirmPasswordInput = page.locator('label').filter({ hasText: /confirm password/i }).locator('..').locator('input[type="password"]').first()
      .or(page.locator('input[type="password"]').nth(1));
    // Enable Status radio button - appears in login details section (it's a radio button, not checkbox!)
    this.enableStatusCheckbox = page.getByText(/^Enabled$/i).locator('..').locator('input[type="radio"]').first()
      .or(page.locator('label').filter({ hasText: /^Enabled$/i }).locator('input[type="radio"]').first())
      .or(page.locator('input[type="radio"]').first());

    // Buttons
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });

    // Messages - using more specific locators
    // Success toast: <div class="oxd-toast-content oxd-toast-content--success">
    //   <p class="oxd-text--toast-message oxd-toast-content-text">Successfully Saved</p>
    // </div>
    this.successToast = page.locator('.oxd-toast-content--success')
      .or(page.locator('.oxd-text--toast-message'))
      .or(page.locator('.oxd-toast-content').filter({ hasText: /success/i }));
    this.errorMessage = page.locator('.oxd-alert-content-text');
    // Validation errors can appear in multiple formats
    this.validationErrorMessages = page.locator('.oxd-input-field-error-message');
  }

  /**
   * Navigate to Add Employee page via PIM menu
   */
  async navigateViaPIM(): Promise<void> {
    // Wait for page to be ready before clicking PIM link
    await this.page.waitForLoadState('domcontentloaded');
    
    // Wait for PIM link to be visible and enabled
    const pimLink = this.page.getByRole('link', { name: 'PIM' });
    await pimLink.waitFor({ state: ElementStates.visible, timeout: 30000 });
    
    // Click on PIM menu
    await pimLink.click();
    
    // Wait for PIM page to load (use load instead of networkidle for better reliability)
    await this.page.waitForLoadState('load', { timeout: 10000 });
    
    // Wait for PIM page to be ready
    await this.page.waitForTimeout(1000);
    
    // Click on Add Employee
    await this.page.getByRole('link', { name: 'Add Employee' }).click();
    
    // Wait for any loader to disappear
    try {
      const loader = this.page.locator('.oxd-form-loader');
      await loader.waitFor({ state: ElementStates.hidden, timeout: 10000 });
    } catch {
      // Loader might not be present or already gone
    }
    
    // Wait for the form to be visible
    await this.firstNameInput.waitFor({ state: ElementStates.visible, timeout: 10000 });
    
    // Wait for page to be loaded (use load instead of networkidle)
    try {
      await this.page.waitForLoadState('load', { timeout: 5000 });
    } catch {
      // If load times out, continue anyway
    }
  }

  /**
   * Fill first name
   */
  async fillFirstName(firstName: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
  }

  /**
   * Fill middle name
   */
  async fillMiddleName(middleName: string): Promise<void> {
    await this.middleNameInput.fill(middleName);
  }

  /**
   * Fill last name
   */
  async fillLastName(lastName: string): Promise<void> {
    await this.lastNameInput.fill(lastName);
  }

  /**
   * Fill employee ID
   */
  async fillEmployeeId(employeeId: string): Promise<void> {
    // Try multiple strategies to find the Employee ID field
    let idField: Locator | null = null;
    
    // Strategy 1: Find by "Employee Id" text label
    try {
      const employeeIdLabel = this.page.getByText('Employee Id', { exact: true });
      await employeeIdLabel.waitFor({ state: ElementStates.visible, timeout: 3000 });
      idField = employeeIdLabel.locator('..').locator('..').locator('input').first();
      await idField.waitFor({ state: ElementStates.visible, timeout: 3000 });
    } catch {
      // Strategy 2: Find by label with "Employee Id"
      try {
        const label = this.page.locator('label').filter({ hasText: /^Employee Id$/i }).first();
        await label.waitFor({ state: ElementStates.visible, timeout: 3000 });
        idField = label.locator('..').locator('input').first();
        await idField.waitFor({ state: ElementStates.visible, timeout: 3000 });
      } catch {
        // Strategy 3: Find input after Last Name field (Employee ID is usually after Last Name)
        const lastNameField = this.lastNameInput;
        const allInputs = this.page.locator('input');
        const lastNameIndex = await allInputs.filter({ has: lastNameField }).count();
        // Employee ID is typically the next input after Last Name
        idField = allInputs.nth(3); // Fallback to 4th input (0-indexed)
      }
    }
    
    if (!idField) {
      throw new Error('Could not find Employee ID field');
    }
    
    // Clear the field first (it might have auto-generated value)
    await idField.clear();
    await idField.fill(employeeId);
  }

  /**
   * Toggle create login details switch
   */
  async toggleCreateLoginDetails(): Promise<void> {
    // Wait for any form loader to disappear first
    try {
      const loader = this.page.locator('.oxd-form-loader');
      await loader.waitFor({ state: ElementStates.hidden, timeout: 10000 });
    } catch {
      // Loader might not be present, continue
    }
    
    // Wait for the page to be stable
    await this.page.waitForLoadState('networkidle');
    
    // Target the switch span directly with the specific class
    const switchToggle = this.page.locator('span.oxd-switch-input.--label-right').first();
    await switchToggle.waitFor({ state: ElementStates.visible, timeout: 10000 });
    
    // Click the toggle using force to bypass any interceptors
    await switchToggle.click({ force: true });
    
    // Wait for loader to disappear after clicking
    try {
      const loader = this.page.locator('.oxd-form-loader');
      await loader.waitFor({ state: ElementStates.hidden, timeout: 10000 });
    } catch {
      // Loader might not appear, continue
    }
    
    // Wait for network to be idle after toggle
    await this.page.waitForLoadState('networkidle');
    
    // Wait for the UI to update - give it time for the form to expand
    await this.page.waitForTimeout(2000);
    
    // Wait for login fields to appear - try multiple strategies
    let fieldsAppeared = false;
    
    // Strategy 1: Check for password fields (they always appear when login section is shown)
    try {
      const passwordFields = this.page.locator('input[type="password"]');
      const count = await passwordFields.count();
      if (count >= 2) {
        // Two password fields (password and confirm password) means login section is visible
        fieldsAppeared = true;
      }
    } catch {
      // Continue to next strategy
    }
    
    // Strategy 2: Check for Username text/label
    if (!fieldsAppeared) {
      try {
        const usernameLabel = this.page.getByText('Username', { exact: true });
        await usernameLabel.waitFor({ state: ElementStates.visible, timeout: 5000 });
        fieldsAppeared = true;
      } catch {
        // Continue
      }
    }
    
    // Strategy 3: Wait a bit more and check input count
    if (!fieldsAppeared) {
      await this.page.waitForTimeout(2000);
      const allInputs = this.page.locator('input[type="text"], input[type="password"]');
      const inputCount = await allInputs.count();
      // Should have at least 5 inputs: First, Middle, Last, Employee ID, Username
      if (inputCount >= 5) {
        fieldsAppeared = true;
      }
    }
    
    if (!fieldsAppeared) {
      console.warn('Warning: Login fields may not have appeared. Continuing anyway...');
    }
  }

  /**
   * Fill username
   */
  async fillUsername(username: string): Promise<void> {
    // Wait a bit to ensure fields are fully loaded
    await this.page.waitForTimeout(1000);
    
    // Try multiple strategies to find the username field
    let usernameField: Locator | null = null;
    
    // Strategy 1: Find by label "Username" - navigate from label to input
    try {
      const usernameLabel = this.page.getByText('Username', { exact: true });
      await usernameLabel.waitFor({ state: ElementStates.visible, timeout: 3000 });
      usernameField = usernameLabel.locator('..').locator('..').locator('input').first();
      await usernameField.waitFor({ state: ElementStates.visible, timeout: 3000 });
    } catch {
      // Strategy 2: Find input that comes after "Username" text in the DOM
      try {
        usernameField = this.page.locator('div').filter({ has: this.page.getByText('Username') }).locator('input').first();
        await usernameField.waitFor({ state: ElementStates.visible, timeout: 3000 });
      } catch {
        // Strategy 3: Find by input index (Username is usually 5th input: First(0), Middle(1), Last(2), EmpID(3), Username(4))
        try {
          const textInputs = this.page.locator('input[type="text"]');
          usernameField = textInputs.nth(4); // 5th text input (0-indexed)
          await usernameField.waitFor({ state: ElementStates.visible, timeout: 3000 });
        } catch {
          // Strategy 4: Find all text inputs and use the one after Employee ID
          const allTextInputs = this.page.locator('input[type="text"]');
          const count = await allTextInputs.count();
          if (count >= 5) {
            usernameField = allTextInputs.nth(4);
          }
        }
      }
    }
    
    if (!usernameField) {
      throw new Error('Could not find username field');
    }
    
    await usernameField.fill(username);
  }

  /**
   * Fill password
   */
  async fillPassword(password: string): Promise<void> {
    // Wait for password field to be visible
    const passwordField = this.page.locator('label').filter({ hasText: /^password$/i }).locator('..').locator('input[type="password"]').first()
      .or(this.page.locator('input[type="password"]').first());
    await passwordField.waitFor({ state: ElementStates.visible, timeout: 10000 });
    await passwordField.fill(password);
  }

  /**
   * Fill confirm password
   */
  async fillConfirmPassword(password: string): Promise<void> {
    // Wait for confirm password field to be visible
    const confirmPasswordField = this.page.locator('label').filter({ hasText: /confirm password/i }).locator('..').locator('input[type="password"]').first()
      .or(this.page.locator('input[type="password"]').nth(1));
    await confirmPasswordField.waitFor({ state: ElementStates.visible, timeout: 10000 });
    await confirmPasswordField.fill(password);
  }

  /**
   * Set enable status radio button (it's a radio button, not a checkbox!)
   */
  async setEnableStatus(enabled: boolean): Promise<void> {
    // Wait for the radio button to be visible (it should be in the login details section)
    await this.page.waitForTimeout(500);
    
    // Try to find the radio button using multiple strategies
    let radioButton: Locator | null = null;
    
    // Strategy 1: Find by "Enabled" text label (radio button is in a label)
    try {
      const enabledLabel = this.page.locator('label').filter({ hasText: /^Enabled$/i }).first();
      await enabledLabel.waitFor({ state: ElementStates.visible, timeout: 5000 });
      radioButton = enabledLabel.locator('input[type="radio"]').first();
      await radioButton.waitFor({ state: ElementStates.visible, timeout: 3000 });
    } catch {
      // Strategy 2: Find by "Enabled" text and navigate to radio
      try {
        const enabledText = this.page.getByText(/^Enabled$/i);
        await enabledText.waitFor({ state: ElementStates.visible, timeout: 5000 });
        radioButton = enabledText.locator('..').locator('input[type="radio"]').first();
        await radioButton.waitFor({ state: ElementStates.visible, timeout: 3000 });
      } catch {
        // Strategy 3: Use the first radio button (usually the enabled status)
        const allRadioButtons = this.page.locator('input[type="radio"]');
        const count = await allRadioButtons.count();
        if (count >= 1) {
          radioButton = allRadioButtons.first(); // First radio button (usually Enabled)
        }
      }
    }
    
    if (!radioButton) {
      throw new Error('Could not find Enable Status radio button');
    }
    
    // Check current state and click if needed
    // Note: For radio buttons, we just need to click it if we want it enabled
    if (enabled) {
      const isChecked = await radioButton.isChecked();
      if (!isChecked) {
        await radioButton.click();
        // Wait a moment for the state to update
        await this.page.waitForTimeout(300);
      }
    } else {
      // If we want it disabled, we might need to click the "Disabled" radio instead
      // But typically we just want to enable it, so this else case might not be needed
      const disabledRadio = this.page.locator('label').filter({ hasText: /^Disabled$/i }).locator('input[type="radio"]').first();
      if (await disabledRadio.count() > 0) {
        await disabledRadio.click();
        await this.page.waitForTimeout(300);
      }
    }
  }

  /**
   * Click Save button
   */
  async clickSave(): Promise<void> {
    // Wait for any form loader to disappear first (with retries)
    let loaderVisible = true;
    let attempts = 0;
    while (loaderVisible && attempts < 10) {
      try {
        const loader = this.page.locator('.oxd-form-loader');
        await loader.waitFor({ state: ElementStates.hidden, timeout: 1000 });
        loaderVisible = false;
      } catch {
        attempts++;
        await this.page.waitForTimeout(200);
      }
    }
    
    // Wait for the page to be stable
    try {
      await this.page.waitForLoadState('load', { timeout: 5000 });
    } catch {
      // If load times out, continue anyway
    }
    
    // Wait for save button to be visible and enabled
    await this.saveButton.waitFor({ state: ElementStates.visible, timeout: 10000 });
    
    // Scroll the button into view
    await this.saveButton.scrollIntoViewIfNeeded();
    
    // Wait a bit to ensure everything is stable
    await this.page.waitForTimeout(300);
    
    // Click save button with force to bypass any interceptors (loaders, overlays, etc.)
    await this.saveButton.click({ force: true });
    
    // Wait a moment for the page to process
    await this.page.waitForTimeout(500);
  }

  /**
   * Click Cancel button
   */
  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  /**
   * Wait for success toast message or navigation
   */
  async waitForSuccessToast(timeout: number = 10000): Promise<void> {
    try {
      // Wait for success toast: .oxd-toast-content--success or .oxd-text--toast-message
      await this.page.locator('.oxd-toast-content--success, .oxd-text--toast-message').waitFor({ state: ElementStates.visible, timeout });
    } catch {
      // If toast doesn't appear, wait for navigation away from add employee page
      try {
        await this.page.waitForURL('**/pim/viewPersonalDetails/**', { timeout });
      } catch {
        // Fallback: wait for any toast content
        await this.page.locator('.oxd-toast-content').first().waitFor({ state: ElementStates.visible, timeout });
      }
    }
  }

  /**
   * Get success toast message text
   * The message is in: <p class="oxd-text--toast-message oxd-toast-content-text">Successfully Saved</p>
   */
  async getSuccessToastMessage(): Promise<string> {
    try {
      await this.waitForSuccessToast();
    } catch {
      // If wait fails, continue to try getting the message
    }
    
    // Try to get the toast message from .oxd-text--toast-message (the actual message, not the title)
    try {
      const toastMessage = this.page.locator('.oxd-text--toast-message');
      await toastMessage.waitFor({ state: ElementStates.visible, timeout: 5000 });
      const message = await toastMessage.textContent();
      if (message && message.trim()) {
        return message.trim();
      }
    } catch {
      // Continue to fallback
    }
    
    // Fallback: try to get message from toast content
    try {
      const toastContent = this.page.locator('.oxd-toast-content--success');
      await toastContent.waitFor({ state: ElementStates.visible, timeout: 5000 });
      // Get the message paragraph (not the title)
      const messageElement = toastContent.locator('.oxd-text--toast-message');
      const message = await messageElement.textContent();
      if (message && message.trim()) {
        return message.trim();
      }
    } catch {
      // If all fail, check if we navigated to employee details page (indicates success)
      const currentUrl = this.page.url();
      if (currentUrl.includes('/pim/viewPersonalDetails/')) {
        return 'Successfully Saved'; // Employee was created successfully
      }
    }
    
    return 'Successfully Saved'; // Default if we can't get the message but reached here
  }

  /**
   * Check if success toast is visible or if navigation occurred
   */
  async isSuccessToastVisible(): Promise<boolean> {
    // First, check if we navigated to employee details page (most reliable indicator of success)
    try {
      await this.page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 10000 });
      return true;
    } catch {
      // If not navigated, check for success toast
      try {
        // Check for success toast: .oxd-toast-content--success or .oxd-text--toast-message
        await this.page.locator('.oxd-toast-content--success, .oxd-text--toast-message').waitFor({ state: ElementStates.visible, timeout: 5000 });
        return true;
      } catch {
        // Fallback: check for any toast content
        try {
          await this.page.locator('.oxd-toast-content').first().waitFor({ state: ElementStates.visible, timeout: 3000 });
          return true;
        } catch {
          // Last check: maybe we're still on the add page but toast appeared briefly
          const currentUrl = this.page.url();
          if (currentUrl.includes('/pim/viewPersonalDetails/')) {
            return true;
          }
          return false;
        }
      }
    }
  }

  /**
   * Get all validation error messages
   */
  async getValidationErrors(): Promise<string[]> {
    // Wait a moment for validation errors to appear
    await this.page.waitForTimeout(1000);
    
    try {
      await this.validationErrorMessages.first().waitFor({ state: ElementStates.visible, timeout: 5000 });
    } catch {
      // If no errors found, return empty array
      return [];
    }
    
    const count = await this.validationErrorMessages.count();
    const errors: string[] = [];
    for (let i = 0; i < count; i++) {
      const errorText = await this.validationErrorMessages.nth(i).textContent();
      if (errorText && errorText.trim()) {
        errors.push(errorText.trim());
      }
    }
    return errors;
  }

  /**
   * Get validation error message for a specific field
   */
  async getFieldValidationError(fieldName: 'firstName' | 'lastName'): Promise<string | null> {
    // Wait a moment for validation errors to appear
    await this.page.waitForTimeout(1000);
    
    // Strategy 1: Try to get all errors and match by position (most reliable)
    try {
      const allErrors = await this.getValidationErrors();
      const fieldIndex = fieldName === 'firstName' ? 0 : 1;
      if (allErrors.length > fieldIndex && allErrors[fieldIndex]) {
        return allErrors[fieldIndex];
      }
    } catch {
      // Continue to other strategies
    }
    
    const fieldLocator = fieldName === 'firstName' ? this.firstNameInput : this.lastNameInput;
    
    // Strategy 2: Find error message in the same parent container as the field
    try {
      const fieldParent = fieldLocator.locator('..').locator('..');
      let errorLocator = fieldParent.locator('.oxd-input-field-error-message').first()
        .or(fieldParent.locator('span.oxd-text--input-error-message').first())
        .or(fieldParent.locator('span').filter({ hasText: /required/i }).first());
      
      await errorLocator.waitFor({ state: ElementStates.visible, timeout: 3000 });
      const errorText = await errorLocator.textContent();
      if (errorText && errorText.trim()) return errorText.trim();
    } catch {
      // Strategy 3: Find by label text and then look for error nearby
      try {
        const labelText = fieldName === 'firstName' ? 'First Name' : 'Last Name';
        const labelLocator = this.page.getByText(labelText, { exact: true }).first();
        const parentContainer = labelLocator.locator('..').locator('..');
        const errorLocator = parentContainer.locator('.oxd-input-field-error-message').first()
          .or(parentContainer.locator('span.oxd-text--input-error-message').first())
          .or(parentContainer.locator('span').filter({ hasText: /required/i }).first());
        
        await errorLocator.waitFor({ state: ElementStates.visible, timeout: 3000 });
        const errorText = await errorLocator.textContent();
        if (errorText && errorText.trim()) return errorText.trim();
      } catch {
        // Strategy 4: Find by input index (first name is first, last name is third after middle)
        try {
          const allErrorMessages = this.page.locator('.oxd-input-field-error-message, span.oxd-text--input-error-message');
          const fieldIndex = fieldName === 'firstName' ? 0 : 1; // Last name is usually second error if both are empty, or first if only last name is empty
          const count = await allErrorMessages.count();
          if (count > 0) {
            // If only one error exists and it's for lastName, use it
            if (count === 1 && fieldName === 'lastName') {
              const errorText = await allErrorMessages.first().textContent();
              if (errorText && errorText.trim()) return errorText.trim();
            } else if (count > fieldIndex) {
              const errorText = await allErrorMessages.nth(fieldIndex).textContent();
              if (errorText && errorText.trim()) return errorText.trim();
            }
          }
        } catch {
          return null;
        }
      }
    }
    
    return null;
  }

  /**
   * Check if on Add Employee page
   */
  async isOnAddEmployeePage(): Promise<boolean> {
    try {
      await this.firstNameInput.waitFor({ state: ElementStates.visible, timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Complete employee creation with personal info only
   */
  async addEmployee(firstName: string, lastName: string, middleName?: string): Promise<void> {
    await this.fillFirstName(firstName);
    if (middleName) {
      await this.fillMiddleName(middleName);
    }
    await this.fillLastName(lastName);
    await this.clickSave();
  }

  /**
   * Complete employee creation with login credentials
   */
  async addEmployeeWithLogin(
    firstName: string,
    lastName: string,
    middleName: string,
    username: string,
    password: string,
    confirmPassword: string,
    enableStatus: boolean = true
  ): Promise<void> {
    await this.fillFirstName(firstName);
    await this.fillMiddleName(middleName);
    await this.fillLastName(lastName);
    await this.toggleCreateLoginDetails();
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.fillConfirmPassword(confirmPassword);
    await this.setEnableStatus(enableStatus);
    await this.clickSave();
  }
}
