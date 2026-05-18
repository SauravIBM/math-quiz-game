# Mathematics Quiz Game - Quick Start Guide

Get up and running with the Mathematics Quiz Game in minutes!

## Table of Contents
- [Prerequisites](#prerequisites)
- [Quick Start (Automated)](#quick-start-automated)
- [Manual Setup](#manual-setup)
- [Running Tests](#running-tests)
- [Troubleshooting](#troubleshooting)
- [Adding More Questions](#adding-more-questions)
- [Configuration](#configuration)

---

## Prerequisites

Before you begin, ensure you have the following installed:

### Required
- **Node.js** (version 14.0 or higher)
  - Download from: https://nodejs.org/
  - Verify installation: `node --version`

### Recommended
- **npm** (comes with Node.js)
  - Verify installation: `npm --version`
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A code editor (VS Code, Sublime Text, etc.) - optional

---

## Quick Start (Automated)

The easiest way to get started is using our automated startup script:

### Windows

```bash
# Open Command Prompt or PowerShell in the project directory
node start.js
```

### macOS / Linux

```bash
# Open Terminal in the project directory
node start.js
```

The script will automatically:
1. ✓ Check Node.js installation
2. ✓ Install dependencies
3. ✓ Create configuration file
4. ✓ Initialize the database
5. ✓ Start the backend server
6. ✓ Open your browser to the application

**That's it!** The application should now be running at `http://localhost:3000`

---

## Manual Setup

If you prefer to set up manually or the automated script doesn't work:

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages:
- express (web server)
- sqlite3 (database)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- cors (cross-origin requests)
- dotenv (environment variables)

### Step 2: Configure Environment

Create a `.env` file in the project root:

```bash
# Copy the example file
cp .env.example .env
```

Or create it manually with this content:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=24h

# Database Configuration
DB_PATH=./backend/database/quiz.db

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

**Important:** Change `JWT_SECRET` to a random string in production!

### Step 3: Initialize Database

```bash
node backend/database/init.js
```

This creates the SQLite database and populates it with questions.

### Step 4: Start the Server

```bash
npm start
```

Or directly:

```bash
node backend/server.js
```

### Step 5: Open the Application

Open your browser and navigate to:
```
http://localhost:3000
```

---

## Running Tests

### Automated API Tests

Run the comprehensive API test suite:

```bash
# Make sure the server is running first
npm start

# In a new terminal window
node tests/test-api.js
```

The test suite will:
- Test all 21 API endpoints
- Validate authentication flows
- Test question retrieval
- Test quiz creation and submission
- Verify error handling

### Manual Testing

Use the manual testing checklist:

```bash
# Open the checklist
tests/TESTING_CHECKLIST.md
```

This includes:
- Backend API tests
- Frontend functionality tests
- Integration tests
- Browser compatibility tests
- Responsive design tests
- Performance tests
- Security tests

---

## Troubleshooting

### Server Won't Start

**Problem:** Port 3000 is already in use

**Solution:**
```bash
# Option 1: Change the port in .env
PORT=3001

# Option 2: Kill the process using port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Database Errors

**Problem:** Database file is locked or corrupted

**Solution:**
```bash
# Delete the database and reinitialize
rm backend/database/quiz.db
node backend/database/init.js
```

### Dependencies Won't Install

**Problem:** npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Browser Won't Open Automatically

**Problem:** Automated script can't open browser

**Solution:**
- Manually open your browser
- Navigate to `http://localhost:3000`

### Authentication Issues

**Problem:** Can't login or register

**Solution:**
1. Check browser console for errors (F12)
2. Verify JWT_SECRET is set in .env
3. Clear browser localStorage:
   ```javascript
   // In browser console
   localStorage.clear();
   ```
4. Try registering a new account

### Frontend Not Loading

**Problem:** Blank page or 404 errors

**Solution:**
1. Verify server is running on port 3000
2. Check browser console for errors
3. Ensure all frontend files are present:
   ```
   frontend/
   ├── index.html
   ├── login.html
   ├── register.html
   ├── dashboard.html
   ├── quiz.html
   ├── results.html
   ├── css/
   └── js/
   ```

---

## Adding More Questions

### Method 1: Using the Seed Script

1. Edit `backend/database/seeds/questionsData.js`
2. Add your questions following this format:

```javascript
{
  topic: 'algebra',
  difficulty: 'easy',
  question_text: 'What is 2 + 2?',
  options: JSON.stringify(['2', '3', '4', '5']),
  correct_answer: '4',
  explanation: '2 + 2 equals 4'
}
```

3. Reinitialize the database:
```bash
node backend/database/init.js
```

### Method 2: Direct Database Insert

```bash
# Open SQLite CLI
sqlite3 backend/database/quiz.db

# Insert a question
INSERT INTO questions (topic, difficulty, question_text, options, correct_answer, explanation)
VALUES (
  'geometry',
  'medium',
  'What is the area of a circle with radius 5?',
  '["25π", "10π", "5π", "50π"]',
  '25π',
  'Area = πr² = π(5)² = 25π'
);

# Exit
.exit
```

### Available Topics

- algebra
- geometry
- trigonometry
- calculus
- statistics
- number_theory
- probability
- linear_algebra
- discrete_math
- logic

### Difficulty Levels

- easy
- medium
- hard

---

## Configuration

### Server Configuration

Edit `.env` to customize:

```env
# Change server port
PORT=8080

# Set environment
NODE_ENV=production

# Configure JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRES_IN=7d

# Database location
DB_PATH=./data/quiz.db
```

### Frontend Configuration

Edit `frontend/js/api.js` to change API endpoint:

```javascript
const API_BASE_URL = 'http://localhost:3000/api';
```

### Quiz Settings

Default quiz settings can be modified in `frontend/js/dashboard.js`:

```javascript
// Default values
const DEFAULT_QUESTION_COUNT = 10;
const DEFAULT_TIME_LIMIT = 600; // 10 minutes in seconds
```

---

## Project Structure

```
mathematics-quiz-game/
├── backend/
│   ├── server.js              # Main server file
│   ├── config/
│   │   └── database.js        # Database configuration
│   ├── controllers/           # Request handlers
│   ├── routes/                # API routes
│   ├── middleware/            # Authentication middleware
│   ├── utils/                 # Utility functions
│   └── database/
│       ├── init.js            # Database initialization
│       ├── schema.sql         # Database schema
│       └── seeds/             # Question data
├── frontend/
│   ├── *.html                 # HTML pages
│   ├── css/                   # Stylesheets
│   └── js/                    # JavaScript files
├── tests/
│   ├── test-api.js            # Automated API tests
│   ├── TESTING_CHECKLIST.md   # Manual testing guide
│   └── BUG_REPORT_TEMPLATE.md # Bug reporting template
├── docs/                      # Documentation
├── start.js                   # Automated startup script
├── package.json               # Dependencies
├── .env                       # Configuration (create this)
└── README.md                  # Main documentation
```

---

## Next Steps

Now that you have the application running:

1. **Create an Account**
   - Navigate to the registration page
   - Fill in your details
   - Start taking quizzes!

2. **Explore Features**
   - Browse questions by topic
   - Try different difficulty levels
   - View your quiz history
   - Check your statistics

3. **Customize**
   - Add your own questions
   - Modify the styling
   - Adjust quiz settings
   - Add new features

4. **Deploy**
   - See `docs/DEPLOYMENT_GUIDE.md` (if available)
   - Consider hosting options:
     - Heroku
     - DigitalOcean
     - AWS
     - Vercel (frontend)

---

## Getting Help

### Documentation

- **API Documentation:** `docs/API_DOCUMENTATION.md`
- **Database Schema:** `docs/DATABASE_SCHEMA.md`
- **Development Guide:** `docs/DEVELOPMENT_GUIDE.md`
- **Frontend Guide:** `docs/FRONTEND_GUIDE.md`

### Common Commands

```bash
# Start the application
npm start

# Run tests
node tests/test-api.js

# Initialize database
node backend/database/init.js

# Check Node.js version
node --version

# Check npm version
npm --version

# Install specific package
npm install <package-name>

# Update dependencies
npm update
```

### Support

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review the error messages in the console
3. Check the browser console (F12) for frontend errors
4. Review the server logs
5. Create a bug report using `tests/BUG_REPORT_TEMPLATE.md`

---

## Quick Reference

### Default Credentials (for testing)

After initialization, you can create test accounts:
- Username: Choose any unique username
- Email: Any valid email format
- Password: Minimum 6 characters

### Default URLs

- **Frontend:** http://localhost:3000
- **API:** http://localhost:3000/api
- **Health Check:** http://localhost:3000/health

### Key Files to Know

- `backend/server.js` - Main server entry point
- `frontend/index.html` - Landing page
- `.env` - Configuration file
- `package.json` - Dependencies and scripts

---

## Tips for Success

1. **Always start the server before testing**
2. **Check the browser console for errors** (F12)
3. **Clear localStorage if authentication fails**
4. **Use the automated startup script** for convenience
5. **Read error messages carefully** - they usually tell you what's wrong
6. **Keep Node.js updated** to the latest LTS version
7. **Back up your database** before making changes
8. **Test in multiple browsers** for compatibility

---

## What's Next?

- ✅ Application is running
- ✅ Database is initialized
- ✅ Tests are available

**Ready to use!** Start by creating an account and taking your first quiz.

For more detailed information, see the full documentation in the `docs/` directory.

---

**Happy Learning! 🎓📊🧮**