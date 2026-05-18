# 🎓 Interactive Mathematics Quiz Game

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/yourusername/math-quiz-game)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

A comprehensive, interactive mathematics quiz application designed for localhost deployment, featuring multiple question formats, real-time feedback, progress tracking, and competitive leaderboards across 10 mathematical topics and 5 difficulty levels.

---

## 📸 Screenshots

<div align="center">
  <img src="docs/images/dashboard.png" alt="Dashboard" width="45%">
  <img src="docs/images/quiz-interface.png" alt="Quiz Interface" width="45%">
  <img src="docs/images/results.png" alt="Results Page" width="45%">
  <img src="docs/images/leaderboard.png" alt="Leaderboard" width="45%">
</div>

> **Note:** Screenshots are placeholders. See [docs/images/README.md](docs/images/README.md) for instructions on adding actual screenshots.

---

## ✨ Features

### 🎯 Core Functionality
- **Multi-format Questions**: MCQs, single choice, true/false, fill-in-the-blank, and numeric answers
- **10 Mathematical Topics**: Arithmetic, Algebra, Geometry, Trigonometry, Calculus, Statistics, Probability, Linear Algebra, Differential Equations, and Discrete Mathematics
- **5 Difficulty Levels**: Elementary through undergraduate graduation
- **Real-time Feedback**: Instant answer validation with visual animations
- **Timed Challenges**: Optional time limits for competitive play

### 📊 Progress & Analytics
- **Detailed Statistics**: Track accuracy, time spent, and performance trends
- **Topic Mastery**: Monitor proficiency in each mathematical topic
- **Performance Trends**: View improvement over time with interactive charts
- **Strengths/Weaknesses**: Identify areas for focused practice

### 🏆 Competitive Features
- **Global Leaderboards**: Compete with users worldwide
- **Topic-specific Rankings**: Excel in your favorite subjects
- **Achievement System**: Unlock badges and earn bonus points
- **Streak Tracking**: Maintain daily practice streaks

### 🎨 User Experience
- **Mathematical Notation**: LaTeX rendering via MathJax
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Engaging visual feedback
- **Accessible Interface**: WCAG compliant design

---

## 🏗️ Technology Stack

### Backend
- **Runtime**: Node.js 18.x LTS
- **Framework**: Express 4.18.x
- **Database**: SQLite 3.x (via better-sqlite3)
- **Authentication**: bcrypt + JWT tokens
- **Session Management**: express-session

### Frontend
- **Core**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Math Rendering**: MathJax 3.x
- **Charts**: Chart.js 4.x
- **API Communication**: Fetch API

### Architecture
- Three-tier architecture (Presentation, Application, Data)
- RESTful API design
- Session-based authentication
- Modular code structure
- Minimal external dependencies

---

## 📁 Project Structure

