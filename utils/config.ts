/**
 * Configuration file for OrangeHRM test automation
 * Contains base URL, credentials, and other test configuration
 */

export const config = {
  baseURL: 'https://opensource-demo.orangehrmlive.com',
  credentials: {
    valid: {
      username: 'Admin',
      password: 'admin123',
    },
    invalid: {
      username: 'InvalidUser',
      password: 'InvalidPassword',
    },
  },
  timeouts: {
    default: 30000,
    navigation: 60000,
  },
} as const;
