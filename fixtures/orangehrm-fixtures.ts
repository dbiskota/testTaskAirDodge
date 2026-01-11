import { test as base } from '@playwright/test';
import { OrangeHRMLoginPage } from '../pages/orangehrm-login-page';
import { OrangeHRMAddEmployeePage } from '../pages/orangehrm-add-employee-page';
import { OrangeHRMEmployeeListPage } from '../pages/orangehrm-employee-list-page';
import { OrangeHRMEditEmployeePage } from '../pages/orangehrm-edit-employee-page';
import { config } from '../utils/config';

/**
 * Custom fixtures for OrangeHRM pages
 */
type OrangeHRMFixtures = {
  loginPage: OrangeHRMLoginPage;
  addEmployeePage: OrangeHRMAddEmployeePage;
  employeeListPage: OrangeHRMEmployeeListPage;
  editEmployeePage: OrangeHRMEditEmployeePage;
  authenticatedAddEmployeePage: OrangeHRMAddEmployeePage; // Already logged in and on Add Employee page
  authenticatedContext: {
    loginPage: OrangeHRMLoginPage;
    addEmployeePage: OrangeHRMAddEmployeePage;
    employeeListPage: OrangeHRMEmployeeListPage;
    editEmployeePage: OrangeHRMEditEmployeePage;
  }; // Already logged in, all pages available
};

/**
 * Extend base test with OrangeHRM fixtures
 */
export const test = base.extend<OrangeHRMFixtures>({
  /**
   * Login page fixture
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new OrangeHRMLoginPage(page);
    await use(loginPage);
  },

  /**
   * Add Employee page fixture
   */
  addEmployeePage: async ({ page }, use) => {
    const addEmployeePage = new OrangeHRMAddEmployeePage(page);
    await use(addEmployeePage);
  },

  /**
   * Employee List page fixture
   */
  employeeListPage: async ({ page }, use) => {
    const employeeListPage = new OrangeHRMEmployeeListPage(page);
    await use(employeeListPage);
  },

  /**
   * Edit Employee page fixture
   */
  editEmployeePage: async ({ page }, use) => {
    const editEmployeePage = new OrangeHRMEditEmployeePage(page);
    await use(editEmployeePage);
  },

  /**
   * Authenticated Add Employee page fixture - automatically logs in and navigates to Add Employee page
   */
  authenticatedAddEmployeePage: async ({ page }, use) => {
    // Create page objects
    const loginPage = new OrangeHRMLoginPage(page);
    const addEmployeePage = new OrangeHRMAddEmployeePage(page);

    // Login as admin
    await loginPage.goto();
    await loginPage.login(
      config.credentials.valid.username,
      config.credentials.valid.password
    );

    // Navigate to Add Employee page
    await addEmployeePage.navigateViaPIM();

    await use(addEmployeePage);
  },

  /**
   * Authenticated context fixture - automatically logs in, all page objects available
   */
  authenticatedContext: async ({ page }, use) => {
    // Create all page objects
    const loginPage = new OrangeHRMLoginPage(page);
    const addEmployeePage = new OrangeHRMAddEmployeePage(page);
    const employeeListPage = new OrangeHRMEmployeeListPage(page);
    const editEmployeePage = new OrangeHRMEditEmployeePage(page);

    // Login as admin
    await loginPage.goto();
    await loginPage.login(
      config.credentials.valid.username,
      config.credentials.valid.password
    );

    await use({
      loginPage,
      addEmployeePage,
      employeeListPage,
      editEmployeePage,
    });
  },
});

export { expect } from '@playwright/test';
