# Mathematics Quiz Game - Testing Checklist

This comprehensive checklist covers all aspects of testing for the Mathematics Quiz Game application.

## Table of Contents
- [Backend API Tests](#backend-api-tests)
- [Frontend Tests](#frontend-tests)
- [Integration Tests](#integration-tests)
- [Browser Compatibility](#browser-compatibility)
- [Responsive Design](#responsive-design)
- [Performance Tests](#performance-tests)
- [Security Tests](#security-tests)
- [Accessibility Tests](#accessibility-tests)

---

## Backend API Tests

### Authentication Endpoints

#### POST /api/auth/register
- [ ] Successfully register with valid credentials
- [ ] Reject registration with duplicate username
- [ ] Reject registration with duplicate email
- [ ] Reject registration with invalid email format
- [ ] Reject registration with weak password
- [ ] Reject registration with missing required fields
- [ ] Return proper JWT token on success
- [ ] Return user object without password
- [ ] Status code: 201 on success, 400 on validation error, 409 on conflict

#### POST /api/auth/login
- [ ] Successfully login with valid username and password
- [ ] Successfully login with valid email and password
- [ ] Reject login with incorrect password
- [ ] Reject login with non-existent username
- [ ] Reject login with missing credentials
- [ ] Return proper JWT token on success
- [ ] Return user object without password
- [ ] Status code: 200 on success, 401 on invalid credentials, 400 on missing fields

#### GET /api/auth/me
- [ ] Return current user profile with valid token
- [ ] Reject request without token
- [ ] Reject request with invalid token
- [ ] Reject request with expired token
- [ ] Status code: 200 on success, 401 on unauthorized

#### POST /api/auth/logout
- [ ] Successfully logout with valid token
- [ ] Handle logout without token gracefully
- [ ] Status code: 200 or 204 on success

### Question Endpoints

#### GET /api/questions/topics
- [ ] Return list of all available topics
- [ ] Return topic names and question counts
- [ ] Status code: 200 on success

#### GET /api/questions/topic/:topic
- [ ] Return questions for valid topic (algebra, geometry, etc.)
- [ ] Return empty array for topic with no questions
- [ ] Return 404 for invalid topic
- [ ] Questions include all required fields
- [ ] Status code: 200 on success, 404 on not found

#### GET /api/questions/difficulty/:level
- [ ] Return questions for easy difficulty
- [ ] Return questions for medium difficulty
- [ ] Return questions for hard difficulty
- [ ] Return empty array for difficulty with no questions
- [ ] Status code: 200 on success

#### GET /api/questions/random
- [ ] Return random questions with default count (10)
- [ ] Return specified number of questions with count parameter
- [ ] Return all available questions if count exceeds total
- [ ] Questions are randomized on each request
- [ ] Status code: 200 on success

#### GET /api/questions/:id
- [ ] Return specific question by ID
- [ ] Include question text, options, topic, difficulty
- [ ] Do NOT include correct answer in response
- [ ] Return 404 for non-existent question ID
- [ ] Status code: 200 on success, 404 on not found

### Quiz Endpoints

#### POST /api/quiz/create
- [ ] Create quiz with valid parameters (topic, difficulty, questionCount)
- [ ] Require authentication (valid JWT token)
- [ ] Return quiz ID and questions
- [ ] Questions match specified topic and difficulty
- [ ] Return specified number of questions
- [ ] Handle case where not enough questions available
- [ ] Reject request without authentication
- [ ] Status code: 201 on success, 401 on unauthorized, 400 on invalid params

#### GET /api/quiz/:id
- [ ] Return quiz details for valid quiz ID
- [ ] Require authentication
- [ ] Return quiz metadata and questions
- [ ] Only allow user to access their own quizzes
- [ ] Return 404 for non-existent quiz
- [ ] Return 403 for unauthorized access to other user's quiz
- [ ] Status code: 200 on success, 401/403 on unauthorized, 404 on not found

#### POST /api/quiz/:id/submit
- [ ] Accept answers for all quiz questions
- [ ] Require authentication
- [ ] Calculate score correctly
- [ ] Return detailed results for each question
- [ ] Indicate correct/incorrect for each answer
- [ ] Store results in database
- [ ] Reject submission for already completed quiz
- [ ] Reject submission with invalid question IDs
- [ ] Status code: 200 on success, 400 on invalid data, 401 on unauthorized

#### POST /api/quiz/:id/complete
- [ ] Mark quiz as completed
- [ ] Require authentication
- [ ] Store completion time
- [ ] Update quiz status in database
- [ ] Reject completion of already completed quiz
- [ ] Status code: 200 or 204 on success, 401 on unauthorized, 400 on invalid state

#### GET /api/quiz/history
- [ ] Return user's quiz history
- [ ] Require authentication
- [ ] Include quiz metadata (topic, difficulty, score, date)
- [ ] Sort by date (most recent first)
- [ ] Return empty array for user with no quizzes
- [ ] Status code: 200 on success, 401 on unauthorized

#### GET /api/quiz/stats
- [ ] Return user statistics
- [ ] Require authentication
- [ ] Include total quizzes taken
- [ ] Include average score
- [ ] Include best score
- [ ] Include breakdown by topic
- [ ] Include breakdown by difficulty
- [ ] Status code: 200 on success, 401 on unauthorized

---

## Frontend Tests

### Landing Page (index.html)

#### Visual Elements
- [ ] Page loads without errors
- [ ] Hero section displays correctly
- [ ] Feature cards are visible and properly styled
- [ ] Navigation menu is functional
- [ ] Footer displays correctly
- [ ] All images load properly
- [ ] Typography is consistent

#### Functionality
- [ ] "Get Started" button navigates to register page
- [ ] "Login" button navigates to login page
- [ ] All navigation links work correctly
- [ ] Smooth scrolling to sections works
- [ ] No console errors on page load

### Registration Page (register.html)

#### Visual Elements
- [ ] Registration form displays correctly
- [ ] All form fields are visible
- [ ] Labels are properly aligned
- [ ] Submit button is styled correctly
- [ ] Link to login page is visible

#### Form Validation
- [ ] Username field validates minimum length
- [ ] Email field validates email format
- [ ] Password field validates minimum length
- [ ] Password field shows/hides password toggle
- [ ] Confirm password field validates match
- [ ] Error messages display for invalid inputs
- [ ] Success message displays on successful registration

#### Functionality
- [ ] Form submits with valid data
- [ ] API call is made to /api/auth/register
- [ ] User is redirected to dashboard on success
- [ ] Error messages display on API errors
- [ ] Loading state shows during submission
- [ ] Form is disabled during submission
- [ ] "Already have an account?" link navigates to login

### Login Page (login.html)

#### Visual Elements
- [ ] Login form displays correctly
- [ ] Username/email and password fields visible
- [ ] Submit button styled correctly
- [ ] Link to register page visible

#### Form Validation
- [ ] Username/email field is required
- [ ] Password field is required
- [ ] Error messages display for empty fields
- [ ] Error messages display for invalid credentials

#### Functionality
- [ ] Form submits with valid credentials
- [ ] API call is made to /api/auth/login
- [ ] JWT token is stored in localStorage
- [ ] User is redirected to dashboard on success
- [ ] Error messages display on API errors
- [ ] Loading state shows during submission
- [ ] "Don't have an account?" link navigates to register

### Dashboard Page (dashboard.html)

#### Visual Elements
- [ ] Page loads without errors
- [ ] User greeting displays with username
- [ ] Statistics cards display correctly
- [ ] Quiz history table displays
- [ ] Topic selection dropdown populated
- [ ] Difficulty selection dropdown populated
- [ ] Question count slider works

#### Authentication
- [ ] Page redirects to login if not authenticated
- [ ] JWT token is sent with API requests
- [ ] Logout button works correctly
- [ ] Token is removed from localStorage on logout

#### Functionality
- [ ] User statistics load from API
- [ ] Quiz history loads from API
- [ ] Topic dropdown populated from API
- [ ] "Start Quiz" button creates new quiz
- [ ] Quiz configuration is validated
- [ ] User is redirected to quiz page on start
- [ ] "View Results" links work in history table
- [ ] No console errors on page load

### Quiz Page (quiz.html)

#### Visual Elements
- [ ] Quiz interface displays correctly
- [ ] Timer displays and counts down
- [ ] Question counter shows current/total
- [ ] Question text displays clearly
- [ ] Answer options are properly styled
- [ ] Progress bar updates correctly
- [ ] Navigation buttons (Previous/Next) visible

#### Timer Functionality
- [ ] Timer starts when quiz loads
- [ ] Timer counts down correctly
- [ ] Timer displays in MM:SS format
- [ ] Warning shown when time is low (< 1 minute)
- [ ] Quiz auto-submits when timer reaches 0
- [ ] Timer pauses when quiz is submitted

#### Question Navigation
- [ ] "Next" button advances to next question
- [ ] "Previous" button goes to previous question
- [ ] "Previous" disabled on first question
- [ ] "Next" changes to "Submit" on last question
- [ ] Question counter updates correctly
- [ ] Progress bar updates on navigation

#### Answer Selection
- [ ] Only one answer can be selected per question
- [ ] Selected answer is visually highlighted
- [ ] Answer selection persists when navigating
- [ ] All questions can be answered
- [ ] Unanswered questions are tracked

#### Quiz Submission
- [ ] Submit button works on last question
- [ ] Confirmation dialog shown before submit
- [ ] All answers are sent to API
- [ ] Loading state shown during submission
- [ ] User redirected to results page on success
- [ ] Error message shown on API failure

### Results Page (results.html)

#### Visual Elements
- [ ] Results page displays correctly
- [ ] Score displayed prominently
- [ ] Percentage calculated correctly
- [ ] Pass/fail status shown
- [ ] Time taken displayed
- [ ] Question-by-question breakdown shown
- [ ] Correct answers highlighted in green
- [ ] Incorrect answers highlighted in red

#### Functionality
- [ ] Results load from API or localStorage
- [ ] Each question shows user's answer
- [ ] Each question shows correct answer
- [ ] Explanation shown for each question
- [ ] "Take Another Quiz" button navigates to dashboard
- [ ] "View Dashboard" button navigates to dashboard
- [ ] Results can be shared (if implemented)
- [ ] No console errors on page load

---

## Integration Tests

### End-to-End User Flows

#### New User Registration Flow
1. [ ] Navigate to landing page
2. [ ] Click "Get Started" button
3. [ ] Fill registration form with valid data
4. [ ] Submit registration
5. [ ] Verify redirect to dashboard
6. [ ] Verify user is logged in
7. [ ] Verify JWT token in localStorage

#### Returning User Login Flow
1. [ ] Navigate to login page
2. [ ] Enter valid credentials
3. [ ] Submit login form
4. [ ] Verify redirect to dashboard
5. [ ] Verify user statistics displayed
6. [ ] Verify quiz history displayed

#### Complete Quiz Flow
1. [ ] Login as existing user
2. [ ] Navigate to dashboard
3. [ ] Select topic, difficulty, and question count
4. [ ] Click "Start Quiz"
5. [ ] Verify redirect to quiz page
6. [ ] Verify timer starts
7. [ ] Answer all questions
8. [ ] Submit quiz
9. [ ] Verify redirect to results page
10. [ ] Verify score calculated correctly
11. [ ] Verify results saved in history

#### Quiz History Flow
1. [ ] Login as user with quiz history
2. [ ] Navigate to dashboard
3. [ ] Verify quiz history table populated
4. [ ] Click "View Results" on a quiz
5. [ ] Verify redirect to results page
6. [ ] Verify correct quiz results displayed

#### Logout Flow
1. [ ] Login as user
2. [ ] Navigate to dashboard
3. [ ] Click logout button
4. [ ] Verify redirect to landing page
5. [ ] Verify JWT token removed from localStorage
6. [ ] Verify cannot access protected pages

---

## Browser Compatibility

### Desktop Browsers

#### Google Chrome (Latest)
- [ ] All pages load correctly
- [ ] All functionality works
- [ ] CSS renders properly
- [ ] JavaScript executes without errors
- [ ] Forms submit correctly
- [ ] API calls work

#### Mozilla Firefox (Latest)
- [ ] All pages load correctly
- [ ] All functionality works
- [ ] CSS renders properly
- [ ] JavaScript executes without errors
- [ ] Forms submit correctly
- [ ] API calls work

#### Microsoft Edge (Latest)
- [ ] All pages load correctly
- [ ] All functionality works
- [ ] CSS renders properly
- [ ] JavaScript executes without errors
- [ ] Forms submit correctly
- [ ] API calls work

#### Safari (Latest)
- [ ] All pages load correctly
- [ ] All functionality works
- [ ] CSS renders properly
- [ ] JavaScript executes without errors
- [ ] Forms submit correctly
- [ ] API calls work

### Mobile Browsers

#### Chrome Mobile (Android)
- [ ] All pages load correctly
- [ ] Touch interactions work
- [ ] Forms are usable
- [ ] Navigation works

#### Safari Mobile (iOS)
- [ ] All pages load correctly
- [ ] Touch interactions work
- [ ] Forms are usable
- [ ] Navigation works

---

## Responsive Design

### Mobile (320px - 767px)

#### Landing Page
- [ ] Hero section stacks vertically
- [ ] Feature cards stack vertically
- [ ] Navigation collapses to hamburger menu
- [ ] Text is readable
- [ ] Buttons are tappable (min 44x44px)
- [ ] Images scale appropriately

#### Forms (Register/Login)
- [ ] Form fields are full width
- [ ] Labels are visible
- [ ] Buttons are full width
- [ ] Error messages display correctly
- [ ] Keyboard doesn't obscure inputs

#### Dashboard
- [ ] Statistics cards stack vertically
- [ ] Quiz history table scrolls horizontally
- [ ] Quiz configuration form is usable
- [ ] Dropdowns work on mobile

#### Quiz Page
- [ ] Timer is visible
- [ ] Question text is readable
- [ ] Answer options are tappable
- [ ] Navigation buttons are accessible
- [ ] Progress bar is visible

#### Results Page
- [ ] Score is prominently displayed
- [ ] Question breakdown is readable
- [ ] Buttons are accessible

### Tablet (768px - 1023px)

#### All Pages
- [ ] Layout adapts to tablet width
- [ ] Two-column layouts where appropriate
- [ ] Touch targets are adequate
- [ ] Navigation is accessible
- [ ] Content is readable

### Desktop (1024px+)

#### All Pages
- [ ] Full desktop layout displays
- [ ] Multi-column layouts work
- [ ] Hover states work
- [ ] Content is centered/contained
- [ ] Wide screens handled gracefully

---

## Performance Tests

### Page Load Times
- [ ] Landing page loads in < 2 seconds
- [ ] Dashboard loads in < 3 seconds
- [ ] Quiz page loads in < 2 seconds
- [ ] Results page loads in < 2 seconds

### API Response Times
- [ ] Authentication endpoints respond in < 500ms
- [ ] Question endpoints respond in < 300ms
- [ ] Quiz creation responds in < 500ms
- [ ] Quiz submission responds in < 1 second

### Resource Optimization
- [ ] CSS files are minified (if applicable)
- [ ] JavaScript files are minified (if applicable)
- [ ] Images are optimized
- [ ] No unnecessary API calls
- [ ] LocalStorage used appropriately

### Database Performance
- [ ] Queries execute efficiently
- [ ] Indexes are used where appropriate
- [ ] No N+1 query problems
- [ ] Connection pooling works

---

## Security Tests

### Authentication & Authorization
- [ ] Passwords are hashed (bcrypt)
- [ ] JWT tokens are properly signed
- [ ] Token expiration is enforced
- [ ] Protected routes require authentication
- [ ] Users can only access their own data
- [ ] SQL injection is prevented (parameterized queries)

### Input Validation
- [ ] All user inputs are validated on backend
- [ ] Email format is validated
- [ ] Password strength is enforced
- [ ] SQL injection attempts are blocked
- [ ] XSS attempts are sanitized
- [ ] CSRF protection (if applicable)

### Data Protection
- [ ] Passwords are never returned in API responses
- [ ] Sensitive data is not logged
- [ ] HTTPS is used (in production)
- [ ] CORS is properly configured
- [ ] Rate limiting is implemented (if applicable)

### Session Management
- [ ] JWT tokens expire appropriately
- [ ] Logout invalidates tokens (if implemented)
- [ ] Concurrent sessions are handled
- [ ] Token refresh works (if implemented)

---

## Accessibility Tests

### Keyboard Navigation
- [ ] All interactive elements are keyboard accessible
- [ ] Tab order is logical
- [ ] Focus indicators are visible
- [ ] Forms can be submitted with Enter key
- [ ] Modals can be closed with Escape key

### Screen Reader Compatibility
- [ ] All images have alt text
- [ ] Form labels are properly associated
- [ ] ARIA labels used where appropriate
- [ ] Page structure is semantic (headings, landmarks)
- [ ] Error messages are announced

### Visual Accessibility
- [ ] Color contrast meets WCAG AA standards
- [ ] Text is resizable
- [ ] Focus indicators are visible
- [ ] No information conveyed by color alone
- [ ] Font sizes are readable

### Form Accessibility
- [ ] All form fields have labels
- [ ] Error messages are clear
- [ ] Required fields are indicated
- [ ] Placeholder text is not used as labels
- [ ] Form validation is accessible

---

## Test Execution Log

### Date: ___________
### Tester: ___________

| Test Category | Tests Passed | Tests Failed | Notes |
|---------------|--------------|--------------|-------|
| Backend API   |              |              |       |
| Frontend      |              |              |       |
| Integration   |              |              |       |
| Browser Compat|              |              |       |
| Responsive    |              |              |       |
| Performance   |              |              |       |
| Security      |              |              |       |
| Accessibility |              |              |       |

### Critical Issues Found:
1. 
2. 
3. 

### Minor Issues Found:
1. 
2. 
3. 

### Recommendations:
1. 
2. 
3. 

---

## Sign-off

- [ ] All critical tests passed
- [ ] All critical bugs fixed
- [ ] Performance meets requirements
- [ ] Security requirements met
- [ ] Accessibility requirements met
- [ ] Documentation is complete

**Tested by:** ___________________  
**Date:** ___________________  
**Approved by:** ___________________  
**Date:** ___________________