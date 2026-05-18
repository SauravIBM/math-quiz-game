# Database Schema Documentation

## Overview

This document provides detailed information about the database schema for the Interactive Mathematics Quiz Game. The database uses SQLite for lightweight, serverless operation.

## Entity Relationship Diagram

```
┌──────────────────┐
│      Users       │
│──────────────────│
│ id (PK)          │
│ username         │
│ email            │
│ password_hash    │
│ display_name     │
│ total_points     │
│ level            │
│ created_at       │
└────────┬─────────┘
         │
         │ 1:N
         │
┌────────▼─────────┐         ┌──────────────────┐
│  Quiz_Sessions   │         │    Questions     │
│──────────────────│         │──────────────────│
│ id (PK)          │         │ id (PK)          │
│ user_id (FK)     │         │ topic            │
│ quiz_type        │         │ difficulty       │
│ topic            │         │ type             │
│ difficulty       │         │ question_text    │
│ total_questions  │         │ options          │
│ correct_answers  │         │ correct_answer   │
│ total_score      │         │ explanation      │
│ started_at       │         │ points           │
│ completed_at     │         │ time_limit       │
└────────┬─────────┘         └────────┬─────────┘
         │                            │
         │ 1:N                        │
         │                            │
         │    ┌───────────────────────┘
         │    │
┌────────▼────▼────┐
│  Quiz_Answers    │
│──────────────────│
│ id (PK)          │
│ session_id (FK)  │
│ question_id (FK) │
│ user_answer      │
│ is_correct       │
│ points_earned    │
│ time_taken       │
└──────────────────┘

┌──────────────────┐         ┌──────────────────┐
│  User_Progress   │         │   Leaderboards   │
│──────────────────│         │──────────────────│
│ id (PK)          │         │ id (PK)          │
│ user_id (FK)     │         │ user_id (FK)     │
│ topic            │         │ leaderboard_type │
│ difficulty       │         │ topic            │
│ questions_...    │         │ score            │
│ mastery_level    │         │ rank             │
└──────────────────┘         │ period           │
                             └──────────────────┘

┌──────────────────┐         ┌──────────────────┐
│   Achievements   │         │ User_Achievements│
│──────────────────│         │──────────────────│
│ id (PK)          │         │ id (PK)          │
│ name             │◄────────│ user_id (FK)     │
│ description      │   N:M   │ achievement_id   │
│ criteria         │         │ earned_at        │
│ points           │         └──────────────────┘
└──────────────────┘
```

## Table Definitions

### 1. Users Table

Stores user account information and overall statistics.

```sql
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(100),
    avatar_url VARCHAR(255),
    total_points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME,
    is_active BOOLEAN DEFAULT 1
);
```

**Columns:**
- `id`: Unique identifier for each user
- `username`: Unique username for login (3-50 characters)
- `email`: Unique email address
- `password_hash`: Bcrypt hashed password
- `display_name`: Name shown to other users
- `avatar_url`: URL to user's avatar image
- `total_points`: Cumulative points earned
- `level`: User's current level (calculated from points)
- `created_at`: Account creation timestamp
- `last_login`: Last login timestamp
- `is_active`: Account status flag

**Indexes:**
```sql
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_email ON users(email);
```

### 2. Questions Table

Stores all quiz questions with metadata.

```sql
CREATE TABLE questions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic VARCHAR(50) NOT NULL,
    subtopic VARCHAR(100),
    difficulty VARCHAR(20) NOT NULL,
    type VARCHAR(20) NOT NULL,
    question_text TEXT NOT NULL,
    question_latex TEXT,
    options JSON,
    correct_answer TEXT NOT NULL,
    explanation TEXT,
    explanation_latex TEXT,
    points INTEGER DEFAULT 10,
    time_limit INTEGER DEFAULT 60,
    hints JSON,
    tags JSON,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT 1,
    difficulty_rating REAL DEFAULT 0.5,
    times_attempted INTEGER DEFAULT 0,
    times_correct INTEGER DEFAULT 0
);
```

