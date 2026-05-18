# API Documentation

## Overview

This document provides comprehensive documentation for all REST API endpoints in the Interactive Mathematics Quiz Game. All endpoints follow RESTful conventions and return JSON responses.

## Base URL

```
http://localhost:3000/api
```

## Authentication

Most endpoints require authentication via session cookies. After successful login, a session cookie is automatically set and included in subsequent requests.

### Authentication Flow
1. User registers or logs in
2. Server creates session and sets cookie
3. Cookie is automatically included in subsequent requests
4. Session expires after 24 hours of inactivity

## Response Format

### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |

## Rate Limiting

- **Window**: 15 minutes
- **Max Requests**: 100 per window
- **Headers**: 
  - `X-RateLimit-Limit`: Maximum requests allowed
  - `X-RateLimit-Remaining`: Requests remaining
  - `X-RateLimit-Reset`: Time when limit resets

---

## Authentication Endpoints

### Register New User

Create a new user account.

**Endpoint:** `POST /api/auth/register`

**Authentication:** Not required

**Request Body:**
```json
{
  "username": "string (3-50 chars, alphanumeric + underscore)",
  "email": "string (valid email format)",
  "password": "string (min 8 chars)",
  "displayName": "string (optional, max 100 chars)"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "userId": 1,
    "username": "johndoe",
    "displayName": "John Doe",
    "token": "session-token"
  }
}
```

**Error Responses:**
- `400` - Invalid input (validation errors)
- `409` - Username or email already exists

**Example:**
```javascript
fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'johndoe',
    email: 'john@example.com',
    password: 'SecurePass123',
    displayName: 'John Doe'
  })
});
```

---

### Login

Authenticate existing user.

**Endpoint:** `POST /api/auth/login`

**Authentication:** Not required

**Request Body:**
```json
{
  "username": "string (username or email)",
  "password": "string"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "userId": 1,
    "username": "johndoe",
    "displayName": "John Doe",
    "email": "john@example.com",
    "totalPoints": 1250,
    "level": 5,
    "token": "session-token"
  }
}
```

**Error Responses:**
- `400` - Missing credentials
- `401` - Invalid credentials

---

### Logout

End user session.

**Endpoint:** `POST /api/auth/logout`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### Get Current User

Get authenticated user information.

**Endpoint:** `GET /api/auth/me`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "userId": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "displayName": "John Doe",
    "avatarUrl": "https://example.com/avatar.jpg",
    "totalPoints": 1250,
    "level": 5,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "lastLogin": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `401` - Not authenticated

---

## Quiz Endpoints

### Get Available Topics

Retrieve all available quiz topics with metadata.

**Endpoint:** `GET /api/quiz/topics`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "topic": "arithmetic",
      "displayName": "Arithmetic",
      "description": "Basic mathematical operations",
      "questionCount": 150,
      "difficulties": ["elementary", "middle_school", "high_school"],
      "icon": "calculator"
    },
    {
      "topic": "algebra",
      "displayName": "Algebra",
      "description": "Equations and expressions",
      "questionCount": 200,
      "difficulties": ["middle_school", "high_school", "undergraduate"],
      "icon": "function"
    }
  ]
}
```

---

### Start Quiz Session

Initialize a new quiz session.

**Endpoint:** `POST /api/quiz/start`

**Authentication:** Required

**Request Body:**
```json
{
  "topic": "string (required)",
  "difficulty": "string (required)",
  "questionCount": "integer (1-50, default: 10)",
  "quizType": "string (practice|challenge, default: practice)",
  "isTimed": "boolean (default: false)",
  "timeLimit": "integer (seconds, required if isTimed=true)"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "sessionId": 123,
    "topic": "algebra",
    "difficulty": "high_school",
    "totalQuestions": 10,
    "isTimed": true,
    "timeLimit": 600,
    "startedAt": "2024-01-15T10:30:00.000Z",
    "questions": [
      {
        "questionId": 456,
        "questionNumber": 1,
        "type": "mcq",
        "questionText": "Solve for x: 2x + 5 = 13",
        "questionLatex": "2x + 5 = 13",
        "options": [
          {"id": "a", "text": "x = 3", "latex": "x = 3"},
          {"id": "b", "text": "x = 4", "latex": "x = 4"},
          {"id": "c", "text": "x = 5", "latex": "x = 5"},
          {"id": "d", "text": "x = 6", "latex": "x = 6"}
        ],
        "points": 10,
        "timeLimit": 60,
        "hasHints": true
      }
    ]
  }
}
```

**Error Responses:**
- `400` - Invalid parameters
- `404` - Topic or difficulty not found

---

### Submit Answer

Submit answer for a question in active quiz session.

**Endpoint:** `POST /api/quiz/submit-answer`

**Authentication:** Required

**Request Body:**
```json
{
  "sessionId": "integer (required)",
  "questionId": "integer (required)",
  "answer": "string (required)",
  "timeTaken": "integer (seconds, required)",
  "hintsUsed": "integer (default: 0)"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "isCorrect": true,
    "correctAnswer": "b",
    "explanation": "Subtract 5 from both sides: 2x = 8, then divide by 2: x = 4",
    "explanationLatex": "2x = 8 \\Rightarrow x = 4",
    "pointsEarned": 10,
    "currentScore": 50,
    "questionsAnswered": 5,
    "totalQuestions": 10,
    "accuracy": 80.0
  }
}
```

**Error Responses:**
- `400` - Invalid input
- `404` - Session or question not found
- `409` - Question already answered

---

### Get Hint

Request a hint for current question.

**Endpoint:** `GET /api/quiz/hint/:sessionId/:questionId`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "hint": "Start by isolating the term with x",
    "hintsRemaining": 2,
    "pointsPenalty": 2
  }
}
```

