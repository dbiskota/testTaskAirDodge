# Test Cases Summary

## User Story 1: Adding a New Employee

### TC_ADD_001: Add employee with valid data 
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Fill First Name, Last Name and Middle Name.
2. Click Save button.

**Expected Result:** Employee is created successfully, success toast message is displayed

---

### TC_ADD_002: Add employee with login credentials
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Fill in First Name, Last Name and Middle Name.
2. Click on the "Create Login Details" toggle.
3. Fill in Username, Password and Confirm Password.
4. Check Enable Status checkbox.
3. Click Save button.

**Expected Result:** Employee is created with login credentials, success toast message is displayed

---

### TC_ADD_003: Validation - First Name is required
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Leave First Name empty
2. Fill Last Name
3. Click Save button

**Expected Result:** Validation error message displayed for First Name field

---

### TC_ADD_004: Validation - Last Name is required
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Fill First Name
2. Leave Last Name empty
3. Click Save button

**Expected Result:** Validation error message displayed for Last Name field

---

### TC_ADD_005: Validation - First Name and Last Name are required
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Leave both First Name and Last Name empty
2. Click Save button

**Expected Result:** Validation error messages displayed for both First Name and Last Name fields

---

### TC_ADD_006: Data Uniqueness - Employee ID must be unique
**Preconditions:** User is logged in, on Add Employee page, and an employee with ID "EMP001" exists  
**Test Steps:**
1. Fill First Name and Last Name
2. Enter existing Employee ID "EMP001"
3. Click Save button

**Expected Result:** Validation error message displayed indicating Employee ID already exists

---

### TC_ADD_007: UI Confirmation - Success toast message displayed
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Fill all required employee details
2. Click Save button

**Expected Result:** Success toast message is displayed with text containing "Success" or "Saved"

---

### TC_ADD_008: Cancel operation - No employee created
**Preconditions:** User is logged in as admin and on Personnel Information Management/Add Employee page
**Test Steps:**
1. Fill employee details
2. Click Cancel button

**Expected Result:** User is redirected away from Add Employee page, no employee is created

---

## User Story 2: Editing Employee Information

### TC_EDIT_001: Edit employee first name
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Click Edit button on the founded employee
2. Update First Name field
3. Click Save button

**Expected Result:** Employee First Name is updated, success toast message displayed, changes persist after page reload

---

### TC_EDIT_002: Edit employee last name
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Click Edit button on the founded employee. 
2. Update Last Name field. 
3. Click Save button.

**Expected Result:** Employee Last Name is updated, success toast message displayed, changes persist after page reload

---

### TC_EDIT_003: Edit multiple employee fields 
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Click Edit button on the founded employee. 
2. Update First Name, Last Name, and Middle Name. 
3. Click Save button.

**Expected Result:** All updated fields are saved, success toast message displayed, all changes persist

---

### TC_EDIT_004: Validation - First Name cannot be empty
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Click Edit button on the founded employee. 
2. Clear First Name field. 
3. Click Save button.

**Expected Result:** Validation error message displayed for First Name field.

---

### TC_EDIT_005: Validation - Last Name cannot be empty
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Clear Last Name field.
2. Click Save button.

**Expected Result:** Validation error message displayed for Last Name field

---

### TC_EDIT_006: Validation - First Name and Last Name cannot be empty
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Click Edit button on the founded employee.
2. Clear both First Name and Last Name fields.
3. Click Save button.

**Expected Result:** Validation error messages displayed for both First Name and Last Name fields

---

### TC_EDIT_007: Data Uniqueness - Employee ID must be unique
**Preconditions:** 
1. User is logged in as admin, employee exists, another employee with ID "0401" exists. 
2. Fill in the Employee Name field and click on the search icon.
**Test Steps:**
1. Click Edit button on the founded employee. 
2. Update Employee ID to existing value "0401"
3. Click Save button

**Expected Result:** Validation error message displayed indicating Employee ID already exists

---

### TC_EDIT_008: Cancel edit - Changes not saved
**Preconditions:**
1. User is logged in as admin, employee exists and is displayed.
2. Fill in the Employee Name field and click on the search icon.
   **Test Steps:**
1. Click Edit button
2. Note original First Name value
3. Update First Name
4. Click Cancel button
5. Re-open employee in edit mode

**Expected Result:** Original First Name value is preserved, changes are not saved

