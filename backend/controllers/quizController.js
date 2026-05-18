const { query, queryOne, execute, transaction } = require('../config/database');
const { validateQuizCreation, validateQuizAnswer } = require('../utils/validation');

/**
 * Create a new quiz session
 */
async function createQuiz(req, res) {
    try {
        const userId = req.session.userId;
        const quizData = req.body;

        // Validate input
        const validation = validateQuizCreation(quizData);
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        const { topic, difficulty, quiz_type, total_questions, is_timed = false, time_limit } = quizData;

        // Get random questions
        const questions = await query(
            `SELECT id FROM questions 
             WHERE topic = ? AND difficulty = ? AND is_active = 1
             ORDER BY RANDOM()
             LIMIT ?`,
            [topic, difficulty, total_questions]
        );

        if (questions.length < total_questions) {
            return res.status(400).json({
                success: false,
                message: `Not enough questions available. Found ${questions.length}, requested ${total_questions}`
            });
        }

        // Create quiz session
        const result = await await execute(
            `INSERT INTO quiz_sessions (
                user_id, quiz_type, topic, difficulty, total_questions,
                is_timed, time_limit, started_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
            [userId, quiz_type, topic, difficulty, total_questions, is_timed ? 1 : 0, time_limit || null]
        );

        const sessionId = result.lastInsertRowid;

        res.status(201).json({
            success: true,
            message: 'Quiz created successfully',
            session: {
                id: sessionId,
                quiz_type,
                topic,
                difficulty,
                total_questions,
                is_timed,
                time_limit,
                questions: questions.map(q => q.id)
            }
        });

    } catch (error) {
        console.error('Create quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get quiz session details
 */
async function getQuizSession(req, res) {
    try {
        const { sessionId } = req.params;
        const userId = req.session.userId;

        const session = await queryOne(
            `SELECT * FROM quiz_sessions 
             WHERE id = ? AND user_id = ?`,
            [sessionId, userId]
        );

        if (!session) {
            return res.status(404).json({
                success: false,
                message: 'Quiz session not found'
            });
        }

        // Get questions for this session
        const answers = await query(
            `SELECT question_id, user_answer, is_correct, points_earned, time_taken
             FROM quiz_answers
             WHERE session_id = ?
             ORDER BY answered_at`,
            [sessionId]
        );

        res.json({
            success: true,
            session: {
                ...session,
                answers
            }
        });

    } catch (error) {
        console.error('Get quiz session error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get next question in quiz
 */
async function getNextQuestion(req, res) {
    try {
        const { sessionId } = req.params;
        const userId = req.session.userId;

        // Verify session belongs to user
        const session = await queryOne(
            'SELECT * FROM quiz_sessions WHERE id = ? AND user_id = ?',
            [sessionId, userId]
        );

        if (!session) {
            return res.status(404).json({
                success: false,
                message: 'Quiz session not found'
            });
        }

        if (session.is_completed) {
            return res.status(400).json({
                success: false,
                message: 'Quiz already completed'
            });
        }

        // Get answered question IDs
        const answeredQuestions = await query(
            'SELECT question_id FROM quiz_answers WHERE session_id = ?',
            [sessionId]
        ).map(a => a.question_id);

        // Get next unanswered question
        let sql = `SELECT * FROM questions 
                   WHERE topic = ? AND difficulty = ? AND is_active = 1`;
        const params = [session.topic, session.difficulty];

        if (answeredQuestions.length > 0) {
            sql += ` AND id NOT IN (${answeredQuestions.join(',')})`;
        }

        sql += ' ORDER BY RANDOM() LIMIT 1';

        const question = await queryOne(sql, params);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'No more questions available'
            });
        }

        // Parse JSON fields
        if (question.options) question.options = JSON.parse(question.options);
        if (question.hints) question.hints = JSON.parse(question.hints);

        // Don't send correct answer to client
        const { correct_answer, explanation, explanation_latex, ...questionData } = question;

        res.json({
            success: true,
            question: questionData,
            progress: {
                answered: answeredQuestions.length,
                total: session.total_questions
            }
        });

    } catch (error) {
        console.error('Get next question error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Submit answer to a question
 */
async function submitAnswer(req, res) {
    try {
        const { sessionId } = req.params;
        const userId = req.session.userId;
        const { question_id, user_answer, time_taken = 0, hints_used = 0 } = req.body;

        // Validate input
        const validation = validateQuizAnswer({ session_id: sessionId, question_id, user_answer });
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        // Verify session
        const session = await queryOne(
            'SELECT * FROM quiz_sessions WHERE id = ? AND user_id = ?',
            [sessionId, userId]
        );

        if (!session) {
            return res.status(404).json({
                success: false,
                message: 'Quiz session not found'
            });
        }

        if (session.is_completed) {
            return res.status(400).json({
                success: false,
                message: 'Quiz already completed'
            });
        }

        // Check if already answered
        const existingAnswer = await queryOne(
            'SELECT id FROM quiz_answers WHERE session_id = ? AND question_id = ?',
            [sessionId, question_id]
        );

        if (existingAnswer) {
            return res.status(400).json({
                success: false,
                message: 'Question already answered'
            });
        }

        // Get question details
        const question = await queryOne(
            'SELECT correct_answer, points, explanation, explanation_latex FROM questions WHERE id = ?',
            [question_id]
        );

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        // Check if answer is correct
        const isCorrect = String(user_answer).trim().toLowerCase() === 
                         String(question.correct_answer).trim().toLowerCase();
        
        const pointsEarned = isCorrect ? question.points : 0;

        // Use transaction to update multiple tables
        await transaction(async () => {
            // Insert answer
            await execute(
                `INSERT INTO quiz_answers (
                    session_id, question_id, user_answer, is_correct,
                    points_earned, time_taken, hints_used, answered_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
                [sessionId, question_id, user_answer, isCorrect ? 1 : 0, pointsEarned, time_taken, hints_used]
            );

            // Update session stats
            await execute(
                `UPDATE quiz_sessions SET
                    questions_answered = questions_answered + 1,
                    correct_answers = correct_answers + ?,
                    total_score = total_score + ?,
                    total_time_taken = total_time_taken + ?
                 WHERE id = ?`,
                [isCorrect ? 1 : 0, pointsEarned, time_taken, sessionId]
            );

            // Update question statistics
            await execute(
                `UPDATE questions SET
                    times_attempted = times_attempted + 1,
                    times_correct = times_correct + ?
                 WHERE id = ?`,
                [isCorrect ? 1 : 0, question_id]
            );
        });

        res.json({
            success: true,
            result: {
                is_correct: isCorrect,
                points_earned: pointsEarned,
                correct_answer: question.correct_answer,
                explanation: question.explanation,
                explanation_latex: question.explanation_latex
            }
        });

    } catch (error) {
        console.error('Submit answer error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Complete quiz session
 */
async function completeQuiz(req, res) {
    try {
        const { sessionId } = req.params;
        const userId = req.session.userId;

        // Verify session
        const session = await queryOne(
            'SELECT * FROM quiz_sessions WHERE id = ? AND user_id = ?',
            [sessionId, userId]
        );

        if (!session) {
            return res.status(404).json({
                success: false,
                message: 'Quiz session not found'
            });
        }

        if (session.is_completed) {
            return res.status(400).json({
                success: false,
                message: 'Quiz already completed'
            });
        }

        // Use transaction to update multiple tables
        await transaction(async () => {
            // Mark session as completed
            await execute(
                `UPDATE quiz_sessions SET
                    is_completed = 1,
                    completed_at = CURRENT_TIMESTAMP
                 WHERE id = ?`,
                [sessionId]
            );

            // Update user total points
            await execute(
                `UPDATE users SET
                    total_points = total_points + ?
                 WHERE id = ?`,
                [session.total_score, userId]
            );

            // Update or create user progress
            const progress = await queryOne(
                'SELECT id FROM user_progress WHERE user_id = ? AND topic = ? AND difficulty = ?',
                [userId, session.topic, session.difficulty]
            );

            if (progress) {
                await execute(
                    `UPDATE user_progress SET
                        questions_attempted = questions_attempted + ?,
                        questions_correct = questions_correct + ?,
                        total_time_spent = total_time_spent + ?,
                        last_practiced = CURRENT_TIMESTAMP
                     WHERE id = ?`,
                    [session.questions_answered, session.correct_answers, session.total_time_taken, progress.id]
                );
            } else {
                await execute(
                    `INSERT INTO user_progress (
                        user_id, topic, difficulty, questions_attempted,
                        questions_correct, total_time_spent, last_practiced
                    ) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
                    [userId, session.topic, session.difficulty, session.questions_answered, 
                     session.correct_answers, session.total_time_taken]
                );
            }

            // Recalculate mastery level
            const accuracy = session.correct_answers / session.questions_answered;
            const masteryLevel = Math.min(accuracy * 1.2, 1.0); // Cap at 1.0

            await execute(
                `UPDATE user_progress SET
                    average_score = ?,
                    mastery_level = ?
                 WHERE user_id = ? AND topic = ? AND difficulty = ?`,
                [accuracy * 100, masteryLevel, userId, session.topic, session.difficulty]
            );
        });

        // Get updated session
        const updatedSession = await queryOne(
            'SELECT * FROM quiz_sessions WHERE id = ?',
            [sessionId]
        );

        res.json({
            success: true,
            message: 'Quiz completed successfully',
            session: updatedSession
        });

    } catch (error) {
        console.error('Complete quiz error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get user's quiz history
 */
async function getQuizHistory(req, res) {
    try {
        const userId = req.session.userId;
        const { page = 1, limit = 10 } = req.query;

        const offset = (page - 1) * limit;

        const sessions = await query(
            `SELECT * FROM quiz_sessions
             WHERE user_id = ? AND is_completed = 1
             ORDER BY completed_at DESC
             LIMIT ? OFFSET ?`,
            [userId, parseInt(limit), offset]
        );

        const { total } = queryOne(
            'SELECT COUNT(*) as total FROM quiz_sessions WHERE user_id = ? AND is_completed = 1',
            [userId]
        );

        res.json({
            success: true,
            sessions,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        console.error('Get quiz history error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get user progress
 */
async function getUserProgress(req, res) {
    try {
        const userId = req.session.userId;

        const progress = await query(
            `SELECT 
                topic, difficulty, questions_attempted, questions_correct,
                ROUND(questions_correct * 100.0 / NULLIF(questions_attempted, 0), 2) as accuracy,
                mastery_level, last_practiced
             FROM user_progress
             WHERE user_id = ?
             ORDER BY topic, difficulty`,
            [userId]
        );

        res.json({
            success: true,
            progress
        });

    } catch (error) {
        console.error('Get user progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

module.exports = {
    createQuiz,
    getQuizSession,
    getNextQuestion,
    submitAnswer,
    completeQuiz,
    getQuizHistory,
    getUserProgress
};

// Made with Bob
