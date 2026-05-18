# Backend Setup Guide

## Phase 2: Backend API Development - Complete ✅

This document provides instructions for setting up and running the Mathematics Quiz Game backend API.

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # Database connection and utilities
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── questionController.js # Question management
│   └── quizController.js    # Quiz session management
├── database/
│   ├── schema.sql           # Database schema with 8 tables
│   ├── init.js              # Database initialization script
│   └── quiz_game.db         # SQLite database (created after init)
├── middleware/
│   └── auth.js              # Authentication middleware
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── questions.js         # Question routes
│   └── quiz.js              # Quiz routes
├── utils/
│   └── validation.js        # Input validation utilities
└── server.js                # Express server entry point
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

This installs:
- `express` (4.18.x) - Web framework
- `better-sqlite3` (9.2.x) - SQLite database driver
- `bcrypt` (5.1.x) - Password hashing
- `express-session` (1.17.x) - Session management
- `cors` (2.8.x) - Cross-origin resource sharing
- `dotenv` (16.3.x) - Environment variables

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and update values:

```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:5173
```

### 3. Initialize Database

Run the database initialization script:

```bash
npm run init-db
```

This creates:
- SQLite database at `backend/database/quiz_game.db`
- 8 tables (users, questions, quiz_sessions, quiz_answers, user_progress, leaderboards, achievements, user_achievements)
- Sample questions and achievements

### 4. Start Server

Development mode (with auto-reload):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server will start on `http://localhost:3000`

## 📊 Database Schema

### Tables Created

1. **users** - User accounts and profiles
2. **questions** - Quiz questions with metadata
3. **quiz_sessions** - Individual quiz sessions
4. **quiz_answers** - User answers to questions
5. **user_progress** - Progress tracking by topic/difficulty
6. **leaderboards** - Ranking and scores
7. **achievements** - Available achievements
8. **user_achievements** - User-earned achievements

See `docs/DATABASE_SCHEMA.md` for detailed schema documentation.

## 🔌 API Endpoints

### Authentication (`/api/auth`)

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `GET /api/auth/check` - Check authentication status

### Questions (`/api/questions`)

- `GET /api/questions` - Get all questions (with filters)
- `GET /api/questions/topics` - Get list of topics
- `GET /api/questions/random` - Get random questions
- `GET /api/questions/:id` - Get question by ID
- `GET /api/questions/:id/stats` - Get question statistics
- `POST /api/questions` - Create new question
- `PUT /api/questions/:id` - Update question
- `DELETE /api/questions/:id` - Delete question

### Quiz (`/api/quiz`)

- `POST /api/quiz` - Create new quiz session
- `GET /api/quiz/history` - Get user's quiz history
- `GET /api/quiz/progress` - Get user's progress
- `GET /api/quiz/:sessionId` - Get quiz session details
- `GET /api/quiz/:sessionId/next` - Get next question
- `POST /api/quiz/:sessionId/answer` - Submit answer
- `POST /api/quiz/:sessionId/complete` - Complete quiz

See `docs/API_DOCUMENTATION.md` for detailed API documentation.

## 🧪 Testing the API

### Health Check

```bash
curl http://localhost:3000/health
```

### Register a User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "display_name": "Test User"
  }'
```

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

### Get Questions

```bash
curl http://localhost:3000/api/questions?topic=arithmetic&difficulty=elementary
```

## 🔒 Security Features

- **Password Hashing**: Bcrypt with 10 salt rounds
- **Session-based Authentication**: Secure HTTP-only cookies
- **Input Validation**: Comprehensive validation for all inputs
- **SQL Injection Prevention**: Parameterized queries
- **CORS Protection**: Configured for specific frontend origin

## 🛠️ Development

### File Watching

The `npm run dev` command uses Node.js built-in `--watch` flag for auto-reload on file changes.

### Database Management

View database contents:

```bash
sqlite3 backend/database/quiz_game.db
```

Reset database:

```bash
rm backend/database/quiz_game.db
npm run init-db
```

### Adding New Endpoints

1. Create controller function in `backend/controllers/`
2. Add route in `backend/routes/`
3. Import and use route in `backend/server.js`

## 📝 Sample Data

The database is initialized with:
- 10 sample questions across different topics and difficulties
- 5 sample achievements
- No users (register to create)

## 🐛 Troubleshooting

### Port Already in Use

Change the PORT in `.env` file or kill the process:

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

### Database Locked

Close any SQLite connections and restart the server.

### Module Not Found

Ensure all dependencies are installed:

```bash
npm install
```

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.18.2 | Web framework |
| better-sqlite3 | ^9.2.2 | SQLite driver |
| bcrypt | ^5.1.1 | Password hashing |
| express-session | ^1.17.3 | Session management |
| cors | ^2.8.5 | CORS middleware |
| dotenv | ^16.3.1 | Environment variables |

## 🎯 Next Steps

1. ✅ Backend API is complete and functional
2. 📱 Phase 3: Frontend Development
   - Create React application
   - Implement UI components
   - Connect to backend API
   - Add quiz gameplay interface

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [better-sqlite3 Documentation](https://github.com/WiseLibs/better-sqlite3)
- [SQLite Documentation](https://www.sqlite.org/docs.html)

## 🤝 Contributing

When adding new features:
1. Follow existing code structure
2. Add input validation
3. Include error handling
4. Update API documentation
5. Test all endpoints

---

**Backend Phase 2 Status**: ✅ Complete

All core backend functionality has been implemented and is ready for frontend integration.