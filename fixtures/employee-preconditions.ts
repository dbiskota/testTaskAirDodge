import { Page } from '@playwright/test';
import { OrangeHRMAddEmployeePage } from '../pages/orangehrm-add-employee-page';
import { OrangeHRMEmployeeListPage } from '../pages/orangehrm-employee-list-page';
import { OrangeHRMEditEmployeePage } from '../pages/orangehrm-edit-employee-page';
import { TestDataGenerator, EmployeeData } from '../utils/test-data-generator';

/**
 * Helper functions for employee test preconditions
 */
export class EmployeePreconditions {
  /**
   * Create an employee and navigate to their edit page
   * @param page - Playwright page object
   * @param addEmployeePage - Add Employee page object
   * @param employeeListPage - Employee List page object
   * @param editEmployeePage - Edit Employee page object
   * @param employeeData - Optional employee data. If not provided, will be generated
   * @param employeeId - Optional employee ID. If provided, will be used when creating the employee
   * @returns Object containing employee data and page objects
   */
  static async createEmployeeAndOpenEdit(
    page: Page,
    addEmployeePage: OrangeHRMAddEmployeePage,
    employeeListPage: OrangeHRMEmployeeListPage,
    editEmployeePage: OrangeHRMEditEmployeePage,
    employeeData?: EmployeeData,
    employeeId?: string
  ): Promise<{
    employeeData: EmployeeData;
    editEmployeePage: OrangeHRMEditEmployeePage;
  }> {
    // Generate employee data if not provided
    const empData = employeeData || TestDataGenerator.generateEmployeeData();

    // Create employee
    await addEmployeePage.navigateViaPIM();
    
    // If employeeId is provided, fill it before saving
    if (employeeId) {
      await addEmployeePage.fillFirstName(empData.firstName);
      await addEmployeePage.fillLastName(empData.lastName!);
      if (empData.middleName) {
        await addEmployeePage.fillMiddleName(empData.middleName);
      }
      await addEmployeePage.fillEmployeeId(employeeId);
      await addEmployeePage.clickSave();
    } else {
      // Use the standard method if no employeeId is provided
      await addEmployeePage.addEmployee(
        empData.firstName,
        empData.lastName!,
        empData.middleName
      );
    }

    // Wait for employee to be created - use longer timeout to match global test timeout
    await page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 60000 });

    // Navigate to Employee List and search for the employee by name
    await employeeListPage.navigateToEmployeeList();
    await employeeListPage.searchEmployeeByName(empData.firstName);

    // Click Edit button on the found employee
    await employeeListPage.clickEditFirstEmployee();
    await editEmployeePage.waitForPageLoad();

    return {
      employeeData: empData,
      editEmployeePage,
    };
  }


  /**
   * Create an employee with a specific Employee ID
   */
  static async createEmployeeWithId(
    page: Page,
    addEmployeePage: OrangeHRMAddEmployeePage,
    employeeId: string,
    employeeData?: EmployeeData
  ): Promise<EmployeeData> {
    const empData = employeeData || TestDataGenerator.generateEmployeeData();

    await addEmployeePage.navigateViaPIM();
    await addEmployeePage.fillFirstName(empData.firstName);
    await addEmployeePage.fillLastName(empData.lastName!);
    if (empData.middleName) {
      await addEmployeePage.fillMiddleName(empData.middleName);
    }
    await addEmployeePage.fillEmployeeId(employeeId);
    await addEmployeePage.clickSave();

    // Wait for employee to be created - use longer timeout to match global test timeout
    await page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 60000 });

    return empData;
  }

}