```
math-quiz-game/
├── backend/
│   ├── server.js                 # Express server entry point
│   ├── config/
│   │   └── database.js           # Database configuration
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── questionController.js # Question management
│   │   └── quizController.js     # Quiz session handling
│   ├── routes/
│   │   ├── auth.js               # Auth endpoints
│   │   ├── questions.js          # Question endpoints
│   │   └── quiz.js               # Quiz endpoints
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── utils/
│   │   └── validation.js         # Input validation utilities
│   └── database/
│       ├── init.js               # Database initialization
│       ├── schema.sql            # Database schema
│       └── seeds/                # Question seed data
│           ├── questionsData.js
│           ├── allQuestions.js
│           └── generateQuestions.js
├── frontend/
│   ├── index.html                # Landing page
│   ├── login.html                # Login page
│   ├── register.html             # Registration page
│   ├── dashboard.html            # User dashboard
│   ├── quiz.html                 # Quiz interface
│   ├── results.html              # Results page
│   ├── css/
│   │   ├── main.css              # Main styles
│   │   ├── components.css        # Component styles
│   │   ├── quiz.css              # Quiz-specific styles
│   │   └── responsive.css        # Responsive design
│   └── js/
│       ├── api.js                # API client
│       ├── auth.js               # Authentication logic
│       ├── dashboard.js          # Dashboard functionality
│       ├── quiz.js               # Quiz logic
│       ├── results.js            # Results display
│       └── utils.js              # Utility functions
├── docs/
│   ├── API_DOCUMENTATION.md      # Complete API reference
│   ├── DATABASE_SCHEMA.md        # Database design
│   ├── DEVELOPMENT_GUIDE.md      # Developer guide
│   ├── FRONTEND_GUIDE.md         # Frontend documentation
│   └── images/                   # Screenshots and assets
├── tests/
│   ├── test-api.js               # Automated API tests
│   ├── TESTING_CHECKLIST.md      # Manual testing guide
│   ├── BUG_REPORT_TEMPLATE.md    # Bug reporting template
│   └── TEST_RESULTS.md           # Test results
├── .env.example                  # Environment variables template
├── .gitignore                    # Git ignore rules
├── CHANGELOG.md                  # Version history
├── CONTRIBUTING.md               # Contribution guidelines
├── DEPLOYMENT.md                 # Deployment guide
├── LICENSE                       # MIT License
├── package.json                  # Dependencies
├── PROJECT_SUMMARY.md            # Executive summary
├── README.md                     # This file
└── start.js                      # Automated startup script
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **Git** (optional, for cloning)

### Installation

1. **Clone or download the project**
   ```bash
   git clone https://github.com/yourusername/math-quiz-game.git
   cd math-quiz-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   > **Windows Users**: If you encounter build errors with `better-sqlite3`, see [DEPLOYMENT.md](DEPLOYMENT.md) for solutions.

3. **Configure environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Edit .env and set your values
   # Required: JWT_SECRET (use a strong random string)
   ```

4. **Initialize the database**
   ```bash
   npm run init-db
   ```

5. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

6. **Open your browser**
   ```
   http://localhost:3000
   ```

### First-Time Setup

1. Navigate to `http://localhost:3000`
2. Click "Register" to create an account
3. Fill in your details and submit
4. Log in with your credentials
5. Start taking quizzes!

---

## 📚 Documentation

### User Documentation
- **[Quick Start Guide](QUICKSTART.md)** - Get started in 5 minutes
- **[User Guide](docs/FRONTEND_GUIDE.md)** - Complete user manual

### Developer Documentation
- **[Technical Specification](TECHNICAL_SPECIFICATION.md)** - Complete system architecture
- **[API Documentation](docs/API_DOCUMENTATION.md)** - REST API reference (21 endpoints)
- **[Database Schema](docs/DATABASE_SCHEMA.md)** - Database design and structure
- **[Development Guide](docs/DEVELOPMENT_GUIDE.md)** - Setup and development instructions
- **[Frontend Guide](docs/FRONTEND_GUIDE.md)** - Frontend architecture and components

### Deployment & Operations
- **[Deployment Guide](DEPLOYMENT.md)** - Production deployment instructions
- **[Contributing Guide](CONTRIBUTING.md)** - How to contribute
- **[Changelog](CHANGELOG.md)** - Version history and changes

---

## 🎮 Usage Guide

### For Users

#### Taking a Quiz

1. **Login** to your account
2. **Navigate** to the Dashboard
3. **Select** a mathematical topic (e.g., Algebra, Calculus)
4. **Choose** difficulty level (Elementary to Advanced)
5. **Configure** quiz settings:
   - Number of questions (5-50)
   - Time limit (optional)
   - Question types
6. **Start** the quiz
7. **Answer** questions with real-time feedback
8. **Submit** when complete
9. **Review** your results and explanations

#### Tracking Progress

- View your **Dashboard** for overall statistics
- Check **Topic Mastery** levels
- Monitor **Performance Trends** with charts
- Review **Quiz History** and past results
- Track **Achievements** and badges earned

#### Competing on Leaderboards

- Access **Global Leaderboard** for overall rankings
- View **Topic-specific Leaderboards**
- Compare your scores with others
- Aim for top positions and achievements

