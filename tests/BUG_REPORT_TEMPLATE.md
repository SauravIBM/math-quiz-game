# Bug Report Template

Use this template to report bugs or issues found during testing or usage of the Mathematics Quiz Game.

---

## Bug Report #[NUMBER]

**Date Reported:** [YYYY-MM-DD]  
**Reported By:** [Your Name]  
**Status:** [ ] Open / [ ] In Progress / [ ] Resolved / [ ] Closed  
**Priority:** [ ] Critical / [ ] High / [ ] Medium / [ ] Low  
**Severity:** [ ] Blocker / [ ] Major / [ ] Minor / [ ] Trivial

---

## Summary

**Brief Description:**
[One-line summary of the bug]

---

## Environment

**Operating System:**
- [ ] Windows 10/11
- [ ] macOS (version: _______)
- [ ] Linux (distribution: _______)
- [ ] Other: _______________

**Browser:**
- [ ] Chrome (version: _______)
- [ ] Firefox (version: _______)
- [ ] Safari (version: _______)
- [ ] Edge (version: _______)
- [ ] Other: _______________

**Node.js Version:**
```
[Output of: node --version]
```

**Application Version/Commit:**
```
[Git commit hash or version number]
```

**Screen Resolution:**
```
[e.g., 1920x1080, 1366x768, Mobile 375x667]
```

---

## Bug Details

### Category
- [ ] Backend API
- [ ] Frontend UI
- [ ] Database
- [ ] Authentication
- [ ] Quiz Functionality
- [ ] Performance
- [ ] Security
- [ ] Accessibility
- [ ] Other: _______________

### Component/Module
```
[e.g., Login Page, Quiz Submission, User Registration, etc.]
```

### Affected Endpoint/Page
```
[e.g., /api/auth/login, frontend/quiz.html, etc.]
```

---

## Steps to Reproduce

**Prerequisites:**
```
[Any setup required before reproducing the bug]
```

**Steps:**
1. 
2. 
3. 
4. 
5. 

---

## Expected Behavior

**What should happen:**
```
[Describe the expected behavior]
```

---

## Actual Behavior

**What actually happens:**
```
[Describe what actually happens]
```

---

## Visual Evidence

**Screenshots:**
```
[Attach or link to screenshots]
```

**Screen Recording:**
```
[Link to video if applicable]
```

**Console Output:**
```
[Paste browser console errors or server logs]
```

**Network Tab:**
```
[Paste relevant network requests/responses if applicable]
```

---

## Error Messages

**Browser Console Errors:**
```javascript
// Paste any JavaScript errors from browser console (F12)

```

**Server Logs:**
```
// Paste any relevant server error logs

```

**API Response:**
```json
// Paste the API error response if applicable

```

---

## Reproducibility

**How often does this occur?**
- [ ] Always (100%)
- [ ] Frequently (75%)
- [ ] Sometimes (50%)
- [ ] Rarely (25%)
- [ ] Once

**Can you reproduce it consistently?**
- [ ] Yes
- [ ] No
- [ ] Sometimes

---

## Impact

**User Impact:**
```
[Describe how this affects users]
```

**Business Impact:**
```
[Describe any business/functional impact]
```

**Workaround Available:**
- [ ] Yes (describe below)
- [ ] No

**Workaround Description:**
```
[If a workaround exists, describe it here]
```

---

## Technical Analysis

**Root Cause (if known):**
```
[Describe the technical cause if identified]
```

**Affected Code:**
```javascript
// File: path/to/file.js
// Lines: XX-YY

// Paste relevant code snippet

```

**Related Issues:**
```
[Link to related bug reports or issues]
```

---

## Suggested Fix

**Proposed Solution:**
```
[Describe how you think this could be fixed]
```

**Code Changes (if applicable):**
```javascript
// Suggested code changes

```

---

## Testing Notes

**Test Cases Affected:**
```
[List any test cases that fail due to this bug]
```

**Regression Risk:**
- [ ] High - Could affect multiple features
- [ ] Medium - Could affect related features
- [ ] Low - Isolated to this feature
- [ ] None - No regression risk

---

## Additional Information

**Related Features:**
```
[List any related features or functionality]
```

**Dependencies:**
```
[List any dependencies that might be involved]
```

