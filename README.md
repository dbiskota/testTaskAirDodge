# Playwright UI Test Automation Framework

Enterprise-grade test automation framework for UI testing using Playwright and TypeScript.

## Project Overview

This framework provides a scalable, maintainable solution for end-to-end UI testing with support for:
- Browser testing (Chromium)
- Page Object Model architecture
- Authentication state management
- Sequential test execution
- Comprehensive reporting (Playwright HTML + Allure)
- Advanced test analytics and history tracking

## Tech Stack

- **Playwright** - Modern browser automation
- **TypeScript** - Type-safe development
- **Node.js** - Runtime environment
- **dotenv** - Environment configuration
- **Allure Report** - Advanced test reporting with detailed analytics

## Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers (Chromium only)
npx playwright install chromium

# Note: Allure reporting is included and will generate results automatically
```

## Configuration

1. Copy environment template:
```bash
cp .env.example .env
```

2. Update `.env` with your configuration:
```
BASE_URL=https://opensource-demo.orangehrmlive.com/
ORANGEHRM_URL=https://opensource-demo.orangehrmlive.com/
ORANGEHRM_USERNAME=Admin
ORANGEHRM_PASSWORD=admin123
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=60000
```

## Running Tests

### Command Line

#### Headless Mode (Default)
```bash
npm test
```

#### Headed Mode
```bash
npm run test:headed
```

#### UI Mode (Interactive)
```bash
npm run test:ui
```

#### Debug Mode
```bash
npm run test:debug
```

#### Code Generation
```bash
npm run test:codegen
```

#### Run Specific Test File
```bash
npx playwright test tests/add-employee-test-cases.spec.ts
npx playwright test tests/edit-employee-test-cases.spec.ts
```

#### Run Specific Test
```bash
npx playwright test --grep "TC_ADD_001"
npx playwright test --grep "TC_EDIT_001"
```

### Running in WebStorm IDE

WebStorm has built-in support for Playwright tests. See [WebStorm Setup Guide](docs/webstorm-setup.md) for detailed instructions.

**Quick Start:**
1. Install the Playwright plugin (if not already installed)
2. Open any test file
3. Click the green play icon (▶) next to test suites or individual tests
4. Use right-click context menu for Run/Debug options

**Pre-configured Run Configurations:**
- Playwright Tests (headless)
- Playwright Tests (Headed)
- Playwright UI Mode
- Playwright Debug
- Playwright Single Test

Select from the run configuration dropdown in the top-right corner of WebStorm.

## Test Coverage

### User Story 1: Adding a New Employee
- **TC_ADD_001**: Add employee with valid data
- **TC_ADD_002**: Add employee with login credentials
- **TC_ADD_003**: Validation - First Name is required
- **TC_ADD_004**: Validation - Last Name is required
- **TC_ADD_005**: Validation - First Name and Last Name are required
- **TC_ADD_006**: Data Uniqueness - Employee ID must be unique
- **TC_ADD_007**: UI Confirmation - Success toast message displayed
- **TC_ADD_008**: Cancel operation - No employee created

### User Story 2: Editing Employee Information
- **TC_EDIT_001**: Edit employee first name
- **TC_EDIT_002**: Edit employee last name
- **TC_EDIT_003**: Edit multiple employee fields
- **TC_EDIT_004**: Validation - First Name cannot be empty
- **TC_EDIT_005**: Validation - Last Name cannot be empty
- **TC_EDIT_006**: Validation - First Name and Last Name cannot be empty
- **TC_EDIT_007**: Data Uniqueness - Employee ID must be unique
- **TC_EDIT_008**: Cancel edit - Changes not saved

## Reports

The framework generates multiple report formats for comprehensive test analysis:

### Playwright HTML Report
```bash
npm run test:report
```

Opens interactive HTML report with:
- Test execution timeline
- Screenshots on failure
- Video recordings
- Trace files

### View Last Playwright Report
```bash
npx playwright show-report
```

### Allure Report (Recommended)

Allure provides advanced reporting with detailed analytics, history tracking, and rich visualizations.

#### Prerequisites

Allure CLI is required to generate and view reports. It's automatically used via `npx` in the npm scripts, so no separate installation is needed.

#### Step-by-Step Guide

##### Option 1: Serve Report Directly (Recommended)

This is the easiest way to view the Allure report. It generates and opens the report automatically:

```bash
# 1. Run your tests (Allure results are automatically generated in allure-results/)
npm test

