/**
 * Test Data Generator for Employee Data
 * Generates unique test data to avoid collisions in parallel execution
 */

export interface EmployeeData {
  firstName: string;
  lastName: string;
  middleName?: string;
  employeeId?: string;
}

export interface EmployeeWithLoginData extends EmployeeData {
  username: string;
  password: string;
  confirmPassword: string;
  enableStatus?: boolean;
}

/**
 * Generate unique identifier for test data
 */
function generateUniqueId(): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  const workerId = process.env.PLAYWRIGHT_WORKER_INDEX || '0';
  const processId = process.pid.toString().slice(-4);
  return `${timestamp}-${workerId}-${processId}-${random}`;
}

/**
 * Test Data Generator class
 */
export class TestDataGenerator {
  /**
   * Generate unique identifier for test data
   */
  static generateUniqueId(): string {
    return generateUniqueId();
  }

  /**
   * Generate a name (firstName, lastName, middleName) that doesn't exceed maxLength characters
   * @param prefix - The prefix for the name (e.g., "UpdFirst", "UpdLast")
   * @param maxLength - Maximum length of the name (default: 30)
   * @returns A unique name with the prefix and unique ID, truncated to maxLength
   */
  static generateNameWithPrefix(prefix: string, maxLength: number = 30): string {
    const uniqueId = this.generateUniqueId();
    const availableLength = maxLength - prefix.length;
    const truncatedId = uniqueId.substring(0, Math.min(uniqueId.length, availableLength));
    return `${prefix}${truncatedId}`.substring(0, maxLength);
  }

  /**
   * Generate employee data with unique identifiers
   */
  static generateEmployeeData(overrides?: Partial<EmployeeData>): EmployeeData {
    const uniqueId = generateUniqueId();
    return {
      firstName: `John${uniqueId}`,
      lastName: `Doe${uniqueId}`,
      middleName: `Middle${uniqueId}`,
      employeeId: `EMP${uniqueId}`,
      ...overrides,
    };
  }

  /**
   * Generate minimal employee data (only required fields)
   */
  static generateMinimalEmployeeData(overrides?: Partial<EmployeeData>): EmployeeData {
    const uniqueId = generateUniqueId();
    return {
      firstName: `First${uniqueId}`,
      lastName: `Last${uniqueId}`,
      ...overrides,
    };
  }

  /**
   * Generate employee data with login credentials
   */
  static generateEmployeeWithLogin(overrides?: Partial<EmployeeWithLoginData>): EmployeeWithLoginData {
    const employeeData = this.generateEmployeeData();
    const uniqueId = generateUniqueId();
    const password = `P@ssw0rd${uniqueId}`;
    
    return {
      ...employeeData,
      username: `user${uniqueId}`,
      password: password,
      confirmPassword: password,
      enableStatus: true,
      ...overrides,
    };
  }
}
