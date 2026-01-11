/**
 * Centralized selectors for OrangeHRM application
 * All selectors used in tests should be defined here for maintainability
 */

export const Selectors = {
  // Personal Information Fields
  firstName: 'input[name="firstName"]',
  lastName: 'input[name="lastName"]',
  middleName: 'input[name="middleName"]',
  employeeId: 'input[name="employeeId"]',

  // Toast Messages
  successToast: '.oxd-toast-content--success',
  toastMessage: '.oxd-text--toast-message',
  toastContent: '.oxd-toast-content',

  // Validation Errors
  validationError: '.oxd-input-field-error-message',
  errorMessage: '.oxd-alert-content-text',

  // Loaders
  formLoader: '.oxd-form-loader',

  // Employee Name Header
  employeeNameHeader: '.orangehrm-edit-employee-name h6',
} as const;

/**
 * Helper function to get a locator for a field
 * @param page - Playwright page object
 * @param fieldName - Name of the field (firstName, lastName, middleName, employeeId)
 * @returns Locator for the field
 */
export function getFieldLocator(page: any, fieldName: 'firstName' | 'lastName' | 'middleName' | 'employeeId') {
  const selectorMap = {
    firstName: Selectors.firstName,
    lastName: Selectors.lastName,
    middleName: Selectors.middleName,
    employeeId: Selectors.employeeId,
  };
  return page.locator(selectorMap[fieldName]);
}
