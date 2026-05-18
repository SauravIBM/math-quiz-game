/* ===================================
   MathQuiz Pro - Dashboard Module
   Topic selection, difficulty, quiz start
   =================================== */

// Dashboard state
let selectedTopic = null;
let selectedDifficulty = 'easy';
let questionCount = 10;
let timeLimit = 10;
let availableTopics = [];

// Initialize dashboard
async function initDashboard() {
    // Protect page
    if (!protectPage()) return;

    // Update user display
    updateUserDisplay();

    // Load topics
    await loadTopics();

    // Load user stats
    await loadUserStats();

    // Load recent activity
    await loadRecentActivity();

    // Setup event listeners
    setupEventListeners();
}

// Load available topics
async function loadTopics() {
    const container = document.getElementById('topics-container');
    if (!container) return;

    try {
        const response = await api.getTopics();
        availableTopics = response.topics || [];

        if (availableTopics.length === 0) {
            container.innerHTML = '<p class="empty-text">No topics available</p>';
            return;
        }

        // Render topics
        container.innerHTML = availableTopics.map(topic => `
            <div class="topic-card" data-topic="${escapeHtml(topic)}">
                <div class="topic-icon">${getTopicIcon(topic)}</div>
                <h3 class="topic-title">${escapeHtml(topic)}</h3>
                <div class="topic-badge">${getTopicLevel(topic)}</div>
            </div>
        `).join('');

        // Add click handlers
        container.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', () => selectTopic(card.dataset.topic));
        });

    } catch (error) {
        console.error('Error loading topics:', error);
        container.innerHTML = '<p class="error-text">Failed to load topics</p>';
    }
}

// Select topic
function selectTopic(topic) {
    selectedTopic = topic;

    // Update UI
    document.querySelectorAll('.topic-card').forEach(card => {
        card.classList.remove('selected');
    });

    const selectedCard = document.querySelector(`[data-topic="${topic}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }

    // Enable start button
    updateStartButton();
}

// Get topic icon
function getTopicIcon(topic) {
    const icons = {
        'Algebra': 'x²',
        'Geometry': '△',
        'Calculus': '∫',
        'Trigonometry': '📐',
        'Statistics': '📊',
        'Probability': '🎲',
        'Number Theory': '🔢',
        'Linear Algebra': '📈',
        'Differential Equations': '∂',
        'Complex Numbers': 'ℂ'
    };
    return icons[topic] || '📚';
}

// Get topic level
function getTopicLevel(topic) {
    const levels = {
        'Algebra': 'Intermediate',
        'Geometry': 'Intermediate',
        'Calculus': 'Advanced',
        'Trigonometry': 'Advanced',
        'Statistics': 'Intermediate',
        'Probability': 'Intermediate',
        'Number Theory': 'Advanced',
        'Linear Algebra': 'Advanced',
        'Differential Equations': 'Advanced',
        'Complex Numbers': 'Advanced'
    };
    return levels[topic] || 'Intermediate';
}

// Load user statistics
async function loadUserStats() {
    try {
        const response = await api.getUserStats();
        const stats = response.stats || {};

        // Update stat displays
        const totalQuizzes = document.getElementById('total-quizzes');
        if (totalQuizzes) {
            totalQuizzes.textContent = stats.totalQuizzes || 0;
        }

        const avgScore = document.getElementById('avg-score');
        if (avgScore) {
            avgScore.textContent = `${stats.averageScore || 0}%`;
        }

        const streak = document.getElementById('streak');
        if (streak) {
            streak.textContent = stats.streak || 0;
        }

    } catch (error) {
        console.error('Error loading user stats:', error);
    }
}

// Load recent activity
async function loadRecentActivity() {
    const container = document.getElementById('recent-activity-container');
    if (!container) return;

    try {
        const response = await api.getQuizHistory(5);
        const history = response.history || [];

        if (history.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📊</div>
                    <p class="empty-text">No quiz history yet. Start your first quiz!</p>
                </div>
            `;
            return;
        }

        // Render activity items
        container.innerHTML = history.map(quiz => `
            <div class="activity-item">
                <div class="activity-info">
                    <div class="activity-title">${escapeHtml(quiz.topic)} - ${escapeHtml(quiz.difficulty)}</div>
                    <div class="activity-meta">
                        ${formatDateTime(quiz.completedAt)} • ${quiz.correctAnswers}/${quiz.totalQuestions} correct
                    </div>
                </div>
                <div class="activity-score">${calculatePercentage(quiz.correctAnswers, quiz.totalQuestions)}%</div>
            </div>
        `).join('');

    } catch (error) {
        console.error('Error loading recent activity:', error);
        container.innerHTML = '<p class="error-text">Failed to load activity</p>';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Difficulty selection
    const difficultyInputs = document.querySelectorAll('input[name="difficulty"]');
    difficultyInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            selectedDifficulty = e.target.value;
            updateStartButton();
        });
    });

    // Question count selection
    const questionCountSelect = document.getElementById('question-count');
    if (questionCountSelect) {
        questionCountSelect.addEventListener('change', (e) => {
            questionCount = parseInt(e.target.value);
        });
    }

    // Time limit selection
    const timeLimitSelect = document.getElementById('time-limit');
    if (timeLimitSelect) {
        timeLimitSelect.addEventListener('change', (e) => {
            timeLimit = parseInt(e.target.value);
        });
    }

    // Start quiz button
    const startButton = document.getElementById('start-quiz-btn');
    if (startButton) {
        startButton.addEventListener('click', startQuiz);
    }

    // View all history link
    const viewAllLink = document.getElementById('view-all-history');
    if (viewAllLink) {
        viewAllLink.addEventListener('click', (e) => {
            e.preventDefault();
            showQuizHistory();
        });
    }
}

// Update start button state
function updateStartButton() {
    const startButton = document.getElementById('start-quiz-btn');
    if (!startButton) return;

    if (selectedTopic) {
        startButton.disabled = false;
    } else {
        startButton.disabled = true;
    }
}

// Start quiz
async function startQuiz() {
    if (!selectedTopic) {
        showAlert('Please select a topic first', 'warning');
        return;
    }

    const startButton = document.getElementById('start-quiz-btn');
    setButtonLoading('start-quiz-btn', true);

    try {
        // Convert time limit from minutes to seconds
        const timeLimitSeconds = timeLimit * 60;

        const response = await api.startQuiz(
            selectedTopic,
            selectedDifficulty,
            questionCount,
            timeLimitSeconds
        );

        if (response.success && response.sessionId) {
            // Store session ID
            sessionStorage.set('currentQuizSession', response.sessionId);
            
            // Redirect to quiz page
            window.location.href = `quiz.html?session=${response.sessionId}`;
        } else {
            throw new Error('Failed to start quiz');
        }

    } catch (error) {
        console.error('Error starting quiz:', error);
        showAlert(error.message || 'Failed to start quiz. Please try again.', 'error');
        setButtonLoading('start-quiz-btn', false);
    }
}

// Show quiz history modal
function showQuizHistory() {
    // This would open a modal with full quiz history
    // For now, just show an alert
    showAlert('Full quiz history feature coming soon!', 'info');
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initDashboard,
        loadTopics,
        selectTopic,
        loadUserStats,
        loadRecentActivity,
        startQuiz
    };
}

// Made with Bob
