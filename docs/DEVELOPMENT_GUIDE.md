# Development Guide

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Environment Setup](#development-environment-setup)
3. [Project Structure](#project-structure)
4. [Coding Standards](#coding-standards)
5. [Database Management](#database-management)
6. [Adding New Features](#adding-new-features)
7. [Testing](#testing)
8. [Debugging](#debugging)
9. [Common Tasks](#common-tasks)
10. [Troubleshooting](#troubleshooting)

---

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher
- **Git**: For version control
- **Code Editor**: VS Code recommended with extensions:
  - ESLint
  - Prettier
  - SQLite Viewer
  - REST Client

### Initial Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd math-quiz-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp backend/.env.example backend/.env
   ```

4. **Configure environment variables**
   Edit `backend/.env`:
   ```env
   NODE_ENV=development
   PORT=3000
   SESSION_SECRET=your-secret-key-change-this
   DATABASE_PATH=./backend/database/quiz.db
   CORS_ORIGIN=http://localhost:3000
   RATE_LIMIT_WINDOW=15
   RATE_LIMIT_MAX=100
   ```

5. **Initialize database**
   ```bash
   npm run setup
   ```

6. **Seed database with questions**
   ```bash
   npm run seed
   ```

7. **Start development server**
   ```bash
   npm run dev
   ```

8. **Verify installation**
   Open browser to `http://localhost:3000`

---

## Development Environment Setup

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "alexcvzz.vscode-sqlite",
    "humao.rest-client",
    "ritwickdey.liveserver"
  ]
}
```

### VS Code Settings

Create `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "eslint.validate": ["javascript"],
  "files.exclude": {
    "node_modules": true,
    "*.db": false
  }
}
```

### Git Configuration

Create `.gitignore`:
```
# Dependencies
node_modules/

# Environment
.env
.env.local

# Database
*.db
*.db-journal

# Logs
logs/
*.log

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Build
dist/
build/
```

---

## Project Structure

### Backend Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js       # Database connection
│   │   └── constants.js      # App constants
│   ├── controllers/          # Request handlers
│   │   ├── authController.js
│   │   ├── quizController.js
│   │   └── ...
│   ├── models/               # Data models
│   │   ├── User.js
│   │   ├── Question.js
│   │   └── ...
│   ├── routes/               # API routes
│   │   ├── authRoutes.js
│   │   ├── quizRoutes.js
│   │   └── ...
│   ├── services/             # Business logic
│   │   ├── questionService.js
│   │   ├── quizService.js
│   │   └── ...
│   ├── middleware/           # Express middleware
│   │   ├── authMiddleware.js
│   │   ├── errorHandler.js
│   │   └── validator.js
│   └── utils/                # Utilities
│       ├── logger.js
│       └── helpers.js
├── database/
│   ├── schema.sql
│   └── seeds/
└── server.js
```

### Frontend Structure

```
frontend/
├── public/                   # HTML pages
│   ├── index.html
│   ├── dashboard.html
│   └── ...
├── assets/
│   ├── css/                  # Stylesheets
│   │   ├── main.css
│   │   ├── components.css
│   │   └── ...
│   ├── js/                   # JavaScript
│   │   ├── main.js
│   │   ├── api.js
│   │   └── ...
│   └── images/               # Images
└── docs/
```

---

## Coding Standards

### JavaScript Style Guide

#### Naming Conventions

```javascript
// Variables and functions: camelCase
const userName = 'John';
function calculateScore() {}

// Classes: PascalCase
class QuizSession {}

// Constants: UPPER_SNAKE_CASE
const MAX_QUESTIONS = 50;

// Private methods: _prefixed
function _privateHelper() {}

// File names: kebab-case
// auth-controller.js, quiz-service.js
```

#### Code Structure

```javascript
// 1. Imports
const express = require('express');
const { validateInput } = require('../utils/validator');

// 2. Constants
const MAX_RETRIES = 3;

// 3. Main code
class QuizController {
  constructor() {
    this.quizService = new QuizService();
  }

  async startQuiz(req, res) {
    try {
      // Implementation
    } catch (error) {
      // Error handling
    }
  }
}

// 4. Exports
module.exports = QuizController;
```

#### Comments

```javascript
/**
 * Calculate the final score for a quiz session
 * @param {number} correctAnswers - Number of correct answers
 * @param {number} totalQuestions - Total questions in quiz
 * @param {number} timeTaken - Time taken in seconds
 * @returns {number} Final calculated score
 */
function calculateScore(correctAnswers, totalQuestions, timeTaken) {
  // Base score from correct answers
  const baseScore = (correctAnswers / totalQuestions) * 100;
  
  // Time bonus (faster = higher bonus)
  const timeBonus = Math.max(0, 10 - timeTaken / 60);
  
  return Math.round(baseScore + timeBonus);
}
```

### CSS Style Guide

```css
/* Use BEM naming convention */
.quiz-card {}
.quiz-card__header {}
.quiz-card__body {}
.quiz-card--active {}

/* Use CSS custom properties */
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --spacing-unit: 8px;
}

/* Mobile-first approach */
.container {
  width: 100%;
}

@media (min-width: 768px) {
  .container {
    width: 750px;
  }
}
```

### SQL Style Guide

```sql
-- Use uppercase for keywords
SELECT 
    u.id,
    u.username,
    COUNT(qs.id) AS quiz_count
FROM users u
LEFT JOIN quiz_sessions qs ON u.id = qs.user_id
WHERE u.is_active = 1
GROUP BY u.id
ORDER BY quiz_count DESC;

-- Use meaningful table aliases
-- Use consistent indentation
-- One column per line in SELECT
```

---

## Database Management

### Creating Migrations

Create a new migration file in `backend/database/migrations/`:

```sql
-- Migration: 002_add_user_preferences.sql
-- Description: Add user preferences table
-- Date: 2024-01-15

BEGIN TRANSACTION;

CREATE TABLE user_preferences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    theme VARCHAR(20) DEFAULT 'light',
    notifications_enabled BOOLEAN DEFAULT 1,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_user_preferences_user ON user_preferences(user_id);

COMMIT;
```

### Running Migrations

```bash
# Apply all pending migrations
npm run migrate

# Rollback last migration
npm run migrate:rollback

# Reset database (caution!)
npm run migrate:reset
```

### Adding Questions

Create seed file in `backend/database/seeds/`:

```sql
-- questions_algebra_advanced.sql
INSERT INTO questions (
    topic, subtopic, difficulty, type,
    question_text, question_latex,
    options, correct_answer,
    explanation, points, time_limit
) VALUES (
    'algebra',
    'quadratic_equations',
    'high_school',
    'mcq',
    'Solve: x² - 5x + 6 = 0',
    'x^2 - 5x + 6 = 0',
    json('[
        {"id": "a", "text": "x = 2 or x = 3"},
        {"id": "b", "text": "x = 1 or x = 6"},
        {"id": "c", "text": "x = -2 or x = -3"},
        {"id": "d", "text": "x = 0 or x = 5"}
    ]'),
    'a',
    'Factor: (x-2)(x-3) = 0, so x = 2 or x = 3',
    10,
    90
);
```

### Database Backup

```bash
# Manual backup
npm run backup

# Automated daily backup (set up cron job)
0 2 * * * cd /path/to/project && npm run backup
```

### Database Queries

```javascript
// Using better-sqlite3
const db = require('./config/database');

// Prepared statement (safe from SQL injection)
const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
const user = stmt.get(userId);

// Transaction
const insertUser = db.transaction((userData) => {
  const info = db.prepare('INSERT INTO users (username, email) VALUES (?, ?)')
    .run(userData.username, userData.email);
  return info.lastInsertRowid;
});

// Multiple rows
const users = db.prepare('SELECT * FROM users WHERE level > ?').all(5);
```

---

## Adding New Features

### Adding a New API Endpoint

1. **Create route** (`backend/src/routes/newFeatureRoutes.js`):
```javascript
const express = require('express');
const router = express.Router();
const NewFeatureController = require('../controllers/newFeatureController');
const authMiddleware = require('../middleware/authMiddleware');

const controller = new NewFeatureController();

router.get('/feature', authMiddleware, controller.getFeature.bind(controller));
router.post('/feature', authMiddleware, controller.createFeature.bind(controller));

module.exports = router;
```

2. **Create controller** (`backend/src/controllers/newFeatureController.js`):
```javascript
const NewFeatureService = require('../services/newFeatureService');

class NewFeatureController {
  constructor() {
    this.service = new NewFeatureService();
  }

  async getFeature(req, res) {
    try {
      const data = await this.service.getFeature(req.params.id);
      res.json({ success: true, data });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        error: { message: error.message } 
      });
    }
  }
}

module.exports = NewFeatureController;
```

3. **Create service** (`backend/src/services/newFeatureService.js`):
```javascript
const db = require('../config/database');

class NewFeatureService {
  getFeature(id) {
    const stmt = db.prepare('SELECT * FROM features WHERE id = ?');
    return stmt.get(id);
  }
}

module.exports = NewFeatureService;
```

4. **Register route** in `backend/src/app.js`:
```javascript
const newFeatureRoutes = require('./routes/newFeatureRoutes');
app.use('/api/feature', newFeatureRoutes);
```

### Adding a New Frontend Page

1. **Create HTML** (`frontend/public/new-page.html`):
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Feature - Math Quiz</title>
    <link rel="stylesheet" href="../assets/css/main.css">
</head>
<body>
    <div id="app">
        <!-- Content -->
    </div>
    <script src="../assets/js/api.js"></script>
    <script src="../assets/js/new-feature.js"></script>
</body>
</html>
```

2. **Create JavaScript** (`frontend/assets/js/new-feature.js`):
```javascript
class NewFeature {
  constructor() {
    this.api = new API();
    this.init();
  }

  async init() {
    await this.loadData();
    this.setupEventListeners();
  }

  async loadData() {
    try {
      const response = await this.api.get('/feature');
      this.renderData(response.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  setupEventListeners() {
    // Event listeners
  }

  renderData(data) {
    // Render logic
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new NewFeature();
});
```

3. **Create CSS** (`frontend/assets/css/new-feature.css`):
```css
.new-feature {
  /* Styles */
}
```

---

## Testing

### Unit Tests

Create test file in `backend/tests/unit/`:

```javascript
// services/quizService.test.js
const QuizService = require('../../src/services/quizService');

describe('QuizService', () => {
  let service;

  beforeEach(() => {
    service = new QuizService();
  });

  describe('calculateScore', () => {
    it('should calculate correct score', () => {
      const score = service.calculateScore(8, 10, 300);
      expect(score).toBe(85);
    });

    it('should handle zero correct answers', () => {
      const score = service.calculateScore(0, 10, 300);
      expect(score).toBe(0);
    });
  });
});
```

### Integration Tests

```javascript
// api/quiz.test.js
const request = require('supertest');
const app = require('../../src/app');

describe('Quiz API', () => {
  let authToken;

  beforeAll(async () => {
    // Login and get token
    const response = await request(app)
      .post('/api/auth/login')
      .send({ username: 'testuser', password: 'testpass' });
    authToken = response.body.data.token;
  });

  describe('POST /api/quiz/start', () => {
    it('should start a new quiz', async () => {
      const response = await request(app)
        .post('/api/quiz/start')
        .set('Cookie', `session=${authToken}`)
        .send({
          topic: 'algebra',
          difficulty: 'high_school',
          questionCount: 10
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.sessionId).toBeDefined();
    });
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- quiz.test.js

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

---

## Debugging

### Backend Debugging

1. **Using console.log**:
```javascript
console.log('User data:', user);
console.error('Error occurred:', error);
```

2. **Using debugger**:
```javascript
function calculateScore(correct, total) {
  debugger; // Execution will pause here
  return (correct / total) * 100;
}
```

3. **VS Code Debug Configuration** (`.vscode/launch.json`):
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Server",
      "program": "${workspaceFolder}/backend/server.js",
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

### Frontend Debugging

1. **Browser DevTools**:
   - F12 to open DevTools
   - Console tab for logs
   - Network tab for API calls
   - Sources tab for breakpoints

2. **Console methods**:
```javascript
console.log('Normal log');
console.warn('Warning');
console.error('Error');
console.table(arrayOfObjects);
console.time('operation');
// ... code ...
console.timeEnd('operation');
```

### Database Debugging

```javascript
// Log SQL queries
db.prepare('SELECT * FROM users').all();
console.log(db.prepare('SELECT * FROM users').source);

// Check database integrity
db.pragma('integrity_check');

// View query plan
db.prepare('EXPLAIN QUERY PLAN SELECT * FROM users WHERE id = ?').all(1);
```

---

## Common Tasks

### Adding a New Question Topic

1. Update constants:
```javascript
// backend/src/config/constants.js
const TOPICS = {
  // ... existing topics
  NEW_TOPIC: {
    name: 'new_topic',
    displayName: 'New Topic',
    description: 'Description of new topic'
  }
};
```

2. Create seed file:
```sql
-- backend/database/seeds/questions_new_topic.sql
INSERT INTO questions (...) VALUES (...);
```

3. Update frontend:
```javascript
// frontend/assets/js/constants.js
const TOPICS = {
  // ... existing topics
  new_topic: 'New Topic'
};
```

### Updating User Levels

```javascript
// backend/src/services/userService.js
function calculateLevel(totalPoints) {
  // 100 points per level
  return Math.floor(totalPoints / 100) + 1;
}

function updateUserLevel(userId) {
  const user = db.prepare('SELECT total_points FROM users WHERE id = ?').get(userId);
  const newLevel = calculateLevel(user.total_points);
  db.prepare('UPDATE users SET level = ? WHERE id = ?').run(newLevel, userId);
}
```

### Generating Reports

```javascript
// backend/src/services/reportService.js
class ReportService {
  generateUserReport(userId) {
    const stats = db.prepare(`
      SELECT 
        COUNT(*) as total_quizzes,
        AVG(total_score) as avg_score,
        SUM(correct_answers) as total_correct
      FROM quiz_sessions
      WHERE user_id = ? AND is_completed = 1
    `).get(userId);

    return stats;
  }
}
```

---

## Troubleshooting

### Common Issues

#### Database Locked Error
```
Error: SQLITE_BUSY: database is locked
```
**Solution**: Close all connections before operations
```javascript
db.close();
```

#### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution**: Kill process or use different port
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

#### Session Not Persisting
**Solution**: Check cookie settings
```javascript
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set to true in production with HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000
  }
}));
```

#### CORS Errors
**Solution**: Configure CORS properly
```javascript
const cors = require('cors');
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));
```

### Performance Issues

#### Slow Queries
```javascript
// Add indexes
db.prepare('CREATE INDEX idx_name ON table(column)').run();

// Use EXPLAIN to analyze
db.prepare('EXPLAIN QUERY PLAN SELECT ...').all();
```

#### Memory Leaks
```javascript
// Close database connections
process.on('SIGINT', () => {
  db.close();
  process.exit(0);
});

// Clear intervals/timeouts
clearInterval(intervalId);
clearTimeout(timeoutId);
```

---

## Best Practices

1. **Always use prepared statements** for database queries
2. **Validate all user input** before processing
3. **Handle errors gracefully** with try-catch blocks
4. **Log important events** for debugging
5. **Write tests** for critical functionality
6. **Comment complex logic** for maintainability
7. **Use environment variables** for configuration
8. **Keep dependencies updated** regularly
9. **Follow the DRY principle** (Don't Repeat Yourself)
10. **Review code** before committing

---

## Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/guide/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [MDN Web Docs](https://developer.mozilla.org/)
- [MathJax Documentation](https://docs.mathjax.org/)

---

## Getting Help

- Check existing documentation
- Search for similar issues
- Ask in team chat
- Create detailed bug reports
- Provide minimal reproducible examples

---

**Happy Coding! 🚀**