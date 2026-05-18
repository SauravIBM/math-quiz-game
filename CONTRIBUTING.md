# 🤝 Contributing to Mathematics Quiz Game

Thank you for your interest in contributing to the Mathematics Quiz Game! This document provides guidelines and instructions for contributing to the project.

---

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Commit Guidelines](#commit-guidelines)
6. [Pull Request Process](#pull-request-process)
7. [Issue Reporting](#issue-reporting)
8. [Testing Requirements](#testing-requirements)
9. [Documentation](#documentation)
10. [Community](#community)

---

## 📜 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of:
- Age, body size, disability, ethnicity, gender identity and expression
- Level of experience, education, socio-economic status
- Nationality, personal appearance, race, religion
- Sexual identity and orientation

### Our Standards

**Positive behaviors include:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Unacceptable behaviors include:**
- Trolling, insulting/derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information without explicit permission
- Other conduct which could reasonably be considered inappropriate

### Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be reported by contacting the project team. All complaints will be reviewed and investigated promptly and fairly.

---

## 🚀 Getting Started

### Prerequisites

Before contributing, ensure you have:
- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Git** installed and configured
- A **GitHub account**
- Basic knowledge of JavaScript, Node.js, and Express

### Setting Up Development Environment

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/math-quiz-game.git
   cd math-quiz-game
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/math-quiz-game.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

6. **Initialize database**
   ```bash
   npm run init-db
   ```

7. **Start development server**
   ```bash
   npm run dev
   ```

8. **Verify setup**
   ```bash
   # Open http://localhost:3000
   # Run tests
   node tests/test-api.js
   ```

---

## 🔄 Development Workflow

### Branch Strategy

We use a simplified Git Flow:

- **`main`** - Production-ready code
- **`develop`** - Integration branch for features
- **`feature/*`** - New features
- **`bugfix/*`** - Bug fixes
- **`hotfix/*`** - Urgent production fixes
- **`docs/*`** - Documentation updates

### Creating a Feature Branch

```bash
# Update your local repository
git checkout develop
git pull upstream develop

# Create a new feature branch
git checkout -b feature/your-feature-name

# Make your changes
# ...

# Commit your changes
git add .
git commit -m "feat: add your feature description"

# Push to your fork
git push origin feature/your-feature-name
```

### Keeping Your Fork Updated

```bash
# Fetch upstream changes
git fetch upstream

# Merge upstream changes into your branch
git checkout develop
git merge upstream/develop

# Rebase your feature branch
git checkout feature/your-feature-name
git rebase develop
```

---

## 💻 Coding Standards

### JavaScript Style Guide

We follow the **Airbnb JavaScript Style Guide** with some modifications.

#### General Rules

1. **Use ES6+ features**
   ```javascript
   // Good
   const calculateScore = (answers) => {
     return answers.reduce((sum, answer) => sum + answer.points, 0);
   };

   // Avoid
   var calculateScore = function(answers) {
     var sum = 0;
     for (var i = 0; i < answers.length; i++) {
       sum += answers[i].points;
     }
     return sum;
   };
   ```

2. **Use async/await over callbacks**
   ```javascript
   // Good
   async function getQuestions(topic) {
     try {
       const questions = await db.query('SELECT * FROM questions WHERE topic = ?', [topic]);
       return questions;
     } catch (error) {
       logger.error('Error fetching questions:', error);
       throw error;
     }
   }

   // Avoid
   function getQuestions(topic, callback) {
     db.query('SELECT * FROM questions WHERE topic = ?', [topic], (err, questions) => {
       if (err) return callback(err);
       callback(null, questions);
     });
   }
   ```

3. **Use meaningful variable names**
   ```javascript
   // Good
   const userAnswers = quiz.answers.filter(answer => answer.userId === currentUser.id);
   const correctAnswerCount = userAnswers.filter(answer => answer.isCorrect).length;

   // Avoid
   const ua = quiz.ans.filter(a => a.uid === cu.id);
   const cac = ua.filter(a => a.ic).length;
   ```

4. **Add comments for complex logic**
   ```javascript
   // Calculate weighted score based on difficulty and time taken
   function calculateWeightedScore(answers, timeSpent) {
     const baseScore = answers.reduce((sum, answer) => {
       // Difficulty multiplier: Easy=1, Medium=1.5, Hard=2
       const difficultyMultiplier = getDifficultyMultiplier(answer.difficulty);
       return sum + (answer.isCorrect ? answer.points * difficultyMultiplier : 0);
     }, 0);

     // Time bonus: faster completion = higher bonus (max 20%)
     const timeBonus = calculateTimeBonus(timeSpent);
     return Math.round(baseScore * (1 + timeBonus));
   }
   ```

#### File Organization

```javascript
// 1. Imports
const express = require('express');
const { body, validationResult } = require('express-validator');

// 2. Constants
const MAX_QUESTIONS_PER_QUIZ = 50;
const DEFAULT_TIME_LIMIT = 1800; // 30 minutes

// 3. Helper functions
function validateQuizConfig(config) {
  // ...
}

// 4. Main functions/exports
async function createQuiz(req, res) {
  // ...
}

// 5. Exports
module.exports = {
  createQuiz,
  getQuiz,
  submitQuiz
};
```

### Backend Standards

#### Controller Structure

```javascript
// backend/controllers/exampleController.js
const db = require('../config/database');
const logger = require('../utils/logger');
const { validateInput } = require('../utils/validation');

/**
 * Get all items
 * @route GET /api/items
 * @access Public
 */
exports.getItems = async (req, res) => {
  try {
    const items = db.prepare('SELECT * FROM items').all();
    res.json({ success: true, data: items });
  } catch (error) {
    logger.error('Error fetching items:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

/**
 * Create new item
 * @route POST /api/items
 * @access Private
 */
exports.createItem = async (req, res) => {
  try {
    // Validate input
    const { error, value } = validateInput(req.body, itemSchema);
    if (error) {
      return res.status(400).json({ success: false, error: error.message });
    }

    // Create item
    const result = db.prepare('INSERT INTO items (name, value) VALUES (?, ?)')
      .run(value.name, value.value);

    res.status(201).json({
      success: true,
      data: { id: result.lastInsertRowid, ...value }
    });
  } catch (error) {
    logger.error('Error creating item:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};
```

#### Route Structure

```javascript
// backend/routes/example.js
const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const controller = require('../controllers/exampleController');

// Public routes
router.get('/', controller.getItems);
router.get('/:id', controller.getItem);

// Protected routes
router.post('/', authenticate, controller.createItem);
router.put('/:id', authenticate, controller.updateItem);
router.delete('/:id', authenticate, controller.deleteItem);

module.exports = router;
```

### Frontend Standards

#### JavaScript Modules

```javascript
// frontend/js/example.js

/**
 * Example Module
 * Handles example functionality
 */
const ExampleModule = (() => {
  // Private variables
  let state = {
    items: [],
    loading: false
  };

  // Private functions
  function updateUI() {
    // Update DOM
  }

  // Public API
  return {
    init() {
      // Initialize module
      this.loadItems();
    },

    async loadItems() {
      try {
        state.loading = true;
        const response = await API.get('/items');
        state.items = response.data;
        updateUI();
      } catch (error) {
        console.error('Error loading items:', error);
        showError('Failed to load items');
      } finally {
        state.loading = false;
      }
    }
  };
})();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  ExampleModule.init();
});
```

#### CSS Organization

```css
/* frontend/css/example.css */

/* 1. Variables */
:root {
  --primary-color: #4a90e2;
  --secondary-color: #f39c12;
  --text-color: #333;
  --border-radius: 8px;
}

/* 2. Base styles */
.example-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* 3. Component styles */
.example-card {
  background: white;
  border-radius: var(--border-radius);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

/* 4. State styles */
.example-card.loading {
  opacity: 0.6;
  pointer-events: none;
}

/* 5. Responsive styles */
@media (max-width: 768px) {
  .example-container {
    padding: 10px;
  }
}
```

---

## 📝 Commit Guidelines

We follow the **Conventional Commits** specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semicolons, etc.)
- **refactor**: Code refactoring
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Maintenance tasks
- **ci**: CI/CD changes

### Examples

```bash
# Feature
git commit -m "feat(quiz): add timer functionality to quiz interface"

# Bug fix
git commit -m "fix(auth): resolve token expiration issue"

# Documentation
git commit -m "docs(api): update API documentation with new endpoints"

# Multiple changes
git commit -m "feat(leaderboard): add topic-specific rankings

- Add new API endpoint for topic rankings
- Update frontend to display topic leaderboards
- Add database indexes for performance

Closes #123"
```

### Commit Best Practices

1. **Keep commits atomic** - One logical change per commit
2. **Write clear messages** - Explain what and why, not how
3. **Reference issues** - Use "Closes #123" or "Fixes #456"
4. **Test before committing** - Ensure code works
5. **Don't commit secrets** - Never commit API keys, passwords, etc.

---

## 🔀 Pull Request Process

### Before Submitting

1. **Update your branch**
   ```bash
   git checkout develop
   git pull upstream develop
   git checkout your-feature-branch
   git rebase develop
   ```

2. **Run tests**
   ```bash
   node tests/test-api.js
   npm test
   ```

3. **Check code style**
   ```bash
   npm run lint
   ```

4. **Update documentation** if needed

### Creating a Pull Request

1. **Push your branch**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open PR on GitHub**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Select base: `develop` and compare: `your-feature-branch`
   - Fill in the PR template

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] All tests pass
- [ ] Added new tests
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated
- [ ] All tests passing

## Related Issues
Closes #123
```

### Review Process

1. **Automated checks** - CI/CD runs tests
2. **Code review** - Maintainers review code
3. **Feedback** - Address review comments
4. **Approval** - At least one approval required
5. **Merge** - Maintainer merges PR

### After Merge

1. **Delete your branch**
   ```bash
   git branch -d feature/your-feature-name
   git push origin --delete feature/your-feature-name
   ```

2. **Update your fork**
   ```bash
   git checkout develop
   git pull upstream develop
   ```

---

## 🐛 Issue Reporting

### Before Creating an Issue

1. **Search existing issues** - Check if already reported
2. **Check documentation** - Might be expected behavior
3. **Try latest version** - Issue might be fixed
4. **Gather information** - Collect relevant details

### Bug Report Template

Use the template in [tests/BUG_REPORT_TEMPLATE.md](tests/BUG_REPORT_TEMPLATE.md):

```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Node.js: [e.g., 18.17.0]
- Version: [e.g., 1.0.0]

## Screenshots
Add screenshots if applicable

## Additional Context
Any other relevant information
```

### Feature Request Template

```markdown
## Feature Description
Clear description of the feature

## Problem Statement
What problem does this solve?

## Proposed Solution
How should it work?

## Alternatives Considered
Other approaches you've thought about

## Additional Context
Any other relevant information
```

---

## 🧪 Testing Requirements

### Running Tests

```bash
# Run all tests
npm test

# Run API tests
node tests/test-api.js

# Run specific test file
node tests/specific-test.js
```

### Writing Tests

#### Backend Tests

```javascript
// tests/example.test.js
const request = require('supertest');
const app = require('../backend/server');

describe('Example API', () => {
  let authToken;

  beforeAll(async () => {
    // Setup: Login and get token
    const response = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password' });
    authToken = response.body.token;
  });

  describe('GET /api/items', () => {
    it('should return all items', async () => {
      const response = await request(app)
        .get('/api/items')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should return 401 without auth', async () => {
      const response = await request(app).get('/api/items');
      expect(response.status).toBe(401);
    });
  });
});
```

#### Frontend Tests

```javascript
// tests/frontend.test.js
describe('Quiz Interface', () => {
  beforeEach(() => {
    // Setup DOM
    document.body.innerHTML = '<div id="quiz-container"></div>';
  });

  it('should display question', () => {
    const question = {
      id: 1,
      text: 'What is 2 + 2?',
      options: ['3', '4', '5', '6']
    };

    displayQuestion(question);

    const questionText = document.querySelector('.question-text');
    expect(questionText.textContent).toBe('What is 2 + 2?');
  });
});
```

### Test Coverage

Aim for:
- **Unit tests**: 80%+ coverage
- **Integration tests**: Critical paths covered
- **E2E tests**: Main user flows covered

---

## 📚 Documentation

### Code Documentation

Use JSDoc for functions:

```javascript
/**
 * Calculate quiz score based on answers
 * @param {Array<Object>} answers - Array of answer objects
 * @param {number} answers[].points - Points for the answer
 * @param {boolean} answers[].isCorrect - Whether answer is correct
 * @param {string} answers[].difficulty - Question difficulty level
 * @returns {number} Total calculated score
 * @throws {Error} If answers array is invalid
 * @example
 * const score = calculateScore([
 *   { points: 10, isCorrect: true, difficulty: 'easy' },
 *   { points: 20, isCorrect: false, difficulty: 'hard' }
 * ]);
 */
function calculateScore(answers) {
  // Implementation
}
```

### Documentation Updates

When adding features, update:
- **README.md** - If user-facing
- **API_DOCUMENTATION.md** - If adding/changing APIs
- **DEVELOPMENT_GUIDE.md** - If changing dev process
- **Code comments** - For complex logic

---

## 👥 Community

### Communication Channels

- **GitHub Issues** - Bug reports and feature requests
- **GitHub Discussions** - General questions and ideas
- **Pull Requests** - Code contributions
- **Email** - contact@example.com

### Getting Help

1. **Check documentation** - Most questions answered here
2. **Search issues** - Someone might have asked before
3. **Ask in discussions** - Community can help
4. **Contact maintainers** - For sensitive issues

### Recognition

Contributors are recognized in:
- **CONTRIBUTORS.md** - List of all contributors
- **Release notes** - Mentioned in changelogs
- **README.md** - Special acknowledgments

---

## 🎯 Areas for Contribution

### High Priority

- [ ] Add more questions to database
- [ ] Improve test coverage
- [ ] Performance optimizations
- [ ] Accessibility improvements
- [ ] Mobile responsiveness

### Medium Priority

- [ ] Add new question types
- [ ] Implement social features
- [ ] Add email notifications
- [ ] Create admin panel
- [ ] Add data export features

### Low Priority

- [ ] Theme customization
- [ ] Internationalization (i18n)
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Video explanations

### Good First Issues

Look for issues labeled `good-first-issue` - these are:
- Well-documented
- Limited in scope
- Good for beginners
- Have clear acceptance criteria

---

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

## 🙏 Thank You

Thank you for contributing to the Mathematics Quiz Game! Your efforts help make this project better for everyone.

**Questions?** Feel free to ask in GitHub Discussions or contact the maintainers.

**Happy Contributing! 🎉**