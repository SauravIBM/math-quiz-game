const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const { isAuthenticated } = require('../middleware/auth');

/**
 * @route   POST /api/quiz
 * @desc    Create a new quiz session
 * @access  Private
 */
router.post('/', isAuthenticated, quizController.createQuiz);

/**
 * @route   GET /api/quiz/history
 * @desc    Get user's quiz history
 * @access  Private
 */
router.get('/history', isAuthenticated, quizController.getQuizHistory);

/**
 * @route   GET /api/quiz/progress
 * @desc    Get user's progress
 * @access  Private
 */
router.get('/progress', isAuthenticated, quizController.getUserProgress);

/**
 * @route   GET /api/quiz/:sessionId
 * @desc    Get quiz session details
 * @access  Private
 */
router.get('/:sessionId', isAuthenticated, quizController.getQuizSession);

/**
 * @route   GET /api/quiz/:sessionId/next
 * @desc    Get next question in quiz
 * @access  Private
 */
router.get('/:sessionId/next', isAuthenticated, quizController.getNextQuestion);

/**
 * @route   POST /api/quiz/:sessionId/answer
 * @desc    Submit answer to a question
 * @access  Private
 */
router.post('/:sessionId/answer', isAuthenticated, quizController.submitAnswer);

/**
 * @route   POST /api/quiz/:sessionId/complete
 * @desc    Complete quiz session
 * @access  Private
 */
router.post('/:sessionId/complete', isAuthenticated, quizController.completeQuiz);

module.exports = router;

// Made with Bob
