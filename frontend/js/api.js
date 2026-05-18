/* ===================================
   MathQuiz Pro - API Client
   Fetch wrappers for all backend endpoints
   =================================== */

// API Configuration
const API_BASE_URL = 'http://localhost:3000/api';

// API Client Class
class APIClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    // Generic request method
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            credentials: 'include', // Include cookies for session management
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw {
                    status: response.status,
                    message: data.error || 'An error occurred',
                    data
                };
            }

            return data;
        } catch (error) {
            if (error.status) {
                throw error;
            }
            throw {
                status: 0,
                message: 'Network error. Please check your connection.',
                data: null
            };
        }
    }

    // GET request
    async get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        return this.request(url, { method: 'GET' });
    }

    // POST request
    async post(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    // PUT request
    async put(endpoint, data = {}) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // DELETE request
    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    // ==================== Authentication Endpoints ====================

    // Register new user
    async register(username, email, password) {
        return this.post('/auth/register', { username, email, password });
    }

    // Login user
    async login(email, password) {
        return this.post('/auth/login', { email, password });
    }

    // Logout user
    async logout() {
        return this.post('/auth/logout');
    }

    // Get current user
    async getCurrentUser() {
        return this.get('/auth/me');
    }

    // Check authentication status
    async checkAuth() {
        try {
            const response = await this.getCurrentUser();
            return { authenticated: true, user: response.user };
        } catch (error) {
            return { authenticated: false, user: null };
        }
    }

    // ==================== Question Endpoints ====================

    // Get all questions with filters
    async getQuestions(filters = {}) {
        return this.get('/questions', filters);
    }

    // Get question by ID
    async getQuestionById(id) {
        return this.get(`/questions/${id}`);
    }

    // Get available topics
    async getTopics() {
        return this.get('/questions/topics');
    }

    // Get questions by topic
    async getQuestionsByTopic(topic, filters = {}) {
        return this.get('/questions', { topic, ...filters });
    }

    // Get questions by difficulty
    async getQuestionsByDifficulty(difficulty, filters = {}) {
        return this.get('/questions', { difficulty, ...filters });
    }

    // Get random questions
    async getRandomQuestions(count = 10, filters = {}) {
        return this.get('/questions/random', { count, ...filters });
    }

    // ==================== Quiz Endpoints ====================

    // Start a new quiz
    async startQuiz(topic, difficulty, questionCount = 10, timeLimit = 600) {
        return this.post('/quiz', {
            topic,
            difficulty,
            questionCount,
            timeLimit
        });
    }

    // Get quiz by session ID
    async getQuiz(sessionId) {
        return this.get(`/quiz/${sessionId}`);
    }

    // Submit answer for a question
    async submitAnswer(sessionId, questionId, selectedAnswer) {
        return this.post(`/quiz/${sessionId}/answer`, {
            questionId,
            selectedAnswer
        });
    }

    // Complete quiz and get results
    async completeQuiz(sessionId) {
        return this.post(`/quiz/${sessionId}/complete`);
    }

    // Get quiz results
    async getQuizResults(sessionId) {
        return this.get(`/quiz/${sessionId}/results`);
    }

    // Get user's quiz history
    async getQuizHistory(limit = 10) {
        return this.get('/quiz/history', { limit });
    }

    // Get user statistics
    async getUserStats() {
        return this.get('/quiz/stats');
    }

    // Get leaderboard
    async getLeaderboard(topic = null, difficulty = null, limit = 10) {
        const params = { limit };
        if (topic) params.topic = topic;
        if (difficulty) params.difficulty = difficulty;
        return this.get('/quiz/leaderboard', params);
    }

    // ==================== Helper Methods ====================

    // Validate quiz session
    async validateSession(sessionId) {
        try {
            await this.getQuiz(sessionId);
            return true;
        } catch (error) {
            return false;
        }
    }

    // Get quiz progress
    async getQuizProgress(sessionId) {
        try {
            const quiz = await this.getQuiz(sessionId);
            const answeredCount = quiz.answers ? quiz.answers.length : 0;
            const totalQuestions = quiz.questions ? quiz.questions.length : 0;
            const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;
            
            return {
                answeredCount,
                totalQuestions,
                progress,
                isComplete: answeredCount === totalQuestions
            };
        } catch (error) {
            throw error;
        }
    }

    // Calculate time remaining
    calculateTimeRemaining(startTime, timeLimit) {
        const elapsed = Math.floor((Date.now() - new Date(startTime).getTime()) / 1000);
        const remaining = Math.max(0, timeLimit - elapsed);
        return remaining;
    }
}

// Create and export API client instance
const api = new APIClient(API_BASE_URL);

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { api, APIClient };
}

// Made with Bob