**Notes:**
```
[Any additional notes or observations]
```

---

## Resolution

**Fixed By:** [Name]  
**Fix Date:** [YYYY-MM-DD]  
**Fix Commit:** [Git commit hash]

**Solution Description:**
```
[Describe how the bug was fixed]
```

**Code Changes:**
```javascript
// File: path/to/file.js
// Changes made:

```

**Testing Performed:**
```
[Describe testing done to verify the fix]
```

**Verified By:** [Name]  
**Verification Date:** [YYYY-MM-DD]

---

## Example Bug Reports

### Example 1: Login Failure

**Summary:** Users cannot login with valid credentials

**Environment:**
- OS: Windows 11
- Browser: Chrome 120.0
- Node.js: v18.17.0

**Steps to Reproduce:**
1. Navigate to login page
2. Enter valid username: "testuser"
3. Enter valid password: "Test123!@#"
4. Click "Login" button

**Expected:** User should be logged in and redirected to dashboard

**Actual:** Error message "Invalid credentials" appears, user remains on login page

**Console Error:**
```javascript
POST http://localhost:3000/api/auth/login 401 (Unauthorized)
Error: Invalid credentials
```

**Priority:** Critical  
**Severity:** Blocker

---

### Example 2: Timer Display Issue

**Summary:** Quiz timer shows incorrect format on mobile devices

**Environment:**
- OS: iOS 16
- Browser: Safari Mobile
- Screen: 375x667

**Steps to Reproduce:**
1. Login to application
2. Start a new quiz
3. Observe timer display

**Expected:** Timer should display as "10:00" (MM:SS format)

**Actual:** Timer displays as "600" (seconds only)

**Screenshot:** [Attach screenshot]

**Priority:** Medium  
**Severity:** Minor

**Workaround:** Timer still functions correctly, only display is affected

---

### Example 3: Database Connection Error

**Summary:** Server crashes when database file is missing

**Environment:**
- OS: Ubuntu 22.04
- Node.js: v20.10.0

**Steps to Reproduce:**
1. Delete quiz.db file
2. Start server with `npm start`
3. Attempt to access any API endpoint

**Expected:** Server should create database or show graceful error

**Actual:** Server crashes with unhandled exception

**Server Log:**
```
Error: SQLITE_CANTOPEN: unable to open database file
    at Database.prepare (node:sqlite3:...)
    at initDatabase (backend/config/database.js:15)
```

**Priority:** High  
**Severity:** Major

**Suggested Fix:** Add database existence check and auto-initialization in server startup

---

## Bug Report Checklist

Before submitting, ensure you have:

- [ ] Filled in all required fields
- [ ] Provided clear steps to reproduce
- [ ] Included error messages and logs
- [ ] Attached screenshots/recordings if applicable
- [ ] Tested in multiple browsers (if UI bug)
- [ ] Checked for duplicate reports
- [ ] Assigned appropriate priority and severity
- [ ] Described the impact on users
- [ ] Suggested a fix (if possible)

---

## Priority Guidelines

**Critical:**
- Application crashes or is unusable
- Data loss or corruption
- Security vulnerabilities
- Complete feature failure

**High:**
- Major functionality broken
- Significant user impact
- No workaround available
- Affects multiple users

**Medium:**
- Feature partially broken
- Moderate user impact
- Workaround available
- Affects some users

**Low:**
- Minor inconvenience
- Cosmetic issues
- Minimal user impact
- Easy workaround available

---

## Severity Guidelines

**Blocker:**
- Prevents testing or usage
- No workaround possible
- Must be fixed immediately

**Major:**
- Significant functionality loss
- Difficult workaround
- Should be fixed soon

**Minor:**
- Small functionality loss
- Easy workaround
- Can be fixed in next release

**Trivial:**
- Cosmetic issue
- No functionality impact
- Can be fixed when convenient

---

## Status Definitions

**Open:** Bug reported, not yet assigned  
**In Progress:** Bug is being investigated/fixed  
**Resolved:** Fix implemented, awaiting verification  
**Closed:** Fix verified and deployed  
**Won't Fix:** Bug will not be addressed  
**Duplicate:** Same as another bug report  
**Cannot Reproduce:** Unable to reproduce the issue

---

**Last Updated:** [Date]  
**Template Version:** 1.0