# Running Playwright Tests in WebStorm

## Prerequisites

1. **Install Playwright Plugin** (if not already installed):
   - Go to `File` → `Settings` → `Plugins`
   - Search for "Playwright" and install it
   - Restart WebStorm

2. **Ensure Node.js is configured**:
   - Go to `File` → `Settings` → `Languages & Frameworks` → `Node.js`
   - Verify Node.js interpreter is set correctly

## Using Pre-configured Run Configurations

The project includes pre-configured run configurations in `.idea/runConfigurations/`:

### Available Configurations

1. **Playwright Tests** - Run all tests in headless mode
2. **Playwright Tests (Headed)** - Run all tests with browser visible
3. **Playwright UI Mode** - Interactive UI mode for test development
4. **Playwright Debug** - Debug mode with breakpoints
5. **Playwright Single Test** - Run a specific test file

### How to Use

1. Open the run configuration dropdown (top right of WebStorm)
2. Select the desired configuration
3. Click the Run or Debug button

## Running Tests from Test Files

### Method 1: Run/Debug Icons

1. Open any test file (e.g., `tests/add-employee-example.spec.ts`)
2. You'll see green play icons (▶) next to:
   - Test suite (`test.describe`)
   - Individual tests (`test`)
3. Click the icon to run that specific test or suite
4. Right-click the icon for Debug option

### Method 2: Right-Click Context Menu

1. Right-click on a test file, test suite, or individual test
2. Select:
   - **Run 'test name'** - Run the test
   - **Debug 'test name'** - Debug the test
   - **Run 'test name' with Coverage** - Run with code coverage

### Method 3: Terminal in WebStorm

Use the integrated terminal in WebStorm:

```bash
# Run all tests
npm test

# Run in headed mode
npm run test:headed

# Run in UI mode
npm run test:ui

# Debug mode
npm run test:debug

# Run specific test file
npx playwright test tests/add-employee-example.spec.ts
```

## Debugging Tests

### Setting Breakpoints

1. Open a test file
2. Click in the gutter (left margin) to set a breakpoint
3. Right-click the test and select **Debug**
4. Execution will pause at breakpoints
5. Use the Debug tool window to:
   - Inspect variables
   - Step through code (F8 - Step Over, F7 - Step Into)
   - Evaluate expressions

### Debug Configuration

The "Playwright Debug" run configuration is pre-configured. You can also:
- Add custom environment variables
- Modify Playwright options
- Set specific test files to debug

## Viewing Test Results

After running tests, WebStorm will display:
- Test results in the **Run** tool window
- Passed/Failed status for each test
- Error messages and stack traces
- Screenshots (on failure)
- Video recordings (if configured)

## Troubleshooting

### Tests not recognized

1. Ensure Playwright plugin is installed
2. Check that `playwright.config.ts` is in the project root
3. Invalidate caches: `File` → `Invalidate Caches...` → `Invalidate and Restart`

### Node.js not found

1. Go to `File` → `Settings` → `Languages & Frameworks` → `Node.js`
2. Set the Node.js interpreter path
3. Ensure npm packages are installed: `npm install`

### TypeScript errors

1. Ensure TypeScript is configured: `File` → `Settings` → `Languages & Frameworks` → `TypeScript`
2. Check `tsconfig.json` is valid
3. Restart TypeScript service: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