**Error Responses:**
- `404` - Session or question not found
- `400` - No hints available

---

### Complete Quiz

Mark quiz session as complete and get final results.

**Endpoint:** `POST /api/quiz/complete`

**Authentication:** Required

**Request Body:**
```json
{
  "sessionId": "integer (required)"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "sessionId": 123,
    "totalScore": 85,
    "maxScore": 100,
    "correctAnswers": 9,
    "totalQuestions": 10,
    "accuracy": 90.0,
    "totalTime": 450,
    "averageTimePerQuestion": 45,
    "rank": 15,
    "percentile": 85,
    "pointsEarned": 85,
    "newTotalPoints": 1335,
    "levelUp": false,
    "achievements": [
      {
        "id": 5,
        "name": "Quick Thinker",
        "description": "Complete quiz in under 5 minutes",
        "points": 10
      }
    ],
    "breakdown": [
      {
        "questionId": 456,
        "isCorrect": true,
        "pointsEarned": 10,
        "timeTaken": 45
      }
    ]
  }
}
```

**Error Responses:**
- `404` - Session not found
- `400` - Session already completed

---

### Get Quiz Session

Retrieve details of a quiz session.

**Endpoint:** `GET /api/quiz/session/:sessionId`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "sessionId": 123,
    "userId": 1,
    "topic": "algebra",
    "difficulty": "high_school",
    "quizType": "practice",
    "totalQuestions": 10,
    "questionsAnswered": 5,
    "correctAnswers": 4,
    "currentScore": 40,
    "totalTime": 225,
    "startedAt": "2024-01-15T10:30:00.000Z",
    "completedAt": null,
    "isCompleted": false,
    "isTimed": true,
    "timeLimit": 600,
    "timeRemaining": 375
  }
}
```

---

### Get User Quiz History

Retrieve user's quiz history with pagination.

**Endpoint:** `GET /api/quiz/history`

**Authentication:** Required

**Query Parameters:**
- `limit` (integer, default: 10, max: 50)
- `offset` (integer, default: 0)
- `topic` (string, optional)
- `difficulty` (string, optional)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "quizzes": [
      {
        "sessionId": 123,
        "topic": "algebra",
        "difficulty": "high_school",
        "score": 85,
        "maxScore": 100,
        "accuracy": 85.0,
        "completedAt": "2024-01-15T11:00:00.000Z"
      }
    ],
    "total": 45,
    "limit": 10,
    "offset": 0
  }
}
```

---

## Question Endpoints

### Get Random Questions

Retrieve random questions matching criteria.

**Endpoint:** `GET /api/questions/random`

**Authentication:** Required

