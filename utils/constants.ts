/**
 * Constants for OrangeHRM test automation
 * Centralized constants for field names, validation messages, and other reusable values
 */

/**
 * Field name constants for use in tests and utilities
 */
export const FieldNames = {
  firstName: 'firstName',
  lastName: 'lastName',
  middleName: 'middleName',
  employeeId: 'employeeId',
} as const;

/**
 * Type for field names
 */
export type FieldName = typeof FieldNames[keyof typeof FieldNames];

/**
 * Validation error message constants
 */
export const ValidationMessages = {
  required: 'required',
  alreadyExists: 'already exists',
  cannotBeEmpty: 'cannot be empty',
  invalidFormat: 'invalid format',
} as const;

/**
 * Type for validation messages
 */
export type ValidationMessage = typeof ValidationMessages[keyof typeof ValidationMessages];

/**
 * Success message constants for use in toast verification
 */
export const SuccessMessages = {
  saved: 'successfully saved',
  updated: 'successfully updated',
} as const;

/**
 * Type for success messages
 */
export type SuccessMessage = typeof SuccessMessages[keyof typeof SuccessMessages];

/**
 * Playwright element state constants for use in waitFor() calls
 */
export const ElementStates = {
  visible: 'visible',
  hidden: 'hidden',
  attached: 'attached',
  detached: 'detached',
} as const;

/**
 * Type for element states
 */
export type ElementState = typeof ElementStates[keyof typeof ElementStates];
