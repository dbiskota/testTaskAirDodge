import { expect, Page } from '@playwright/test';
import { Selectors } from './selectors';
import { ElementStates, SuccessMessages } from './constants';

/**
 * Interface for pages that support success toast verification
 */
export interface SuccessToastPage {
  waitForSuccessToast(timeout?: number): Promise<void>;
  getSuccessToastMessage(): Promise<string>;
}

/**
 * Interface for pages that support field validation error retrieval
 */
export interface FieldValidationPage {
  getFieldValidationError(fieldName: 'firstName' | 'lastName'): Promise<string | null>;
}

/**
 * Success Toast Verification Utility
 * Provides reusable methods for verifying success toast messages across all tests
 */
export class TestUtils {
  /**
   * Verify success toast message is displayed and contains expected text
   * This is a reusable helper for all success toast verifications
   * @param page - Page object that supports success toast (AddEmployeePage or EditEmployeePage)
   * @param expectedText - Expected text in the success message (default: SuccessMessages.saved)
   *   For edit operations, you can use SuccessMessages.updated or pass an array to check multiple variants
   */
  static async verify(
    page: SuccessToastPage,
    expectedText: string | string[] = SuccessMessages.saved
  ): Promise<void> {
    await page.waitForSuccessToast();
    const successMessage = await page.getSuccessToastMessage();
    
    // Support both single string and array of possible texts
    const expectedTexts = Array.isArray(expectedText) ? expectedText : [expectedText];
    
    // Check if the success message contains any of the expected texts
    const matches = expectedTexts.some(text => 
      successMessage.toLowerCase().includes(text.toLowerCase())
    );
    
    expect(matches).toBe(true);
  }

  /**
   * Update a name field (firstName, lastName, or middleName) with a new value
   * Handles clearing, filling, and verification of the field value
   * @param page - Playwright page object
   * @param fieldName - Name of the field to update ('firstName', 'lastName', or 'middleName')
   * @param newValue - The new value to set in the field
   * @param timeout - Timeout for waiting for field visibility (default: 10000ms)
   */
  static async updateNameField(
    page: Page,
    fieldName: 'firstName' | 'lastName' | 'middleName',
    newValue: string,
    timeout: number = 10000
  ): Promise<void> {
    // Get the appropriate selector based on field name
    const selector = Selectors[fieldName];
    const field = page.locator(selector);
    
    // Wait for field to be visible
    await field.waitFor({ state: ElementStates.visible, timeout });
    
    // Clear the field
    await field.clear();
    await page.waitForTimeout(300);
    
    // Fill with new value
    await field.fill(newValue);
    
    // Verify the value was set correctly, retry if needed
    let fieldValue = await field.inputValue();
    if (fieldValue !== newValue) {
      await field.clear();
      await page.waitForTimeout(300);
      await field.fill(newValue);
      fieldValue = await field.inputValue();
    }
    
    // Verify the field has the correct value
    expect(fieldValue).toBe(newValue);
  }

  /**
   * Verify that a field validation error is displayed and contains expected text
   * This is a reusable helper for all field validation error verifications
   * @param page - Page object that supports field validation error (AddEmployeePage or EditEmployeePage)
   * @param fieldName - Name of the field to check ('firstName' or 'lastName')
   * @param expectedText - Expected text in the error message (default: 'required')
   *   Can be a string or array of strings to check multiple possible texts
   */
  static async verifyFieldValidationError(
    page: FieldValidationPage,
    fieldName: 'firstName' | 'lastName',
    expectedText: string | string[] = 'required'
  ): Promise<void> {
    const error = await page.getFieldValidationError(fieldName);
    
    // Verify error exists
    expect(error).toBeTruthy();
    
    // Support both single string and array of possible texts
    const expectedTexts = Array.isArray(expectedText) ? expectedText : [expectedText];
    
    // Check if the error message contains any of the expected texts
    const errorText = error?.toLowerCase() || '';
    const matches = expectedTexts.some(text => 
      errorText.includes(text.toLowerCase())
    );
    
    expect(matches).toBe(true);
  }
}