**Columns:**
- `id`: Unique question identifier
- `topic`: Main topic (arithmetic, algebra, etc.)
- `subtopic`: Specific subtopic
- `difficulty`: Difficulty level (elementary, middle_school, etc.)
- `type`: Question type (mcq, single_choice, true_false, etc.)
- `question_text`: Plain text question
- `question_latex`: LaTeX formatted question
- `options`: JSON array of answer options
- `correct_answer`: Correct answer value
- `explanation`: Plain text explanation
- `explanation_latex`: LaTeX formatted explanation
- `points`: Points awarded for correct answer
- `time_limit`: Time limit in seconds
- `hints`: JSON array of hints
- `tags`: JSON array of tags
- `difficulty_rating`: Calculated difficulty (0-1)
- `times_attempted`: Total attempts across all users
- `times_correct`: Total correct answers

**Indexes:**
```sql
CREATE INDEX idx_questions_topic_difficulty ON questions(topic, difficulty);
CREATE INDEX idx_questions_type ON questions(type);
CREATE INDEX idx_questions_active ON questions(is_active);
```

### 3. Quiz_Sessions Table

Tracks individual quiz sessions.

```sql
CREATE TABLE quiz_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    quiz_type VARCHAR(50) NOT NULL,
    topic VARCHAR(50) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    total_questions INTEGER NOT NULL,
    questions_answered INTEGER DEFAULT 0,
    correct_answers INTEGER DEFAULT 0,
    total_score INTEGER DEFAULT 0,
    total_time_taken INTEGER DEFAULT 0,
    started_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    is_completed BOOLEAN DEFAULT 0,
    is_timed BOOLEAN DEFAULT 0,
    time_limit INTEGER,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Columns:**
- `id`: Unique session identifier
- `user_id`: Reference to user
- `quiz_type`: Type of quiz (practice, challenge, etc.)
- `topic`: Quiz topic
- `difficulty`: Quiz difficulty level
- `total_questions`: Number of questions in quiz
- `questions_answered`: Questions answered so far
- `correct_answers`: Number of correct answers
- `total_score`: Total points earned
- `total_time_taken`: Total time in seconds
- `started_at`: Session start time
- `completed_at`: Session completion time
- `is_completed`: Completion status
- `is_timed`: Whether quiz is timed
- `time_limit`: Overall time limit if timed

**Indexes:**
```sql
CREATE INDEX idx_quiz_sessions_user ON quiz_sessions(user_id);
CREATE INDEX idx_quiz_sessions_completed ON quiz_sessions(is_completed);
CREATE INDEX idx_quiz_sessions_topic ON quiz_sessions(topic, difficulty);
```

### 4. Quiz_Answers Table

Records individual answers within quiz sessions.

```sql
CREATE TABLE quiz_answers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id INTEGER NOT NULL,
    question_id INTEGER NOT NULL,
    user_answer TEXT,
    is_correct BOOLEAN NOT NULL,
    points_earned INTEGER DEFAULT 0,
    time_taken INTEGER,
    hints_used INTEGER DEFAULT 0,
    answered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES quiz_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (question_id) REFERENCES questions(id)
);
```

**Columns:**
- `id`: Unique answer identifier
- `session_id`: Reference to quiz session
- `question_id`: Reference to question
- `user_answer`: User's submitted answer
- `is_correct`: Whether answer was correct
- `points_earned`: Points earned for this answer
- `time_taken`: Time taken in seconds
- `hints_used`: Number of hints used
- `answered_at`: Answer submission time

**Indexes:**
```sql
CREATE INDEX idx_quiz_answers_session ON quiz_answers(session_id);
CREATE INDEX idx_quiz_answers_question ON quiz_answers(question_id);
```

### 5. User_Progress Table

Tracks user progress by topic and difficulty.

```sql
CREATE TABLE user_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    topic VARCHAR(50) NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    questions_attempted INTEGER DEFAULT 0,
    questions_correct INTEGER DEFAULT 0,
    total_time_spent INTEGER DEFAULT 0,
    average_score REAL DEFAULT 0,
    last_practiced DATETIME,
    mastery_level REAL DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE(user_id, topic, difficulty)
);
```

**Columns:**
- `id`: Unique progress record identifier
- `user_id`: Reference to user
- `topic`: Topic being tracked
- `difficulty`: Difficulty level
- `questions_attempted`: Total questions attempted
- `questions_correct`: Total correct answers
- `total_time_spent`: Total time in seconds
- `average_score`: Average score percentage
- `last_practiced`: Last practice timestamp
- `mastery_level`: Calculated mastery (0-1)

**Indexes:**
```sql
CREATE INDEX idx_user_progress_user_topic ON user_progress(user_id, topic);
```

### 6. Leaderboards Table

Stores leaderboard rankings.

```sql
CREATE TABLE leaderboards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    leaderboard_type VARCHAR(50) NOT NULL,
    topic VARCHAR(50),
    difficulty VARCHAR(20),
    score INTEGER NOT NULL,
    rank INTEGER,
    period VARCHAR(20) NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Columns:**
