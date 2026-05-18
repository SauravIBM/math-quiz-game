# MathQuiz Pro - Frontend Guide

## Overview

This document provides comprehensive information about the MathQuiz Pro frontend implementation, including architecture, features, and usage instructions.

## Table of Contents

1. [Architecture](#architecture)
2. [File Structure](#file-structure)
3. [Features](#features)
4. [Setup Instructions](#setup-instructions)
5. [Page Descriptions](#page-descriptions)
6. [JavaScript Modules](#javascript-modules)
7. [Styling System](#styling-system)
8. [API Integration](#api-integration)
9. [Testing Guide](#testing-guide)
10. [Deployment](#deployment)

---

## Architecture

The frontend is built using vanilla JavaScript (ES6+), HTML5, and CSS3 with a modular architecture:

- **No Framework Dependencies**: Pure JavaScript for maximum performance and simplicity
- **Modular Design**: Separate modules for different functionalities
- **Responsive Layout**: Mobile-first design approach
- **Progressive Enhancement**: Works without JavaScript for basic content
- **Session Management**: Cookie-based authentication with localStorage backup

### Technology Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern CSS with CSS Variables, Flexbox, and Grid
- **JavaScript ES6+**: Async/await, modules, classes
- **MathJax 3**: Mathematical notation rendering
- **Fetch API**: HTTP requests to backend

---

## File Structure

```
frontend/
├── index.html              # Landing page
├── login.html              # User login page
├── register.html           # User registration page
├── dashboard.html          # User dashboard
├── quiz.html               # Quiz gameplay page
├── results.html            # Quiz results page
├── css/
│   ├── main.css           # Global styles and variables
│   ├── components.css     # Reusable UI components
│   ├── quiz.css           # Quiz-specific styles
│   └── responsive.css     # Mobile responsive breakpoints
└── js/
    ├── utils.js           # Utility functions
    ├── api.js             # API client
    ├── auth.js            # Authentication logic
    ├── dashboard.js       # Dashboard functionality
    ├── quiz.js            # Quiz gameplay logic
    └── results.js         # Results display logic
```

---

## Features

### 1. Landing Page (index.html)
- Hero section with call-to-action
- Feature highlights
- Topic overview
- Responsive navigation
- Smooth scrolling

### 2. Authentication
- User registration with validation
- Login with remember me option
- Password strength indicator
- Session management
- Secure logout

### 3. Dashboard
- Welcome section with user stats
- Topic selection interface
- Difficulty level selection (Easy, Medium, Hard)
- Quiz settings (question count, time limit)
- Recent activity display
- Quick statistics cards

### 4. Quiz Gameplay
- Real-time countdown timer
- Progress bar
- Question navigator
- Immediate answer feedback
- Mathematical notation support (MathJax)
- Keyboard navigation
- Auto-save functionality
- Time-up handling

### 5. Results Page
- Animated score display
- Performance insights
- Question-by-question review
- Filter options (all, correct, incorrect)
- Social sharing capabilities
- Confetti animation for high scores
- Retake quiz option

---

## Setup Instructions

### Prerequisites

1. Backend server running on `http://localhost:3000`
2. Modern web browser (Chrome, Firefox, Safari, Edge)
3. Internet connection (for MathJax CDN)

### Installation

1. **No build process required** - The frontend uses vanilla JavaScript

2. **Serve the frontend files**:

   **Option A: Using Python**
   ```bash
   cd frontend
   python -m http.server 8080
   ```

   **Option B: Using Node.js http-server**
   ```bash
   npm install -g http-server
   cd frontend
   http-server -p 8080
   ```

   **Option C: Using VS Code Live Server**
   - Install "Live Server" extension
   - Right-click on `index.html`
   - Select "Open with Live Server"

3. **Access the application**:
   - Open browser to `http://localhost:8080`

### Configuration

Update the API base URL in `js/api.js` if your backend runs on a different port:

```javascript
const API_BASE_URL = 'http://localhost:3000/api';
```

---

## Page Descriptions

### Landing Page (index.html)

**Purpose**: Marketing page to attract and inform users

**Sections**:
- Navigation bar with login/register links
- Hero section with statistics
- Features grid (6 feature cards)
- Topics overview
- Call-to-action section
- Footer with links

**Key Elements**:
- Floating animation cards
- Smooth scroll navigation
- Mobile menu toggle
- Gradient backgrounds

### Login Page (login.html)

**Purpose**: User authentication

**Features**:
- Email and password fields
- Password visibility toggle
- Remember me checkbox
- Form validation
- Error messaging
- Redirect to dashboard on success

**Validation**:
- Email format validation
- Required field checks
- Real-time error display

### Register Page (register.html)

**Purpose**: New user account creation

**Features**:
- Username, email, password fields
- Password confirmation
- Password strength indicator
- Terms acceptance checkbox
- Comprehensive validation
- Success redirect

**Validation**:
- Username: 3-30 characters, alphanumeric + underscore
- Email: Valid email format
- Password: Minimum 6 characters
- Password match confirmation

### Dashboard (dashboard.html)

**Purpose**: Quiz selection and user overview

**Sections**:
1. **Welcome Section**: User greeting and quick stats
2. **Quiz Setup**: Topic, difficulty, and settings selection
3. **Recent Activity**: Last 5 quiz attempts

**User Stats**:
- Total quizzes taken
- Average score percentage
- Current streak

**Quiz Settings**:
- Question count: 5, 10, 15, or 20
- Time limit: 5, 10, 15, 20 minutes, or no limit

### Quiz Page (quiz.html)

**Purpose**: Interactive quiz gameplay

**Features**:
- Header with timer and progress
- Question display with MathJax support
- Multiple choice options (A, B, C, D)
- Answer submission
- Immediate feedback
- Question navigator
- Auto-save answers

**Timer**:
- Countdown display
- Warning at 5 minutes
- Danger state at 1 minute
- Auto-submit on timeout

**Navigation**:
- Previous/Next buttons
- Question number grid
- Visual indicators (answered, current, unanswered)

### Results Page (results.html)

**Purpose**: Display quiz performance and review

**Sections**:
1. **Results Header**: Score icon and message
2. **Score Card**: Circular progress, statistics
3. **Performance Insights**: Accuracy, time, difficulty
4. **Question Review**: Detailed answer review
5. **Actions**: Retake, share, dashboard

**Features**:
- Animated score ring
- Confetti for scores ≥70%
- Filter questions by result
- Social sharing (Twitter, Facebook)
- Copy link functionality

---

## JavaScript Modules

### utils.js

**Purpose**: Common utility functions

**Key Functions**:
- `storage`: localStorage wrapper
- `formatTime()`: Convert seconds to MM:SS
- `formatDate()`: Format date strings
- `isValidEmail()`: Email validation
- `showAlert()`: Display alert messages
- `createConfetti()`: Confetti animation
- `renderMath()`: Trigger MathJax rendering

### api.js

**Purpose**: Backend API communication

**Class**: `APIClient`

**Methods**:
- `register()`: Create new user
- `login()`: Authenticate user
- `logout()`: End session
- `getTopics()`: Fetch available topics
- `getQuestions()`: Get questions with filters
- `startQuiz()`: Initialize new quiz
- `submitAnswer()`: Submit question answer
- `getQuizResults()`: Fetch quiz results
- `getUserStats()`: Get user statistics

**Error Handling**:
- Network error detection
- HTTP status code handling
- User-friendly error messages

### auth.js

**Purpose**: Authentication and session management

**Key Functions**:
- `isAuthenticated()`: Check login status
- `handleLogin()`: Process login form
- `handleRegister()`: Process registration
- `logout()`: Clear session and redirect
- `protectPage()`: Redirect if not authenticated
- `updateUserDisplay()`: Update UI with user info

**Storage**:
- User data in localStorage
- Session persistence
- Remember me functionality

### dashboard.js

**Purpose**: Dashboard functionality

**Key Functions**:
- `loadTopics()`: Fetch and display topics
- `selectTopic()`: Handle topic selection
- `loadUserStats()`: Display user statistics
- `loadRecentActivity()`: Show quiz history
- `startQuiz()`: Initialize new quiz session

**State Management**:
- Selected topic
- Selected difficulty
- Question count
- Time limit

### quiz.js

**Purpose**: Quiz gameplay logic

**Key Functions**:
- `loadQuiz()`: Initialize quiz session
- `loadQuestion()`: Display question
- `handleAnswerSelection()`: Process answer choice
- `submitAnswer()`: Send answer to backend
- `startTimer()`: Begin countdown
- `finishQuiz()`: Complete and redirect

**State Management**:
- Current question index
- User answers
- Time remaining
- Quiz session data

### results.js

**Purpose**: Results display and review

**Key Functions**:
- `loadResults()`: Fetch quiz results
- `displayResults()`: Render all sections
- `updateScoreCard()`: Animate score display
- `displayQuestionReview()`: Show detailed review
- `filterQuestions()`: Filter by correct/incorrect
- `setupShareButton()`: Configure social sharing

**Animations**:
- Score ring animation
- Confetti effect
- Slide-in transitions

---

## Styling System

### CSS Variables

Defined in `main.css`:

```css
:root {
    --primary: #4F46E5;        /* Indigo */
    --secondary: #10B981;      /* Green */
    --accent: #F59E0B;         /* Amber */
    --success: #10B981;
    --error: #EF4444;
    --warning: #F59E0B;
    /* ... more variables */
}
```

### Component Classes

**Buttons**:
- `.btn`: Base button
- `.btn-primary`: Primary action
- `.btn-outline`: Outlined button
- `.btn-large`: Larger size
- `.btn-block`: Full width

**Cards**:
- `.card`: Base card
- `.feature-card`: Feature display
- `.topic-card`: Topic selection
- `.question-card`: Quiz question

**Forms**:
- `.form-group`: Form field wrapper
- `.form-input`: Text input
- `.form-error`: Error message
- `.form-hint`: Helper text

### Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

---

## API Integration

### Base URL

```javascript
const API_BASE_URL = 'http://localhost:3000/api';
```

### Authentication Flow

1. User submits login/register form
2. Frontend sends POST request to `/api/auth/login` or `/api/auth/register`
3. Backend sets HTTP-only cookie
4. Frontend stores user data in localStorage
5. Subsequent requests include cookie automatically

### Quiz Flow

1. **Start Quiz**: POST `/api/quiz`
   - Send: topic, difficulty, questionCount, timeLimit
   - Receive: sessionId, questions

2. **Submit Answer**: POST `/api/quiz/:sessionId/answer`
   - Send: questionId, selectedAnswer
   - Receive: correct, correctAnswer

3. **Complete Quiz**: POST `/api/quiz/:sessionId/complete`
   - Receive: results summary

4. **Get Results**: GET `/api/quiz/:sessionId/results`
   - Receive: detailed results with all questions

### Error Handling

```javascript
try {
    const response = await api.login(email, password);
    // Handle success
} catch (error) {
    // error.status: HTTP status code
    // error.message: User-friendly message
    showAlert(error.message, 'error');
}
```

---

## Testing Guide

### Manual Testing Checklist

#### Landing Page
- [ ] Navigation links work
- [ ] Smooth scrolling to sections
- [ ] Mobile menu toggles correctly
- [ ] All buttons redirect properly

#### Authentication
- [ ] Register with valid data succeeds
- [ ] Register with invalid data shows errors
- [ ] Login with correct credentials succeeds
- [ ] Login with wrong credentials shows error
- [ ] Password visibility toggle works
- [ ] Remember me persists session
- [ ] Logout clears session

#### Dashboard
- [ ] User stats display correctly
- [ ] Topics load and are selectable
- [ ] Difficulty selection works
- [ ] Quiz settings update
- [ ] Start button enables after topic selection
- [ ] Recent activity displays (if available)

#### Quiz
- [ ] Questions load correctly
- [ ] Timer counts down
- [ ] Answer selection works
- [ ] Submit answer provides feedback
- [ ] Navigation between questions works
- [ ] Question navigator updates
- [ ] Math notation renders (if applicable)
- [ ] Time-up modal appears when time expires

#### Results
- [ ] Score displays correctly
- [ ] Score ring animates
- [ ] Confetti shows for high scores
- [ ] Question review displays all questions
- [ ] Filter buttons work
- [ ] Retake button redirects to dashboard
- [ ] Share modal opens
- [ ] Copy link works

### Browser Testing

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Responsive Testing

Test at breakpoints:
- 1920px (Desktop)
- 1024px (Tablet landscape)
- 768px (Tablet portrait)
- 480px (Mobile)
- 360px (Small mobile)

---

## Deployment

### Production Checklist

1. **Update API URL**:
   ```javascript
   // In js/api.js
   const API_BASE_URL = 'https://your-domain.com/api';
   ```

2. **Optimize Assets**:
   - Minify CSS files
   - Minify JavaScript files
   - Optimize images
   - Enable gzip compression

3. **Security**:
   - Ensure HTTPS
   - Set proper CORS headers
   - Implement CSP headers
   - Enable HTTP-only cookies

4. **Performance**:
   - Enable browser caching
   - Use CDN for static assets
   - Lazy load images
   - Preload critical resources

### Hosting Options

**Static Hosting**:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

**Traditional Hosting**:
- Apache
- Nginx
- IIS

### Build Process (Optional)

For production optimization:

```bash
# Install build tools
npm install -g html-minifier clean-css-cli uglify-js

# Minify HTML
html-minifier --collapse-whitespace --remove-comments \
  --minify-css --minify-js index.html -o dist/index.html

# Minify CSS
cleancss -o dist/css/main.min.css css/main.css

# Minify JavaScript
uglifyjs js/utils.js -c -m -o dist/js/utils.min.js
```

---

## Troubleshooting

### Common Issues

**1. API Connection Failed**
- Check backend server is running
- Verify API_BASE_URL is correct
- Check browser console for CORS errors
- Ensure cookies are enabled

**2. Login Not Working**
- Clear browser cookies and localStorage
- Check network tab for request/response
- Verify credentials are correct
- Check backend logs

**3. Math Not Rendering**
- Ensure MathJax CDN is accessible
- Check browser console for errors
- Verify math syntax is correct
- Wait for MathJax to load

**4. Timer Not Working**
- Check JavaScript console for errors
- Verify time limit is set correctly
- Ensure quiz session is valid

**5. Responsive Issues**
- Clear browser cache
- Test in incognito mode
- Check viewport meta tag
- Verify CSS media queries

### Debug Mode

Enable debug logging:

```javascript
// Add to utils.js
const DEBUG = true;

function log(...args) {
    if (DEBUG) console.log('[MathQuiz]', ...args);
}
```

---

## Best Practices

### Code Style

- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused
- Handle errors gracefully
- Use async/await for promises

### Performance

- Minimize DOM manipulations
- Use event delegation
- Debounce/throttle frequent events
- Lazy load non-critical resources
- Cache API responses when appropriate

### Accessibility

- Use semantic HTML
- Add ARIA labels
- Ensure keyboard navigation
- Maintain color contrast
- Provide alt text for images

### Security

- Sanitize user input
- Use HTTPS in production
- Implement CSRF protection
- Validate on both client and server
- Don't store sensitive data in localStorage

---

## Future Enhancements

Potential improvements:

1. **Offline Support**: Service worker for offline quiz taking
2. **Dark Mode**: Theme toggle with preference storage
3. **Animations**: More interactive transitions
4. **Accessibility**: Screen reader optimization
5. **PWA**: Progressive Web App capabilities
6. **Analytics**: User behavior tracking
7. **Gamification**: Badges, achievements, levels
8. **Social Features**: Friend challenges, leaderboards
9. **Study Mode**: Practice without time limits
10. **Export Results**: PDF report generation

---

## Support

For issues or questions:
- Check this documentation
- Review browser console for errors
- Check backend API logs
- Verify network requests in DevTools

---

## License

Copyright © 2026 MathQuiz Pro. All rights reserved.