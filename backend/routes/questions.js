const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');
const { isAuthenticated } = require('../middleware/auth');

/**
 * @route   GET /api/questions
 * @desc    Get all questions with filters
 * @access  Private
 */
router.get('/', isAuthenticated, questionController.getAllQuestions);

/**
 * @route   GET /api/questions/topics
 * @desc    Get list of topics
 * @access  Private
 */
router.get('/topics', isAuthenticated, questionController.getTopics);

/**
 * @route   GET /api/questions/random
 * @desc    Get random questions for quiz
 * @access  Private
 */
router.get('/random', isAuthenticated, questionController.getRandomQuestions);

/**
 * @route   GET /api/questions/:id/stats
 * @desc    Get question statistics
 * @access  Private
 */
router.get('/:id/stats', isAuthenticated, questionController.getQuestionStats);

/**
 * @route   GET /api/questions/:id
 * @desc    Get question by ID
 * @access  Private
 */
router.get('/:id', isAuthenticated, questionController.getQuestionById);

/**
 * @route   POST /api/questions
 * @desc    Create a new question
 * @access  Private (Admin only in production)
 */
router.post('/', isAuthenticated, questionController.createQuestion);

/**
 * @route   PUT /api/questions/:id
 * @desc    Update a question
 * @access  Private (Admin only in production)
 */
router.put('/:id', isAuthenticated, questionController.updateQuestion);

/**
 * @route   DELETE /api/questions/:id
 * @desc    Delete a question (soft delete)
 * @access  Private (Admin only in production)
 */
router.delete('/:id', isAuthenticated, questionController.deleteQuestion);

module.exports = router;

// Made with Bob
