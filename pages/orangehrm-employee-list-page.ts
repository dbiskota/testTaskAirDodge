import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';
import { ElementStates } from '../utils/constants';

/**
 * OrangeHRM Employee List Page Object Model
 * Handles all interactions with the Employee List page
 */
export class OrangeHRMEmployeeListPage extends BasePage {
  // Search fields
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // Results
  readonly employeeTable: Locator;
  readonly employeeRows: Locator;
  readonly editButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Search fields
    this.employeeNameInput = page.getByPlaceholder('Type for hints...').first()
      .or(page.locator('input[placeholder*="Type for hints" i]').first());
    this.employeeIdInput = page.locator('div').filter({ hasText: /^Employee Id$/ }).locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });

    // Results table
    this.employeeTable = page.locator('.oxd-table').first();
    this.employeeRows = page.locator('.oxd-table-body .oxd-table-row');
    // Edit button - will be located per row
    this.editButton = page.getByRole('button', { name: /edit/i });
  }

  /**
   * Navigate to Employee List page via PIM menu
   */
  async navigateViaPIM(): Promise<void> {
    // Click on PIM menu
    await this.page.getByRole('link', { name: 'PIM' }).click();
    
    // Wait for PIM page to load
    try {
      await this.page.waitForLoadState('load', { timeout: 10000 });
    } catch {
      // Continue if load times out
    }
    
    // Click on Employee List
    await this.page.getByRole('link', { name: 'Employee List' }).click();
    
    // Wait for any loader to disappear
    try {
      const loader = this.page.locator('.oxd-form-loader');
      await loader.waitFor({ state: ElementStates.hidden, timeout: 10000 });
    } catch {
      // Loader might not be present
    }
    
    // Wait for the employee list to be visible
    await this.employeeNameInput.waitFor({ state: ElementStates.visible, timeout: 10000 });
  }

  /**
   * Navigate to Employee List page
   */
  async navigateToEmployeeList(): Promise<void> {
    await this.navigateViaPIM();
  }

  /**
   * Search for employee by name
   */
  async searchEmployeeByName(employeeName: string): Promise<void> {
    // Type employee name in the search field
    await this.employeeNameInput.fill(employeeName);
    
    // Wait for autocomplete suggestions
    await this.page.waitForTimeout(1000);
    
    // Click on the first suggestion if available
    try {
      const suggestion = this.page.locator('.oxd-autocomplete-dropdown').first();
      await suggestion.waitFor({ state: ElementStates.visible, timeout: 2000 });
      await suggestion.locator('.oxd-autocomplete-option').first().click();
    } catch {
      // No suggestions, continue
    }
    
    // Click search button
    await this.searchButton.click();
    
    // Wait for results to load
    await this.page.waitForTimeout(2000);
    
    // Wait for any loader to disappear
    try {
      const loader = this.page.locator('.oxd-form-loader');
      await loader.waitFor({ state: ElementStates.hidden, timeout: 10000 });
    } catch {
      // Loader might not be present
    }
  }

  /**
   * Search for employee by ID
   */
  async searchEmployeeById(employeeId: string): Promise<void> {
    // Fill Employee ID field
    await this.employeeIdInput.fill(employeeId);
    
    // Click search button
    await this.searchButton.click();
    
    // Wait for results to load
    await this.page.waitForTimeout(2000);
    
    // Wait for any loader to disappear
    try {
      const loader = this.page.locator('.oxd-form-loader');
      await loader.waitFor({ state: ElementStates.hidden, timeout: 10000 });
    } catch {
      // Loader might not be present
    }
  }

  /**
   * Check if an employee is displayed in the table by ID
   */
  async isEmployeeDisplayed(employeeId: string): Promise<boolean> {
    const row = this.page.locator(`div.oxd-table-row:has-text("${employeeId}")`);
    return await row.isVisible().catch(() => false);
  }

  /**
   * Get employee row count
   */
  async getEmployeeRowCount(): Promise<number> {
    await this.employeeRows.first().waitFor({ state: ElementStates.visible, timeout: 5000 }).catch(() => {
      // No rows found
    });
    return await this.employeeRows.count();
  }

  /**
   * Click Edit button for the first employee in results
   */
  async clickEditFirstEmployee(): Promise<void> {
    // Wait for table to load and check if we have results
    try {
      await this.employeeRows.first().waitFor({ state: ElementStates.visible, timeout: 10000 });
    } catch {
      // Check if "No Records Found" message is displayed
      const noRecordsMessage = this.page.getByText('No Records Found');
      if (await noRecordsMessage.isVisible().catch(() => false)) {
        throw new Error('No employee records found in the table. Search may have returned no results.');
      }
      throw new Error('Employee table did not load or no rows found');
    }
    
    // Get row count to verify we have results
    const rowCount = await this.employeeRows.count();
    if (rowCount === 0) {
      throw new Error('No employee rows found in the table');
    }
    
    // Find edit button in the first row
    const firstRow = this.employeeRows.first();
    
    // Try multiple strategies to find the edit button (pencil icon button)
    let editBtn: Locator | null = null;
    
    // Strategy 1: Find button containing pencil icon (bi-pencil-fill) - most reliable for OrangeHRM
    try {
      editBtn = firstRow.locator('button:has(i.bi-pencil-fill)').first();
      await editBtn.waitFor({ state: ElementStates.visible, timeout: 3000 });
    } catch {
      // Strategy 2: Find by icon class in the row
      try {
        const pencilIcon = firstRow.locator('i.bi-pencil-fill').first();
        await pencilIcon.waitFor({ state: ElementStates.visible, timeout: 3000 });
        editBtn = pencilIcon.locator('..'); // Parent button
        await editBtn.waitFor({ state: ElementStates.visible, timeout: 3000 });
      } catch {
        // Strategy 3: Find by button class (oxd-icon-button oxd-table-cell-action-space)
        try {
          editBtn = firstRow.locator('button.oxd-icon-button.oxd-table-cell-action-space').first();
          await editBtn.waitFor({ state: ElementStates.visible, timeout: 3000 });
        } catch {
          // Strategy 4: Try to find by role with name (fallback)
          try {
            editBtn = firstRow.getByRole('button', { name: /edit/i });
            await editBtn.waitFor({ state: ElementStates.visible, timeout: 3000 });
          } catch {
            // Strategy 5: Find first button in the last cell (action buttons are usually in the last column)
            try {
              const cells = firstRow.locator('.oxd-table-cell');
              const cellCount = await cells.count();
              if (cellCount > 0) {
                const lastCell = cells.nth(cellCount - 1);
                editBtn = lastCell.locator('button.oxd-icon-button').first();
                await editBtn.waitFor({ state: ElementStates.visible, timeout: 3000 });
              }
            } catch {
              throw new Error('Could not find Edit button (pencil icon) in the first employee row');
            }
          }
        }
      }
    }
    
    if (!editBtn) {
      throw new Error('Could not find Edit button in the first employee row');
    }
    
    // Scroll into view if needed
    await editBtn.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(300); // Small wait for stability
    
    await editBtn.click();
    
    // Wait for navigation to edit page
    await this.page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 30000 });
  }

  /**
   * Click Edit button for a specific employee by ID
   */
  async clickEditButton(employeeId: string): Promise<void> {
    if (!employeeId || employeeId.trim() === '') {
      throw new Error('Employee ID cannot be empty when calling clickEditButton');
    }
    
    // Wait for the employee row with the specific ID in the ID column
    // Employee ID is typically in the second column (index 1)
    // Use a more specific locator to target the ID column
    const rows = this.employeeRows;
    const rowCount = await rows.count();
    
    let foundRow: Locator | null = null;
    
    // Search through rows to find the one with matching employee ID
    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const cells = row.locator('.oxd-table-cell');
      // Employee ID is typically in the 2nd column (index 1)
      try {
        const idCell = cells.nth(1);
        const cellText = await idCell.textContent();
        if (cellText && cellText.trim() === employeeId.trim()) {
          foundRow = row;
          break;
        }
      } catch {
        // Continue to next row
        continue;
      }
    }
    
    if (!foundRow) {
      // Fallback: Use text-based search (less reliable but sometimes works)
      foundRow = this.page.locator(`div.oxd-table-row:has-text("${employeeId}")`).first();
      try {
        await foundRow.waitFor({ state: ElementStates.visible, timeout: 5000 });
      } catch {
        throw new Error(`Employee with ID "${employeeId}" not found in the table`);
      }
    }
    
    // Find edit button in that row
    const editBtn = foundRow.locator('button').filter({ hasText: /edit/i }).first()
      .or(foundRow.getByRole('button', { name: /edit/i }));
    
    await editBtn.waitFor({ state: ElementStates.visible, timeout: 5000 });
    await editBtn.click();
    
    // Wait for navigation to edit page
    await this.page.waitForURL('**/pim/viewPersonalDetails/**', { timeout: 30000 });
  }

  /**
   * Click Edit button for employee by name
   */
  async clickEditEmployeeByName(employeeName: string): Promise<void> {
    // Search for the employee first
    await this.searchEmployeeByName(employeeName);
    
    // Click edit on the found employee
    await this.clickEditFirstEmployee();
  }
}
