-- Mathematics Quiz Game Database Schema
-- SQLite Database
-- Created: 2024-01-01

-- Enable foreign key constraints
PRAGMA foreign_keys = ON;

-- ============================================================================
-- USERS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS users (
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

CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ============================================================================
-- QUESTIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS questions (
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

CREATE INDEX IF NOT EXISTS idx_questions_topic_difficulty ON questions(topic, difficulty);
CREATE INDEX IF NOT EXISTS idx_questions_type ON questions(type);
CREATE INDEX IF NOT EXISTS idx_questions_active ON questions(is_active);

-- ============================================================================
-- QUIZ_SESSIONS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS quiz_sessions (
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

CREATE INDEX IF NOT EXISTS idx_quiz_sessions_user ON quiz_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_completed ON quiz_sessions(is_completed);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_topic ON quiz_sessions(topic, difficulty);

-- ============================================================================
-- QUIZ_ANSWERS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS quiz_answers (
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

CREATE INDEX IF NOT EXISTS idx_quiz_answers_session ON quiz_answers(session_id);
CREATE INDEX IF NOT EXISTS idx_quiz_answers_question ON quiz_answers(question_id);

-- ============================================================================
-- USER_PROGRESS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_progress (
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

CREATE INDEX IF NOT EXISTS idx_user_progress_user_topic ON user_progress(user_id, topic);

-- ============================================================================
-- LEADERBOARDS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS leaderboards (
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

CREATE INDEX IF NOT EXISTS idx_leaderboards_type_period ON leaderboards(leaderboard_type, period);
CREATE INDEX IF NOT EXISTS idx_leaderboards_user ON leaderboards(user_id);
CREATE INDEX IF NOT EXISTS idx_leaderboards_rank ON leaderboards(rank);

-- ============================================================================
-- ACHIEVEMENTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon_url VARCHAR(255),
    criteria JSON NOT NULL,
    points INTEGER DEFAULT 0,
    rarity VARCHAR(20) DEFAULT 'common'
);

-- ============================================================================
-- USER_ACHIEVEMENTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS user_achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    achievement_id INTEGER NOT NULL,
    earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (achievement_id) REFERENCES achievements(id),
    UNIQUE(user_id, achievement_id)
);

CREATE INDEX IF NOT EXISTS idx_user_achievements_user ON user_achievements(user_id);

-- ============================================================================
-- SEED DATA - Sample Questions
-- ============================================================================

-- Elementary Arithmetic Questions
INSERT INTO questions (topic, subtopic, difficulty, type, question_text, options, correct_answer, explanation, points, time_limit) VALUES
('arithmetic', 'addition', 'elementary', 'mcq', 'What is 15 + 27?', '["38", "42", "45", "52"]', '42', 'Add the ones place: 5 + 7 = 12 (write 2, carry 1). Add the tens place: 1 + 2 + 1 = 4. Answer: 42', 10, 30),
('arithmetic', 'subtraction', 'elementary', 'mcq', 'What is 50 - 23?', '["27", "33", "37", "73"]', '27', 'Subtract ones: 0 - 3 requires borrowing. Borrow from tens: 10 - 3 = 7. Subtract tens: 4 - 2 = 2. Answer: 27', 10, 30),
('arithmetic', 'multiplication', 'elementary', 'mcq', 'What is 8 × 7?', '["54", "56", "63", "64"]', '56', '8 × 7 = 56. This is a basic multiplication fact.', 10, 30),
('arithmetic', 'division', 'elementary', 'mcq', 'What is 36 ÷ 6?', '["4", "5", "6", "7"]', '6', '36 ÷ 6 = 6. Think: 6 × 6 = 36', 10, 30);

-- Middle School Questions
INSERT INTO questions (topic, subtopic, difficulty, type, question_text, options, correct_answer, explanation, points, time_limit) VALUES
('algebra', 'linear_equations', 'middle_school', 'mcq', 'Solve for x: 2x + 5 = 13', '["2", "4", "6", "8"]', '4', 'Subtract 5 from both sides: 2x = 8. Divide by 2: x = 4', 15, 60),
('geometry', 'area', 'middle_school', 'mcq', 'What is the area of a rectangle with length 8 cm and width 5 cm?', '["13 cm²", "26 cm²", "40 cm²", "80 cm²"]', '40 cm²', 'Area of rectangle = length × width = 8 × 5 = 40 cm²', 15, 60),
('fractions', 'operations', 'middle_school', 'mcq', 'What is 1/2 + 1/4?', '["1/6", "2/6", "3/4", "1/8"]', '3/4', 'Find common denominator: 2/4 + 1/4 = 3/4', 15, 60);

-- High School Questions
INSERT INTO questions (topic, subtopic, difficulty, type, question_text, options, correct_answer, explanation, points, time_limit) VALUES
('algebra', 'quadratic', 'high_school', 'mcq', 'Solve: x² - 5x + 6 = 0', '["x = 1, 6", "x = 2, 3", "x = -2, -3", "x = 1, -6"]', 'x = 2, 3', 'Factor: (x - 2)(x - 3) = 0. Solutions: x = 2 or x = 3', 20, 90),
('trigonometry', 'basic', 'high_school', 'mcq', 'What is sin(30°)?', '["0.5", "0.707", "0.866", "1"]', '0.5', 'sin(30°) = 1/2 = 0.5. This is a standard angle value.', 20, 90),
('calculus', 'derivatives', 'high_school', 'mcq', 'What is the derivative of x²?', '["x", "2x", "x²", "2"]', '2x', 'Using power rule: d/dx(x²) = 2x^(2-1) = 2x', 20, 90);

-- Sample Achievements
INSERT INTO achievements (name, description, criteria, points, rarity) VALUES
('First Steps', 'Complete your first quiz', '{"type": "quiz_completed", "count": 1}', 10, 'common'),
('Quick Learner', 'Answer 10 questions correctly in a row', '{"type": "streak", "count": 10}', 50, 'rare'),
('Math Master', 'Achieve 90% accuracy across 100 questions', '{"type": "accuracy", "threshold": 0.9, "count": 100}', 100, 'epic'),
('Speed Demon', 'Complete a quiz in under 2 minutes', '{"type": "time", "threshold": 120}', 75, 'rare'),
('Perfectionist', 'Get 100% on any quiz', '{"type": "perfect_score"}', 25, 'common');

-- Made with Bob
