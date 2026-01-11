import { test, expect } from '../fixtures/orangehrm-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';
import { TestUtils } from '@utils/test-utils';
import { Selectors } from '../utils/selectors';
import { FieldNames, ValidationMessages, ElementStates } from '../utils/constants';

/**
 * Test Suite for User Story 1: Adding a New Employee
 * Contains all test cases (TC_ADD_001 to TC_ADD_008)
 * Tests run sequentially to ensure proper order and avoid conflicts
 */
test.describe.serial('User Story 1: Adding a New Employee', () => {
  test.beforeEach(async ({ authenticatedAddEmployeePage }) => {
    // Precondition: User is logged in as admin and on Add Employee page
    // This is handled by the authenticatedAddEmployeePage fixture
  });

  test('TC_ADD_001: Add employee with valid data', async ({ page, authenticatedAddEmployeePage }) => {
    const employeeData = TestDataGenerator.generateEmployeeData();

    await authenticatedAddEmployeePage.addEmployee(
      employeeData.firstName,
      employeeData.lastName!,
      employeeData.middleName
    );

    // Wait for navigation to employee details page (reliable success indicator)
    await page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 30000 });

    // Verify success toast message
    await TestUtils.verify(authenticatedAddEmployeePage);
  });

  test('TC_ADD_002: Add employee with login credentials', async ({ page, authenticatedAddEmployeePage }) => {
    const employeeWithLogin = TestDataGenerator.generateEmployeeWithLogin();

    // Fill personal information first
    await authenticatedAddEmployeePage.fillFirstName(employeeWithLogin.firstName);
    await authenticatedAddEmployeePage.fillMiddleName(employeeWithLogin.middleName!);
    await authenticatedAddEmployeePage.fillLastName(employeeWithLogin.lastName!);

    // Explicitly click the "Create Login Details" switch before filling login details
    await authenticatedAddEmployeePage.toggleCreateLoginDetails();

    // Fill login details
    await authenticatedAddEmployeePage.fillUsername(employeeWithLogin.username);
    await authenticatedAddEmployeePage.fillPassword(employeeWithLogin.password);
    await authenticatedAddEmployeePage.fillConfirmPassword(employeeWithLogin.confirmPassword);
    await authenticatedAddEmployeePage.setEnableStatus(employeeWithLogin.enableStatus);

    // Click Save
    await authenticatedAddEmployeePage.clickSave();

    // Expected Result: Employee is created with login credentials, page navigates to employee details
    // Wait for navigation to employee details page
    await page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 30000 });

    // Verify page is open and employee name is displayed
    const employeeNameElement = page.locator('.orangehrm-edit-employee-name h6');
    await employeeNameElement.waitFor({ state: ElementStates.visible, timeout: 10000 });
    
    const employeeName = await employeeNameElement.textContent();
    expect(employeeName).toBeTruthy();
    
    // Verify the name contains the saved employee's first and last name
    expect(employeeName).toContain(employeeWithLogin.firstName);
    expect(employeeName).toContain(employeeWithLogin.lastName!);
  });

  test('TC_ADD_003: Validation - First Name is required', async ({ authenticatedAddEmployeePage }) => {
    const employeeData = TestDataGenerator.generateMinimalEmployeeData();

    await authenticatedAddEmployeePage.fillLastName(employeeData.lastName);
    await authenticatedAddEmployeePage.clickSave();
    await authenticatedAddEmployeePage.page.waitForTimeout(1500);
    
    // Verify field validation error using reusable method
    await TestUtils.verifyFieldValidationError(authenticatedAddEmployeePage, FieldNames.firstName, ValidationMessages.required);
  });

  test('TC_ADD_004: Validation - Last Name is required', async ({ authenticatedAddEmployeePage }) => {
    const employeeData = TestDataGenerator.generateMinimalEmployeeData();

    await authenticatedAddEmployeePage.fillFirstName(employeeData.firstName);
    await authenticatedAddEmployeePage.clickSave();
    await authenticatedAddEmployeePage.page.waitForTimeout(1500);
    
    // Verify field validation error using reusable method
    await TestUtils.verifyFieldValidationError(authenticatedAddEmployeePage, FieldNames.lastName, ValidationMessages.required);
  });

  test('TC_ADD_005: Validation - First Name and Last Name are required', async ({ authenticatedAddEmployeePage }) => {
    await authenticatedAddEmployeePage.clickSave();
    await authenticatedAddEmployeePage.page.waitForTimeout(1500);
    
    // Verify both field validation errors using reusable method
    await TestUtils.verifyFieldValidationError(authenticatedAddEmployeePage, FieldNames.firstName, ValidationMessages.required);
    await TestUtils.verifyFieldValidationError(authenticatedAddEmployeePage, FieldNames.lastName, ValidationMessages.required);
  });

  test('TC_ADD_006: Data Uniqueness - Employee ID must be unique', async ({ page, authenticatedAddEmployeePage }) => {

    const randomNum = Math.floor(Math.random() * 9999);
    const testEmployeeId = `${randomNum}`;

    const firstEmployee = TestDataGenerator.generateEmployeeData();
    await authenticatedAddEmployeePage.fillFirstName(firstEmployee.firstName);
    await authenticatedAddEmployeePage.fillLastName(firstEmployee.lastName!);
    if (firstEmployee.middleName) {
      await authenticatedAddEmployeePage.fillMiddleName(firstEmployee.middleName);
    }

    await authenticatedAddEmployeePage.fillEmployeeId(testEmployeeId);
    await authenticatedAddEmployeePage.clickSave();
    await page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 30000 });

    await authenticatedAddEmployeePage.navigateViaPIM();

    const secondEmployee = TestDataGenerator.generateMinimalEmployeeData();
    await authenticatedAddEmployeePage.fillFirstName(secondEmployee.firstName);
    await authenticatedAddEmployeePage.fillLastName(secondEmployee.lastName!);
    await authenticatedAddEmployeePage.fillEmployeeId(testEmployeeId);
    await authenticatedAddEmployeePage.clickSave();
    await authenticatedAddEmployeePage.page.waitForTimeout(2000);

    let errorText = '';
    let errorFound = false;
    
    try {
      const validationErrorLocator = page.locator(Selectors.validationError).filter({ hasText: /already exists/i });
      await validationErrorLocator.waitFor({ state: ElementStates.visible, timeout: 10000 });
      errorText = await validationErrorLocator.textContent() || '';
      errorFound = true;
    } catch {
      try {
        const allErrors = page.locator(Selectors.validationError);
        await allErrors.first().waitFor({ state: ElementStates.visible, timeout: 5000 });
        const count = await allErrors.count();
        for (let i = 0; i < count; i++) {
          const text = await allErrors.nth(i).textContent();
          if (text && text.toLowerCase().includes('already exists')) {
            errorText = text;
            errorFound = true;
            break;
          }
        }
      } catch {
      }
    }
    
    const currentUrl = page.url();
    const stillOnAddPage = currentUrl.includes('/pim/addEmployee');

    expect(errorFound).toBe(true);
    expect(errorText.toLowerCase()).toContain('employee id already exists');
    expect(stillOnAddPage).toBe(true);

  });

  test('TC_ADD_007: UI Confirmation - Success toast message displayed', async ({ page, authenticatedAddEmployeePage }) => {
    const employeeData = TestDataGenerator.generateEmployeeData();

    await authenticatedAddEmployeePage.addEmployee(
      employeeData.firstName,
      employeeData.lastName!,
      employeeData.middleName
    );

    await page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 30000 });
    await TestUtils.verify(authenticatedAddEmployeePage);
  });

  test('TC_ADD_008: Cancel operation - No employee created', async ({ page, authenticatedAddEmployeePage }) => {
    const employeeData = TestDataGenerator.generateEmployeeData();

    await authenticatedAddEmployeePage.fillFirstName(employeeData.firstName);
    await authenticatedAddEmployeePage.fillLastName(employeeData.lastName);
    await authenticatedAddEmployeePage.fillMiddleName(employeeData.middleName || '');

    await authenticatedAddEmployeePage.clickCancel();
    await page.waitForURL('**/pim/viewEmployeeList**', { timeout: 30000 });
    const currentUrl = page.url();
    expect(currentUrl).toContain('/pim/viewEmployeeList');
  });
});