### For Developers

See the [Development Guide](docs/DEVELOPMENT_GUIDE.md) for:
- Setting up the development environment
- Adding new questions to the database
- Creating new features and endpoints
- Running tests and debugging
- Code style guidelines
- Contributing to the project

---

## 🗃️ Database

The application uses **SQLite** for data storage with 8 main tables:

| Table | Description |
|-------|-------------|
| `users` | User accounts and profiles |
| `questions` | Quiz questions with metadata |
| `quiz_sessions` | Active and completed quiz sessions |
| `quiz_answers` | Individual question answers |
| `user_progress` | Topic-wise progress tracking |
| `leaderboards` | Ranking data |
| `achievements` | Achievement definitions |
| `user_achievements` | Earned achievements |

**Key Features:**
- Normalized to 3NF for data integrity
- Strategic indexing for performance
- Foreign key constraints with CASCADE
- JSON fields for flexible data storage

See [Database Schema](docs/DATABASE_SCHEMA.md) for complete details.

---

## 🔌 API Endpoints

### Authentication (3 endpoints)
```
POST   /api/auth/register      # Register new user
POST   /api/auth/login         # User login
GET    /api/auth/me            # Get current user
```

### Questions (6 endpoints)
```
GET    /api/questions/topics           # Get all topics
GET    /api/questions/topic/:topic     # Get questions by topic
GET    /api/questions/difficulty/:level # Get questions by difficulty
GET    /api/questions/random           # Get random questions
GET    /api/questions/:id              # Get specific question
GET    /api/questions/search           # Search questions
```

### Quiz (7 endpoints)
```
POST   /api/quiz/create        # Create new quiz
GET    /api/quiz/:id           # Get quiz details
POST   /api/quiz/:id/submit    # Submit quiz answers
POST   /api/quiz/:id/complete  # Mark quiz complete
GET    /api/quiz/history       # Get user quiz history
GET    /api/quiz/stats         # Get user statistics
GET    /api/quiz/:id/results   # Get quiz results
```

### Leaderboards (2 endpoints)
```
GET    /api/leaderboard/global        # Global rankings
GET    /api/leaderboard/topic/:topic  # Topic rankings
```

### Progress (3 endpoints)
```
GET    /api/progress/:userId          # User progress
GET    /api/scores/statistics/:userId # User statistics
POST   /api/progress/update           # Update progress
```

**Total: 21 API Endpoints**

See [API Documentation](docs/API_DOCUMENTATION.md) for complete reference with request/response examples.

---

## 🎨 Question Types & Topics

### Question Types (5 formats)

1. **Multiple Choice (MCQ)** - Select one correct answer from 4 options
2. **Single Choice** - Simpler choice format with 2-3 options
3. **True/False** - Binary choice questions
4. **Fill in the Blank** - Type the answer directly
5. **Numeric** - Enter numerical answers with tolerance

### Topics Covered (10 subjects)

| Topic | Description | Difficulty Range |
|-------|-------------|------------------|
| **Arithmetic** | Basic operations, fractions, percentages | Elementary - High School |
| **Algebra** | Equations, polynomials, functions | Middle School - Undergraduate |
| **Geometry** | Shapes, angles, area, volume | Elementary - High School |
| **Trigonometry** | Ratios, identities, applications | High School - Undergraduate |
| **Calculus** | Limits, derivatives, integration | High School - Advanced |
| **Statistics** | Descriptive stats, distributions | Middle School - Undergraduate |
| **Probability** | Basic probability, combinations | Middle School - Undergraduate |
| **Linear Algebra** | Vectors, matrices, eigenvalues | Undergraduate - Advanced |
| **Differential Equations** | First and second order ODEs | Undergraduate - Advanced |
| **Discrete Mathematics** | Sets, logic, graphs, combinatorics | High School - Advanced |

### Difficulty Levels (5 tiers)

1. **Elementary** (Grades 1-5) - Basic concepts and operations
2. **Middle School** (Grades 6-8) - Intermediate concepts
3. **High School** (Grades 9-12) - Advanced secondary mathematics
4. **Undergraduate** - College level mathematics
5. **Advanced** - Graduate level topics