# 2. Generate and serve Allure report (opens in browser automatically)
npm run allure:serve
```

The `allure:serve` command will:
- Generate the HTML report from test results
- Start a local web server
- Automatically open the report in your default browser
- Keep the server running (press `Ctrl+C` to stop)

##### Option 2: Generate Report Then Open

If you prefer to generate the report first and open it later:

```bash
# 1. Run your tests
npm test

# 2. Generate HTML report (creates allure-report/ directory)
npm run allure:generate

# 3. Open the generated report
npm run allure:open
```

##### Option 3: Manual Allure Commands

You can also use Allure commands directly:

```bash
# Generate report
npx allure generate allure-results --clean -o allure-report

# Serve report (opens in browser)
npx allure serve allure-results

# Open previously generated report
npx allure open allure-report
```

#### Complete Workflow Example

```bash
# Step 1: Run all tests
npm test

# Step 2: View Allure report (recommended - one command)
npm run allure:serve

# Alternative: Generate and open separately
npm run allure:generate
npm run allure:open
```

#### Viewing Previous Test Results

Allure keeps history of previous test runs. To view historical reports:

```bash
# Generate report (includes history if available)
npm run allure:generate

# Open the report with history
npm run allure:open
```

#### Report Locations

- **Test Results**: `allure-results/` - Raw test results (JSON files) generated automatically during test runs
- **HTML Reports**: `allure-report/` - Generated HTML reports (created when you run `allure:generate` or `allure:serve`)

**Note**: Both directories are git-ignored by default. Commit only if you need to share reports.

**Allure Report Features:**
- 📊 **Test Execution History** - Track test results over time
- 📸 **Screenshots** - Automatic screenshots on test failures
- 🎥 **Video Recordings** - Video playback for failed tests
- 📈 **Trends & Analytics** - Performance trends and statistics
- 🏷️ **Categories** - Automatic categorization of failures
- 🔍 **Detailed Steps** - Step-by-step test execution details
- ⏱️ **Timing Information** - Execution time for each test and step
- 🌐 **Environment Info** - System and browser information

**Report Locations:**
- Allure results: `allure-results/` (automatically generated during test runs)
- Allure reports: `allure-report/` (generated when using `allure:generate` or `allure:serve`)
- Playwright reports: `playwright-report/` (generated after each test run)

## Project Structure

```
.
├── tests/                              # Test specifications
│   ├── add-employee-test-cases.spec.ts      # Add employee test cases (TC_ADD_001 to TC_ADD_008)
│   └── edit-employee-test-cases.spec.ts     # Edit employee test cases (TC_EDIT_001 to TC_EDIT_008)
├── pages/                              # Page Object Model
│   ├── base-page.ts                    # Base page class
│   ├── orangehrm-login-page.ts         # OrangeHRM login page
│   ├── orangehrm-add-employee-page.ts  # Add employee page
│   ├── orangehrm-employee-list-page.ts # Employee list page
│   └── orangehrm-edit-employee-page.ts # Edit employee page
├── fixtures/                           # Custom test fixtures
│   ├── orangehrm-fixtures.ts           # OrangeHRM specific fixtures
│   ├── employee-preconditions.ts       # Employee related precondition helpers
│   └── index.ts                        # Fixture exports
├── utils/                              # Utilities
│   ├── config.ts                       # Configuration management
│   ├── test-data-generator.ts          # Test data generation
│   └── test-utils.ts                   # Test utility functions (e.g., success toast verification)
├── docs/                               # Documentation
│   ├── test-cases-summary.md           # Test case documentation
│   └── webstorm-setup.md               # WebStorm IDE setup guide
├── playwright.config.ts                # Playwright configuration
├── tsconfig.json                       # TypeScript configuration
└── package.json                        # Dependencies and scripts
```

## Architecture

### Page Object Model (POM)
- Clean separation of concerns
- Reusable page components
- Stable locators using Playwright best practices
- Defensive waits and error handling
- Base page class for common functionality

### Test Fixtures
- **Authenticated fixtures**: Pre-logged in pages and contexts
- **Employee preconditions**: Helper methods for creating employees and setting up test data
- Reduces boilerplate code in tests

### Test Data Generation
- Unique test data generation to avoid collisions
- Configurable data generation for different scenarios
- Supports parallel test execution

### Utilities
- **TestUtils**: Reusable verification methods (e.g., success toast verification)
- **Config**: Centralized configuration management
- **TestDataGenerator**: Unique test data generation

## Best Practices

### Test Organization
- Tests are organized by user stories
- Each test file contains related test cases
- Tests run sequentially (`test.describe.serial`) to ensure proper order

### Locators
- Use semantic locators (`getByRole`, `getByText`, `getByPlaceholder`)
- Prefer stable selectors over brittle CSS/XPath
- Use fallback strategies for complex elements

### Waits and Synchronization
- Explicit waits for critical operations
- Wait for network idle after save operations
- Wait for toast messages to appear and disappear
- Reload pages to verify data persistence

### Error Handling
- Graceful error handling for optional elements
- Try-catch blocks for operations that might fail
- Meaningful error messages

### Data Validation
- Verify field values before saving
- Verify success messages after operations
- Verify data persistence after page reload

## Configuration Details

### Playwright Configuration
- **Browser**: Chromium only
- **Mode**: Headless disabled (headed mode)
- **Timeout**: 60 seconds (global test timeout)
- **Action Timeout**: 30 seconds (default)
- **Navigation Timeout**: 60 seconds
- **Retries**: 2 in CI, 0 locally
- **Workers**: 1 in CI, parallel locally

### Test Execution
- Tests run sequentially within each test suite
- Supports parallel execution across test files
- Automatic retry on failure (CI only)

## Troubleshooting

### Common Issues

#### Tests timing out
- Increase timeout in `playwright.config.ts`
- Check network connectivity
- Verify the application is accessible

#### Locator not found
- Wait for element to be visible
- Check if the element selector is correct
- Use Playwright's codegen to find correct selectors: `npm run test:codegen`

#### Tests failing randomly
- Check for race conditions
- Add explicit waits
- Verify test data uniqueness

### Debugging

#### Run tests in debug mode
```bash
npm run test:debug
```

#### Run tests with UI mode
```bash
npm run test:ui
```

#### View test traces
Traces are automatically generated on first retry. View them in the Playwright HTML report.

### Allure Report Issues

#### Allure CLI not found
If you encounter "allure: command not found", the npm scripts already use `npx`, so you don't need to install Allure CLI separately:
```bash
# The npm scripts already use npx, so just run:
npm run allure:serve

# Or manually:
npx allure serve allure-results
```

#### Allure report not opening automatically
If the report doesn't open in your browser automatically:
1. Check the terminal output for the server URL (usually `http://localhost:port`)
2. Manually open the URL in your browser
3. The server will keep running until you press `Ctrl+C`

#### Viewing Allure report after tests fail
Allure reports work even if tests fail. Simply run:
```bash
npm run allure:serve
```
This will show all test results including failures with detailed error information, screenshots, and videos.

#### No test results found
If you see "No test results found", make sure you've run tests first:
```bash
# Run tests first (generates allure-results/)
npm test

# Then view the report
npm run allure:serve
```

## Contributing

1. Follow the existing code structure
2. Use Page Object Model pattern
3. Write descriptive test names
4. Add appropriate waits and error handling
5. Update documentation as needed

## License

ISC