**Query Parameters:**
- `topic` (string, required)
- `difficulty` (string, required)
- `count` (integer, default: 1, max: 50)
- `type` (string, optional: mcq|single_choice|true_false|fill_blank|numeric)
- `exclude` (comma-separated question IDs to exclude)

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "questionId": 456,
      "topic": "algebra",
      "difficulty": "high_school",
      "type": "mcq",
      "questionText": "Solve for x: 2x + 5 = 13",
      "questionLatex": "2x + 5 = 13",
      "options": [
        {"id": "a", "text": "x = 3"},
        {"id": "b", "text": "x = 4"},
        {"id": "c", "text": "x = 5"},
        {"id": "d", "text": "x = 6"}
      ],
      "points": 10,
      "timeLimit": 60,
      "hasHints": true
    }
  ]
}
```

---

### Get Question by ID

Retrieve specific question details.

**Endpoint:** `GET /api/questions/:id`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "questionId": 456,
    "topic": "algebra",
    "subtopic": "linear_equations",
    "difficulty": "high_school",
    "type": "mcq",
    "questionText": "Solve for x: 2x + 5 = 13",
    "questionLatex": "2x + 5 = 13",
    "options": [
      {"id": "a", "text": "x = 3", "latex": "x = 3"},
      {"id": "b", "text": "x = 4", "latex": "x = 4"}
    ],
    "points": 10,
    "timeLimit": 60,
    "tags": ["linear_equations", "basic_algebra"],
    "difficultyRating": 0.45
  }
}
```

**Note:** Correct answer and explanation are not included in this endpoint.

---

## Score Endpoints

### Get User Scores

Retrieve user's score history.

**Endpoint:** `GET /api/scores/user/:userId`

**Authentication:** Required (must be own user or admin)

**Query Parameters:**
- `limit` (integer, default: 10, max: 100)
- `offset` (integer, default: 0)
- `topic` (string, optional)
- `difficulty` (string, optional)
- `sortBy` (string: score|date, default: date)
- `order` (string: asc|desc, default: desc)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "scores": [
      {
        "sessionId": 123,
        "topic": "algebra",
        "difficulty": "high_school",
        "score": 85,
        "maxScore": 100,
        "accuracy": 85.0,
        "questionsAnswered": 10,
        "correctAnswers": 9,
        "totalTime": 450,
        "completedAt": "2024-01-15T11:00:00.000Z"
      }
    ],
    "total": 45,
    "limit": 10,
    "offset": 0
  }
}
```

---

### Get User Statistics

Retrieve comprehensive user statistics.

**Endpoint:** `GET /api/scores/statistics/:userId`

**Authentication:** Required (must be own user or admin)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalQuizzes": 45,
      "totalQuestions": 450,
      "correctAnswers": 380,
      "overallAccuracy": 84.4,
      "totalPoints": 1250,
      "averageScore": 82.5,
      "totalTimeSpent": 18000,
      "averageTimePerQuiz": 400
    },
    "byTopic": [
      {
        "topic": "algebra",
        "quizzes": 15,
        "accuracy": 88.0,
        "averageScore": 85.5,
        "masteryLevel": 0.88
      }
    ],
    "byDifficulty": [
      {
        "difficulty": "high_school",
        "quizzes": 25,
        "accuracy": 82.0,
        "averageScore": 80.0
      }
    ],
    "strongestTopic": "algebra",
    "weakestTopic": "calculus",
    "improvementRate": 5.2,
    "recentPerformance": [
      {
        "date": "2024-01-15",
        "averageScore": 85.0,
        "quizzes": 3
      }
    ]
  }
}
```

---

## Leaderboard Endpoints

### Get Global Leaderboard

Retrieve global leaderboard rankings.

**Endpoint:** `GET /api/leaderboard/global`

**Authentication:** Required

**Query Parameters:**
- `period` (string: daily|weekly|monthly|all-time, default: all-time)
- `limit` (integer, default: 100, max: 1000)
- `offset` (integer, default: 0)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "leaderboard": [
      {
        "rank": 1,
        "userId": 42,
        "username": "mathwiz",
        "displayName": "Math Wizard",
        "avatarUrl": "https://example.com/avatar.jpg",
        "score": 5000,
        "quizzesCompleted": 100,
        "accuracy": 92.5,
        "level": 15
      }
    ],
    "userRank": {
      "rank": 15,
      "score": 1250,
      "percentile": 85
    },
    "period": "all-time",
    "periodStart": "2024-01-01T00:00:00.000Z",
    "periodEnd": "2024-12-31T23:59:59.999Z",
    "total": 1000,
    "limit": 100,
    "offset": 0
  }
}
```

---

### Get Topic Leaderboard

Retrieve topic-specific leaderboard.

**Endpoint:** `GET /api/leaderboard/topic/:topic`

**Authentication:** Required

**Query Parameters:**
- `difficulty` (string, optional)
- `period` (string: daily|weekly|monthly|all-time, default: all-time)
- `limit` (integer, default: 100, max: 1000)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "topic": "algebra",
    "difficulty": "high_school",
    "leaderboard": [
      {
        "rank": 1,
        "username": "algebraking",
        "displayName": "Algebra King",
        "score": 2500,
        "quizzesCompleted": 50,
        "accuracy": 95.0
      }
    ],
    "userRank": {
      "rank": 8,
      "score": 850
    },
    "period": "all-time"
  }
}
```