- `id`: Unique leaderboard entry identifier
- `user_id`: Reference to user
- `leaderboard_type`: Type (global, topic, difficulty)
- `topic`: Topic if topic-specific
- `difficulty`: Difficulty if specific
- `score`: User's score for this leaderboard
- `rank`: User's rank position
- `period`: Time period (daily, weekly, monthly, all-time)
- `period_start`: Period start date
- `period_end`: Period end date
- `updated_at`: Last update timestamp

**Indexes:**
```sql
CREATE INDEX idx_leaderboards_type_period ON leaderboards(leaderboard_type, period);
CREATE INDEX idx_leaderboards_user ON leaderboards(user_id);
CREATE INDEX idx_leaderboards_rank ON leaderboards(rank);
```

### 7. Achievements Table

Defines available achievements.

```sql
CREATE TABLE achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon_url VARCHAR(255),
    criteria JSON NOT NULL,
    points INTEGER DEFAULT 0,
    rarity VARCHAR(20) DEFAULT 'common'
);
```

**Columns:**
- `id`: Unique achievement identifier
- `name`: Achievement name
- `description`: Achievement description
- `icon_url`: URL to achievement icon
- `criteria`: JSON criteria for earning
- `points`: Bonus points awarded
- `rarity`: Rarity level (common, rare, epic, legendary)

### 8. User_Achievements Table

Tracks achievements earned by users.

```sql
CREATE TABLE user_achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    achievement_id INTEGER NOT NULL,
    earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (achievement_id) REFERENCES achievements(id),
    UNIQUE(user_id, achievement_id)
);
```

**Columns:**
- `id`: Unique record identifier
- `user_id`: Reference to user
- `achievement_id`: Reference to achievement
- `earned_at`: Timestamp when earned

**Indexes:**
```sql
CREATE INDEX idx_user_achievements_user ON user_achievements(user_id);
```

## Data Integrity Rules

### Foreign Key Constraints
- All foreign keys use `ON DELETE CASCADE` to maintain referential integrity
- Orphaned records are automatically cleaned up

### Unique Constraints
- `users.username` - Prevents duplicate usernames
- `users.email` - Prevents duplicate emails
- `user_progress(user_id, topic, difficulty)` - One progress record per combination
- `user_achievements(user_id, achievement_id)` - Prevents duplicate achievements

### Check Constraints (Application Level)
- `difficulty` must be in: elementary, middle_school, high_school, undergraduate, advanced
- `topic` must be valid topic name
- `type` must be valid question type
- `mastery_level` must be between 0 and 1
- `difficulty_rating` must be between 0 and 1

