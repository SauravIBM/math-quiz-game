const { query, queryOne, execute } = require('../config/database');
const { validateQuestion, isValidTopic, isValidDifficulty, isValidQuestionType } = require('../utils/validation');

/**
 * Get all questions with optional filters
 */
async function getAllQuestions(req, res) {
    try {
        const { topic, difficulty, type, page = 1, limit = 20 } = req.query;

        let sql = 'SELECT * FROM questions WHERE is_active = 1';
        const params = [];

        if (topic) {
            sql += ' AND topic = ?';
            params.push(topic);
        }

        if (difficulty) {
            sql += ' AND difficulty = ?';
            params.push(difficulty);
        }

        if (type) {
            sql += ' AND type = ?';
            params.push(type);
        }

        // Add pagination
        const offset = (page - 1) * limit;
        sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);

        const questions = await query(sql, params);

        // Get total count
        let countSql = 'SELECT COUNT(*) as total FROM questions WHERE is_active = 1';
        const countParams = [];

        if (topic) {
            countSql += ' AND topic = ?';
            countParams.push(topic);
        }

        if (difficulty) {
            countSql += ' AND difficulty = ?';
            countParams.push(difficulty);
        }

        if (type) {
            countSql += ' AND type = ?';
            countParams.push(type);
        }

        const { total } = queryOne(countSql, countParams);

        res.json({
            success: true,
            questions,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        console.error('Get questions error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get a single question by ID
 */
async function getQuestionById(req, res) {
    try {
        const { id } = req.params;

        const question = await queryOne(
            'SELECT * FROM questions WHERE id = ? AND is_active = 1',
            [id]
        );

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        // Parse JSON fields
        if (question.options) {
            question.options = JSON.parse(question.options);
        }
        if (question.hints) {
            question.hints = JSON.parse(question.hints);
        }
        if (question.tags) {
            question.tags = JSON.parse(question.tags);
        }

        res.json({
            success: true,
            question
        });

    } catch (error) {
        console.error('Get question error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Create a new question
 */
async function createQuestion(req, res) {
    try {
        const questionData = req.body;

        // Validate input
        const validation = validateQuestion(questionData);
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        // Prepare data
        const {
            topic,
            subtopic,
            difficulty,
            type,
            question_text,
            question_latex,
            options,
            correct_answer,
            explanation,
            explanation_latex,
            points = 10,
            time_limit = 60,
            hints,
            tags
        } = questionData;

        // Convert arrays to JSON strings
        const optionsJson = options ? JSON.stringify(options) : null;
        const hintsJson = hints ? JSON.stringify(hints) : null;
        const tagsJson = tags ? JSON.stringify(tags) : null;

        const result = await await execute(
            `INSERT INTO questions (
                topic, subtopic, difficulty, type, question_text, question_latex,
                options, correct_answer, explanation, explanation_latex,
                points, time_limit, hints, tags, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
            [
                topic, subtopic, difficulty, type, question_text, question_latex,
                optionsJson, correct_answer, explanation, explanation_latex,
                points, time_limit, hintsJson, tagsJson
            ]
        );

        res.status(201).json({
            success: true,
            message: 'Question created successfully',
            question: {
                id: result.lastInsertRowid,
                ...questionData
            }
        });

    } catch (error) {
        console.error('Create question error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Update a question
 */
async function updateQuestion(req, res) {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Check if question exists
        const existing = await queryOne('SELECT id FROM questions WHERE id = ?', [id]);
        if (!existing) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        const fields = [];
        const params = [];

        // Build dynamic update query
        const allowedFields = [
            'topic', 'subtopic', 'difficulty', 'type', 'question_text',
            'question_latex', 'correct_answer', 'explanation', 'explanation_latex',
            'points', 'time_limit', 'is_active'
        ];

        allowedFields.forEach(field => {
            if (updates[field] !== undefined) {
                fields.push(`${field} = ?`);
                params.push(updates[field]);
            }
        });

        // Handle JSON fields
        if (updates.options) {
            fields.push('options = ?');
            params.push(JSON.stringify(updates.options));
        }

        if (updates.hints) {
            fields.push('hints = ?');
            params.push(JSON.stringify(updates.hints));
        }

        if (updates.tags) {
            fields.push('tags = ?');
            params.push(JSON.stringify(updates.tags));
        }

        if (fields.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No fields to update'
            });
        }

        fields.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);

        await execute(
            `UPDATE questions SET ${fields.join(', ')} WHERE id = ?`,
            params
        );

        res.json({
            success: true,
            message: 'Question updated successfully'
        });

    } catch (error) {
        console.error('Update question error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Delete a question (soft delete)
 */
async function deleteQuestion(req, res) {
    try {
        const { id } = req.params;

        const result = await await execute(
            'UPDATE questions SET is_active = 0 WHERE id = ?',
            [id]
        );

        if (result.changes === 0) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        res.json({
            success: true,
            message: 'Question deleted successfully'
        });

    } catch (error) {
        console.error('Delete question error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get random questions for quiz generation
 */
async function getRandomQuestions(req, res) {
    try {
        const { topic, difficulty, count = 10 } = req.query;

        if (!topic || !isValidTopic(topic)) {
            return res.status(400).json({
                success: false,
                message: 'Valid topic is required'
            });
        }

        if (!difficulty || !isValidDifficulty(difficulty)) {
            return res.status(400).json({
                success: false,
                message: 'Valid difficulty is required'
            });
        }

        const questions = await query(
            `SELECT * FROM questions 
             WHERE topic = ? AND difficulty = ? AND is_active = 1
             ORDER BY RANDOM()
             LIMIT ?`,
            [topic, difficulty, parseInt(count)]
        );

        // Parse JSON fields
        questions.forEach(q => {
            if (q.options) q.options = JSON.parse(q.options);
            if (q.hints) q.hints = JSON.parse(q.hints);
            if (q.tags) q.tags = JSON.parse(q.tags);
        });

        res.json({
            success: true,
            questions
        });

    } catch (error) {
        console.error('Get random questions error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get question statistics
 */
async function getQuestionStats(req, res) {
    try {
        const { id } = req.params;

        const question = await queryOne(
            `SELECT id, question_text, topic, difficulty, 
                    times_attempted, times_correct,
                    ROUND(times_correct * 100.0 / NULLIF(times_attempted, 0), 2) as success_rate
             FROM questions WHERE id = ?`,
            [id]
        );

        if (!question) {
            return res.status(404).json({
                success: false,
                message: 'Question not found'
            });
        }

        res.json({
            success: true,
            stats: question
        });

    } catch (error) {
        console.error('Get question stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Get topics list
 */
async function getTopics(req, res) {
    try {
        const topicsData = await query(
            `SELECT topic, COUNT(*) as question_count
             FROM questions
             WHERE is_active = 1
             GROUP BY topic
             ORDER BY topic`
        );

        // Extract just the topic names for the frontend
        const topics = topicsData.map(t => t.topic);

        res.json({
            success: true,
            topics
        });

    } catch (error) {
        console.error('Get topics error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

module.exports = {
    getAllQuestions,
    getQuestionById,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    getRandomQuestions,
    getQuestionStats,
    getTopics
};

// Made with Bob