---

## Progress Endpoints

### Get User Progress

Retrieve user's progress across all topics.

**Endpoint:** `GET /api/progress/:userId`

**Authentication:** Required (must be own user or admin)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "topics": [
      {
        "topic": "algebra",
        "displayName": "Algebra",
        "difficulties": [
          {
            "difficulty": "high_school",
            "questionsAttempted": 100,
            "questionsCorrect": 85,
            "accuracy": 85.0,
            "averageScore": 82.5,
            "totalTimeSpent": 4500,
            "masteryLevel": 0.85,
            "lastPracticed": "2024-01-15T11:00:00.000Z"
          }
        ],
        "overallMastery": 0.78
      }
    ],
    "overallProgress": {
      "totalTopics": 10,
      "topicsStarted": 8,
      "topicsMastered": 3,
      "averageMastery": 0.65
    }
  }
}
```

---

### Update Progress

Update user progress (called automatically after quiz completion).

**Endpoint:** `POST /api/progress/update`

**Authentication:** Required

**Request Body:**
```json
{
  "sessionId": "integer (required)"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "topic": "algebra",
    "difficulty": "high_school",
    "previousMastery": 0.80,
    "newMastery": 0.85,
    "improvement": 0.05
  }
}
```

---

## Achievement Endpoints

### Get All Achievements

Retrieve all available achievements.

**Endpoint:** `GET /api/achievements`

**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "First Steps",
      "description": "Complete your first quiz",
      "iconUrl": "/icons/first-steps.svg",
      "points": 10,
      "rarity": "common",
      "criteria": {
        "type": "quiz_count",
        "value": 1
      }
    }
  ]
}
```

---

### Get User Achievements

Retrieve achievements earned by user.

**Endpoint:** `GET /api/achievements/user/:userId`

**Authentication:** Required (must be own user or admin)

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "achievements": [
      {
        "id": 1,
        "name": "First Steps",
        "description": "Complete your first quiz",
        "iconUrl": "/icons/first-steps.svg",
        "points": 10,
        "rarity": "common",
        "earnedAt": "2024-01-10T15:30:00.000Z"
      }
    ],
    "totalAchievements": 25,
    "earnedAchievements": 8,
    "completionPercentage": 32.0,
    "totalBonusPoints": 150
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Input validation failed |
| `AUTH_REQUIRED` | Authentication required |
| `INVALID_CREDENTIALS` | Invalid username/password |
| `USER_EXISTS` | Username or email already exists |
| `NOT_FOUND` | Resource not found |
| `SESSION_EXPIRED` | Session has expired |
| `ALREADY_ANSWERED` | Question already answered |
| `QUIZ_COMPLETED` | Quiz already completed |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `SERVER_ERROR` | Internal server error |

---

## Webhooks (Future Feature)

Placeholder for future webhook implementation for real-time updates.

---

## Versioning

Current API Version: `v1`

All endpoints are prefixed with `/api` (implicit v1). Future versions will use `/api/v2`, etc.

---

## Testing

### Example Test Request (cURL)

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"Test123456"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"username":"testuser","password":"Test123456"}'

# Start Quiz (with session cookie)
curl -X POST http://localhost:3000/api/quiz/start \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"topic":"algebra","difficulty":"high_school","questionCount":10}'
```

### Example JavaScript Fetch

```javascript
// Start quiz
const response = await fetch('http://localhost:3000/api/quiz/start', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  credentials: 'include', // Include cookies
  body: JSON.stringify({
    topic: 'algebra',
    difficulty: 'high_school',
    questionCount: 10,
    isTimed: true,
    timeLimit: 600
  })
});

const data = await response.json();
console.log(data);
```

---

## Support

For API support or bug reports, please contact the development team or create an issue in the project repository.