## Sample Data Queries

### Get User Statistics
```sql
SELECT 
    u.username,
    u.total_points,
    u.level,
    COUNT(DISTINCT qs.id) as total_quizzes,
    AVG(qs.total_score) as avg_score,
    SUM(qs.correct_answers) as total_correct
FROM users u
LEFT JOIN quiz_sessions qs ON u.id = qs.user_id
WHERE u.id = ?
GROUP BY u.id;
```

### Get Topic Leaderboard
```sql
SELECT 
    u.username,
    u.display_name,
    SUM(qs.total_score) as total_score,
    COUNT(qs.id) as quizzes_completed,
    RANK() OVER (ORDER BY SUM(qs.total_score) DESC) as rank
FROM users u
JOIN quiz_sessions qs ON u.id = qs.user_id
WHERE qs.topic = ? 
  AND qs.is_completed = 1
  AND qs.started_at >= ?
GROUP BY u.id
ORDER BY total_score DESC
LIMIT 100;
```

### Get User Progress by Topic
```sql
SELECT 
    topic,
    difficulty,
    questions_attempted,
    questions_correct,
    ROUND(questions_correct * 100.0 / questions_attempted, 2) as accuracy,
    mastery_level,
    last_practiced
FROM user_progress
WHERE user_id = ?
ORDER BY topic, difficulty;
```

### Get Question Statistics
```sql
SELECT 
    q.id,
    q.question_text,
    q.topic,
    q.difficulty,
    q.times_attempted,
    q.times_correct,
    ROUND(q.times_correct * 100.0 / NULLIF(q.times_attempted, 0), 2) as success_rate
FROM questions q
WHERE q.topic = ?
ORDER BY success_rate ASC
LIMIT 10;
```

## Database Maintenance

### Regular Tasks
1. **Update Question Statistics**: After each quiz completion
2. **Recalculate Leaderboards**: Daily for daily boards, weekly for weekly, etc.
3. **Update Mastery Levels**: After each quiz in a topic
4. **Clean Old Sessions**: Archive completed sessions older than 1 year
5. **Backup Database**: Daily automated backups

### Optimization
- Regularly run `VACUUM` to reclaim space
- Update statistics with `ANALYZE`
- Monitor index usage
- Archive old data periodically

## Migration Strategy

### Version Control
- Each schema change gets a migration file
- Migrations are numbered sequentially
- Include both UP and DOWN migrations
- Test migrations on copy of production data

### Example Migration
```sql
-- Migration: 001_initial_schema.sql
-- Description: Create initial database schema
-- Date: 2024-01-01

BEGIN TRANSACTION;

-- Create tables
CREATE TABLE users (...);
CREATE TABLE questions (...);
-- ... etc

-- Create indexes
CREATE INDEX idx_users_username ON users(username);
-- ... etc

COMMIT;
```

## Backup and Recovery

### Backup Strategy
- **Frequency**: Daily automated backups
- **Retention**: Keep last 30 days
- **Location**: Local backup directory
- **Format**: SQLite database file + SQL dump

### Recovery Procedure
1. Stop application
2. Restore database file from backup
3. Verify data integrity
4. Restart application
5. Test functionality

## Performance Considerations

### Query Optimization
- Use prepared statements
- Leverage indexes effectively
- Avoid N+1 queries
- Use transactions for bulk operations
- Implement pagination for large result sets

### Monitoring
- Track slow queries (>100ms)
- Monitor database size growth
- Check index usage statistics
- Monitor connection pool usage

## Security

### Data Protection
- Passwords stored as bcrypt hashes
- Sensitive data encrypted at rest
- SQL injection prevention via parameterized queries
- Input validation before database operations
- Regular security audits

### Access Control
- Application-level access control
- No direct database access from frontend
- API authentication required
- Rate limiting on API endpoints