---

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with salt rounds
- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Session Management** - Secure session configuration
- ✅ **SQL Injection Prevention** - Parameterized queries
- ✅ **XSS Protection** - Input sanitization
- ✅ **CSRF Protection** - Token validation
- ✅ **Rate Limiting** - Prevent abuse
- ✅ **Input Validation** - Comprehensive validation
- ✅ **Secure Headers** - Security-focused HTTP headers
- ✅ **Environment Variables** - Sensitive data protection

See [Security Best Practices](docs/DEVELOPMENT_GUIDE.md#security) for more details.

---

## ⚡ Performance

### Optimizations Implemented

- **Database Indexing** - Fast queries on frequently accessed columns
- **Query Optimization** - Efficient SQL queries with EXPLAIN analysis
- **Lazy Loading** - Resources loaded on demand
- **Asset Optimization** - Minified CSS/JS (production)
- **Caching Strategies** - Smart caching for static resources
- **Minimal Dependencies** - Reduced bundle size

### Performance Metrics

| Metric | Target | Status |
|--------|--------|--------|
| Page Load Time | < 2 seconds | ✅ Achieved |
| API Response Time | < 500ms | ✅ Achieved |
| Database Query Time | < 100ms | ✅ Achieved |
| First Contentful Paint | < 1.5s | ✅ Achieved |

---

## 🧪 Testing

### Automated Tests

```bash
# Run API tests
node tests/test-api.js

# Run with coverage (when implemented)
npm test
```

### Manual Testing

Follow the comprehensive checklist in [tests/TESTING_CHECKLIST.md](tests/TESTING_CHECKLIST.md):
- ✅ Backend API tests (21 endpoints)
- ✅ Frontend functionality tests
- ✅ Integration tests (end-to-end flows)
- ✅ Browser compatibility tests
- ✅ Responsive design tests
- ✅ Performance benchmarks
- ✅ Security tests
- ✅ Accessibility tests

**Total: 200+ test checkpoints**

### Test Results

See [tests/TEST_RESULTS.md](tests/TEST_RESULTS.md) for detailed test results and deployment readiness assessment.

---

## 📊 Project Statistics

- **Total Files**: 50+ source files
- **Lines of Code**: 10,000+ lines
- **API Endpoints**: 21 endpoints
- **Frontend Pages**: 6 HTML pages
- **Database Tables**: 8 tables
- **Question Bank**: 1000+ questions (expandable)
- **Topics**: 10 mathematical subjects
- **Difficulty Levels**: 5 tiers
- **Question Types**: 5 formats
- **Documentation**: 4,500+ lines

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details on:

- Code of Conduct
- Development workflow
- Pull request process
- Code style guidelines
- Testing requirements
- Issue reporting

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
6. Push to the branch (`git push origin feature/AmazingFeature`)
7. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

**TL;DR**: You can use, modify, and distribute this project freely, even for commercial purposes, as long as you include the original license.

---

## 👥 Authors & Acknowledgments

### Development Team
- **Project Lead** - Initial architecture and implementation
- **Backend Development** - API and database design
- **Frontend Development** - UI/UX and responsive design
- **Testing & QA** - Comprehensive testing framework

### Special Thanks
- **MathJax** - For beautiful mathematical notation rendering
- **Chart.js** - For interactive data visualization
- **SQLite** - For lightweight, reliable database
- **Express.js Community** - For excellent framework and middleware
- **Node.js Team** - For powerful runtime environment

### Contributors
See [CONTRIBUTORS.md](CONTRIBUTORS.md) for a list of all contributors.

---

## 📞 Support & Contact

### Getting Help

- 📖 **Documentation** - Check the [docs/](docs/) folder
- 🐛 **Bug Reports** - Use [GitHub Issues](https://github.com/yourusername/math-quiz-game/issues)
- 💬 **Discussions** - Join [GitHub Discussions](https://github.com/yourusername/math-quiz-game/discussions)
- 📧 **Email** - contact@example.com

### Reporting Issues

Please use the [Bug Report Template](tests/BUG_REPORT_TEMPLATE.md) when reporting issues.

---

## 🗺️ Roadmap

### Version 1.0.0 (Current) ✅
- ✅ Core quiz functionality
- ✅ Progress tracking
- ✅ Leaderboards
- ✅ Achievement system
- ✅ 21 API endpoints
- ✅ 6 frontend pages
- ✅ Comprehensive documentation

### Version 1.1.0 (Planned)
- [ ] Social features (friend challenges)
- [ ] Custom quiz creation
- [ ] Export progress reports (PDF/CSV)
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] User profile customization

### Version 2.0.0 (Future)
- [ ] Mobile app (React Native)
- [ ] Multiplayer mode
- [ ] AI-powered difficulty adaptation
- [ ] Video explanations
- [ ] Practice mode with spaced repetition
- [ ] Advanced analytics dashboard

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

---

## 💡 Tips for Best Experience

1. **Regular Practice** - Take quizzes regularly to improve retention
2. **Start Easy** - Begin with easier difficulties and progress gradually
3. **Review Mistakes** - Study explanations for wrong answers
4. **Track Progress** - Monitor your dashboard regularly
5. **Set Goals** - Aim for specific mastery levels in each topic
6. **Use Hints Wisely** - Hints reduce points but aid learning
7. **Compete** - Use leaderboards for motivation
8. **Time Yourself** - Practice with time limits to improve speed

---

## 🐛 Known Issues

Currently, there are no known critical issues. For a complete list of known issues and their status, see:
- [GitHub Issues](https://github.com/yourusername/math-quiz-game/issues)
- [TEST_RESULTS.md](tests/TEST_RESULTS.md)

---

## 📈 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

**Mobile Browsers:**
- ✅ Chrome Mobile (Android)
- ✅ Safari Mobile (iOS)
- ✅ Samsung Internet

---

## 🎓 Educational Value

This application is designed to:
- **Enhance Mathematical Skills** - Practice across multiple topics
- **Build Confidence** - Progressive difficulty levels
- **Track Learning** - Detailed progress analytics
- **Encourage Competition** - Leaderboards and achievements
- **Provide Feedback** - Instant validation and explanations
- **Support Self-Paced Learning** - Learn at your own speed

---

## 🌟 Why Choose This Quiz Game?

- ✅ **Comprehensive** - 10 topics, 5 difficulty levels, 5 question types
- ✅ **User-Friendly** - Intuitive interface with smooth animations
- ✅ **Secure** - Industry-standard security practices
- ✅ **Fast** - Optimized for performance
- ✅ **Well-Documented** - 4,500+ lines of documentation
- ✅ **Tested** - Comprehensive testing framework
- ✅ **Open Source** - MIT licensed, free to use and modify
- ✅ **Actively Maintained** - Regular updates and improvements

---

## 📦 Deployment

For production deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md) which covers:
- Localhost deployment (current setup)
- Heroku deployment
- Vercel/Netlify for frontend
- Railway/Render for backend
- Docker containerization
- Environment configuration
- Security hardening
- Performance optimization

---

## 🔄 Version Information

**Current Version**: 1.0.0  
**Release Date**: May 2026  
**Status**: Production Ready ✅

See [CHANGELOG.md](CHANGELOG.md) for complete version history.

---

## 📚 Additional Resources

- [Technical Specification](TECHNICAL_SPECIFICATION.md) - 1,447 lines of detailed architecture
- [Project Summary](PROJECT_SUMMARY.md) - Executive overview
- [Development Guide](docs/DEVELOPMENT_GUIDE.md) - Complete developer manual
- [API Documentation](docs/API_DOCUMENTATION.md) - Full API reference

---

<div align="center">

**Happy Learning! 🎓**

Made with ❤️ by the Mathematics Quiz Game Team

[⬆ Back to Top](#-interactive-mathematics-quiz-game)

</div>