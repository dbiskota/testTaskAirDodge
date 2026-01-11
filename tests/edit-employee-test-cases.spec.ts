import { test, expect } from '../fixtures/orangehrm-fixtures';
import { TestDataGenerator } from '../utils/test-data-generator';
import { EmployeePreconditions } from '../fixtures/employee-preconditions';
import { TestUtils } from '@utils/test-utils';
import { Selectors, getFieldLocator } from '../utils/selectors';
import { FieldNames, ValidationMessages, ElementStates, SuccessMessages } from '../utils/constants';

/**
 * Tests run sequentially to ensure proper order and avoid conflicts
 */
test.describe.serial('User Story 2: Editing Employee Information', () => {

  test('TC_EDIT_001: Edit employee first name', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    const { employeeData } = await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    const originalFirstName = await editEmployeePage.getFirstName();
    const newFirstName = TestDataGenerator.generateNameWithPrefix('UpdFirst', 30);
    await TestUtils.updateNameField(editEmployeePage.page, FieldNames.firstName, newFirstName);
    await editEmployeePage.saveButton.waitFor({ state: ElementStates.visible, timeout: 10000 });
    await editEmployeePage.clickSave();
    await TestUtils.verify(editEmployeePage, [SuccessMessages.updated]);

    try {
      await editEmployeePage.page.waitForLoadState('networkidle', { timeout: 10000 });
    } catch {
      try {
        const toast = editEmployeePage.page.locator(`${Selectors.successToast}, ${Selectors.toastMessage}`);
        await toast.waitFor({ state: ElementStates.hidden, timeout: 10000 });
      } catch {
        await editEmployeePage.page.waitForTimeout(3000);
      }
    }

    await editEmployeePage.reloadPage();
    await editEmployeePage.waitForPageLoad();
    await editEmployeePage.page.waitForTimeout(1000);

    const savedFirstName = await editEmployeePage.getFirstName();
    expect(savedFirstName).toBe(newFirstName);
    expect(savedFirstName).not.toBe(originalFirstName);
  });

  test('TC_EDIT_002: Edit employee last name', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    const { employeeData } = await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    const originalLastName = await editEmployeePage.getLastName();

    const newLastName = TestDataGenerator.generateNameWithPrefix('UpdLast', 30);
    expect(newLastName.length).toBeLessThanOrEqual(30);

    await TestUtils.updateNameField(editEmployeePage.page, FieldNames.lastName, newLastName);

    await editEmployeePage.saveButton.waitFor({ state: ElementStates.visible, timeout: 10000 });
    await editEmployeePage.saveButton.scrollIntoViewIfNeeded();
    await editEmployeePage.page.waitForTimeout(300);
    await editEmployeePage.clickSave();

    await TestUtils.verify(editEmployeePage, [SuccessMessages.updated]);

    // Wait for network to be idle (ensures save request has completed)
    try {
      await editEmployeePage.page.waitForLoadState('networkidle', { timeout: 10000 });
    } catch {
      try {
        const toast = editEmployeePage.page.locator(`${Selectors.successToast}, ${Selectors.toastMessage}`);
        await toast.waitFor({ state: ElementStates.hidden, timeout: 10000 });
      } catch {
        await editEmployeePage.page.waitForTimeout(3000);
      }
    }
    

    await editEmployeePage.page.waitForTimeout(3000);
    const fieldValueBeforeReload = await editEmployeePage.page.locator(Selectors.lastName).inputValue();
    expect(fieldValueBeforeReload).toBe(newLastName);
    await editEmployeePage.reloadPage();
    await editEmployeePage.waitForPageLoad();
    await editEmployeePage.page.waitForTimeout(1000);

    const savedLastName = await editEmployeePage.getLastName();
    expect(savedLastName).toBe(newLastName);
    expect(savedLastName).not.toBe(originalLastName);

    const employeeNameHeader = await editEmployeePage.getEmployeeFullNameHeader();
    expect(employeeNameHeader).toContain(employeeData.firstName);
    expect(employeeNameHeader).toContain(newLastName);
  });

  test('TC_EDIT_003: Edit multiple employee fields', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    const { employeeData } = await EmployeePreconditions.createEmployeeAndOpenEdit(
        page,
        addEmployeePage,
        employeeListPage,
        editEmployeePage
    );

    const originalFirstName = await editEmployeePage.getFirstName();
    const originalLastName = await editEmployeePage.getLastName();
    const originalMiddleName = await editEmployeePage.getMiddleName();

    const newFirstName = TestDataGenerator.generateNameWithPrefix('MultiFirst', 30);
    const newMiddleName = TestDataGenerator.generateNameWithPrefix('MultiMiddle', 30);
    const newLastName = TestDataGenerator.generateNameWithPrefix('MultiLast', 30);

      // Update all three fields using the reusable method
      await TestUtils.updateNameField(editEmployeePage.page, FieldNames.firstName, newFirstName);
      await TestUtils.updateNameField(editEmployeePage.page, FieldNames.lastName, newLastName);
      await TestUtils.updateNameField(editEmployeePage.page, FieldNames.middleName, newMiddleName);

    await editEmployeePage.saveButton.waitFor({ state: ElementStates.visible, timeout: 10000 });
    await editEmployeePage.saveButton.scrollIntoViewIfNeeded();
    await editEmployeePage.page.waitForTimeout(300);
    await editEmployeePage.clickSave();

    await TestUtils.verify(editEmployeePage, [SuccessMessages.updated]);
    await editEmployeePage.page.waitForTimeout(3000);

    await editEmployeePage.reloadPage();
    await editEmployeePage.waitForPageLoad();
    await editEmployeePage.page.waitForTimeout(1000);

    const firstNameFieldAfterReload = editEmployeePage.page.locator(Selectors.firstName);
    const lastNameFieldAfterReload = editEmployeePage.page.locator(Selectors.lastName);
    const middleNameFieldAfterReload = editEmployeePage.page.locator(Selectors.middleName);
    
    await firstNameFieldAfterReload.waitFor({ state: ElementStates.visible, timeout: 10000 });
    
    const savedFirstName = await firstNameFieldAfterReload.inputValue();
    const savedLastName = await lastNameFieldAfterReload.inputValue();
    const savedMiddleName = await middleNameFieldAfterReload.inputValue();

    expect(savedFirstName).toBe(newFirstName);
    expect(savedLastName).toBe(newLastName);
    expect(savedMiddleName).toBe(newMiddleName);

    expect(savedFirstName).not.toBe(originalFirstName);
    expect(savedLastName).not.toBe(originalLastName);
    expect(savedMiddleName).not.toBe(originalMiddleName);

    const employeeNameHeader = await editEmployeePage.getEmployeeFullNameHeader();
    expect(employeeNameHeader).toContain(newFirstName);
    expect(employeeNameHeader).toContain(newLastName);
  });

  test('TC_EDIT_004: Validation - First Name cannot be empty', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    await editEmployeePage.clearFirstName();
    await editEmployeePage.clickSave();
    await page.waitForTimeout(1500);

    await TestUtils.verifyFieldValidationError(editEmployeePage, FieldNames.firstName, ValidationMessages.required);
  });

  test('TC_EDIT_005: Validation - Last Name cannot be empty', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    await editEmployeePage.clearLastName();
    await editEmployeePage.clickSave();
    await page.waitForTimeout(1500);
    
    await TestUtils.verifyFieldValidationError(editEmployeePage, FieldNames.lastName, ValidationMessages.required);
  });

  test('TC_EDIT_006: Validation - First Name and Last Name cannot be empty', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    await editEmployeePage.clearFirstName();
    await editEmployeePage.clearLastName();
    await editEmployeePage.clickSave();
    await page.waitForTimeout(1500);

    await TestUtils.verifyFieldValidationError(editEmployeePage, FieldNames.firstName, ValidationMessages.required);
    await TestUtils.verifyFieldValidationError(editEmployeePage, FieldNames.lastName, ValidationMessages.required);
  });

  test('TC_EDIT_007: Data Uniqueness - Employee ID must be unique', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    const randomNum = Math.floor(Math.random() * 9999);
    const testEmployeeId = `${randomNum}`;
    await EmployeePreconditions.createEmployeeWithId(
      page,
      addEmployeePage,
      testEmployeeId
    );

    const { employeeData: secondEmployee } = await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    const url = page.url();
    const match = url.match(/employeeId[=/](\d+)/);
    const secondEmployeeId = match && match[1] ? match[1] : '';

    await editEmployeePage.waitForPageLoad();
    await editEmployeePage.updateEmployeeId(testEmployeeId);
    await editEmployeePage.clickSave();
    await page.waitForTimeout(2000);

    let errorText = '';
    let errorFound = false;
    
    try {
      const validationErrorLocator = page.locator(Selectors.validationError).filter({ hasText: /already exists/i });
      await validationErrorLocator.waitFor({ state: ElementStates.visible, timeout: 10000 });
      errorText = await validationErrorLocator.textContent() || '';
      errorFound = true;
    } catch {
      const allErrors = page.locator(Selectors.validationError);
      const count = await allErrors.count();
      for (let i = 0; i < count; i++) {
        const text = await allErrors.nth(i).textContent();
        if (text && text.toLowerCase().includes('already exists')) {
          errorText = text;
          errorFound = true;
          break;
        }
      }
    }

    expect(errorFound).toBe(true);
    expect(errorText.toLowerCase()).toContain('employee id already exists');
  });

  test('TC_EDIT_008: Cancel edit - Changes not saved', async ({ page, authenticatedContext }) => {
    const { addEmployeePage, employeeListPage, editEmployeePage } = authenticatedContext;

    const { employeeData } = await EmployeePreconditions.createEmployeeAndOpenEdit(
      page,
      addEmployeePage,
      employeeListPage,
      editEmployeePage
    );

    const originalFirstName = await editEmployeePage.getFirstName();
    const newFirstName = `CancelledName${TestDataGenerator.generateUniqueId()}`;
    await editEmployeePage.updateFirstName(newFirstName);
    await editEmployeePage.clickCancel();
    await page.waitForURL('**/pim/viewEmployeeList**', { timeout: 30000 });

    await employeeListPage.searchEmployeeByName(employeeData.firstName);
    await employeeListPage.clickEditFirstEmployee();
    await editEmployeePage.waitForPageLoad();

    const currentFirstName = await editEmployeePage.getFirstName();
    expect(currentFirstName).toBe(originalFirstName);
  });
});
