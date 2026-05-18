/* ===================================
   MathQuiz Pro - Results Module
   Results display with charts and statistics
   =================================== */

// Results state
let quizResults = null;
let filteredQuestions = [];

// Initialize results page
async function initResults() {
    // Protect page
    if (!protectPage()) return;

    // Get session ID from URL
    const sessionId = getQueryParam('session');
    if (!sessionId) {
        showError('No quiz session found');
        return;
    }

    // Load results
    await loadResults(sessionId);
}

// Load quiz results
async function loadResults(sessionId) {
    const loadingState = document.getElementById('loading-state');
    const resultsContainer = document.getElementById('results-container');
    const errorState = document.getElementById('error-state');

    try {
        const response = await api.getQuizResults(sessionId);
        quizResults = response.results;

        // Hide loading, show results
        if (loadingState) loadingState.style.display = 'none';
        if (resultsContainer) resultsContainer.style.display = 'block';

        // Display results
        displayResults();

        // Show confetti for good scores
        const percentage = calculatePercentage(
            quizResults.correctAnswers,
            quizResults.totalQuestions
        );
        if (percentage >= 70) {
            createConfetti();
        }

    } catch (error) {
        console.error('Error loading results:', error);
        if (loadingState) loadingState.style.display = 'none';
        if (errorState) {
            errorState.style.display = 'block';
            const errorMessage = document.getElementById('error-message');
            if (errorMessage) {
                errorMessage.textContent = error.message || 'Failed to load results';
            }
        }
    }
}

// Display results
function displayResults() {
    const percentage = calculatePercentage(
        quizResults.correctAnswers,
        quizResults.totalQuestions
    );

    // Update header
    updateResultsHeader(percentage);

    // Update score card
    updateScoreCard(percentage);

    // Update insights
    updateInsights();

    // Display question review
    displayQuestionReview();

    // Setup retake button
    setupRetakeButton();

    // Setup share button
    setupShareButton();
}

// Update results header
function updateResultsHeader(percentage) {
    const icon = document.getElementById('results-icon');
    const title = document.getElementById('results-title');
    const subtitle = document.getElementById('results-subtitle');

    if (icon) {
        icon.textContent = getScoreIcon(percentage);
    }

    if (title) {
        title.textContent = getScoreMessage(percentage);
    }

    if (subtitle) {
        subtitle.textContent = `You scored ${percentage}% on ${quizResults.topic}`;
    }
}

// Update score card
function updateScoreCard(percentage) {
    // Update percentage
    const scorePercentage = document.getElementById('score-percentage');
    if (scorePercentage) {
        scorePercentage.textContent = `${percentage}%`;
    }

    // Animate score ring
    const scoreRing = document.getElementById('score-ring');
    if (scoreRing) {
        const circumference = 2 * Math.PI * 90; // radius = 90
        const offset = circumference - (percentage / 100) * circumference;
        
        // Set color based on score
        let color = '#10B981'; // green
        if (percentage < 60) color = '#EF4444'; // red
        else if (percentage < 80) color = '#F59E0B'; // orange

        scoreRing.style.stroke = color;
        scoreRing.style.strokeDashoffset = offset;
    }

    // Update correct/incorrect counts
    const correctAnswers = document.getElementById('correct-answers');
    if (correctAnswers) {
        correctAnswers.textContent = quizResults.correctAnswers;
    }

    const incorrectAnswers = document.getElementById('incorrect-answers');
    if (incorrectAnswers) {
        incorrectAnswers.textContent = quizResults.totalQuestions - quizResults.correctAnswers;
    }

    // Update time taken
    const timeTaken = document.getElementById('time-taken');
    if (timeTaken && quizResults.timeTaken) {
        timeTaken.textContent = formatTime(quizResults.timeTaken);
    }
}

// Update insights
function updateInsights() {
    const percentage = calculatePercentage(
        quizResults.correctAnswers,
        quizResults.totalQuestions
    );

    // Accuracy
    const accuracyValue = document.getElementById('accuracy-value');
    const accuracyBar = document.getElementById('accuracy-bar');
    if (accuracyValue) accuracyValue.textContent = `${percentage}%`;
    if (accuracyBar) accuracyBar.style.width = `${percentage}%`;

    // Average time per question
    const avgTimeValue = document.getElementById('avg-time-value');
    if (avgTimeValue && quizResults.timeTaken) {
        const avgTime = Math.round(quizResults.timeTaken / quizResults.totalQuestions);
        avgTimeValue.textContent = `${avgTime}s`;
    }

    // Difficulty
    const difficultyValue = document.getElementById('difficulty-value');
    if (difficultyValue) {
        difficultyValue.textContent = quizResults.difficulty.charAt(0).toUpperCase() + 
                                      quizResults.difficulty.slice(1);
    }

    // Topic
    const topicValue = document.getElementById('topic-value');
    if (topicValue) {
        topicValue.textContent = quizResults.topic;
    }
}

// Display question review
function displayQuestionReview() {
    const container = document.getElementById('questions-review');
    if (!container) return;

    filteredQuestions = quizResults.questions || [];

    if (filteredQuestions.length === 0) {
        container.innerHTML = '<p class="empty-text">No questions to review</p>';
        return;
    }

    renderQuestions(filteredQuestions);
}

// Render questions
function renderQuestions(questions) {
    const container = document.getElementById('questions-review');
    if (!container) return;

    container.innerHTML = questions.map((q, index) => {
        const isCorrect = q.userAnswer === q.correctAnswer;
        const options = {
            'A': q.option_a,
            'B': q.option_b,
            'C': q.option_c,
            'D': q.option_d
        };

        return `
            <div class="review-question ${isCorrect ? 'correct' : 'incorrect'}">
                <div class="review-question-header">
                    <span class="review-question-number">Question ${index + 1}</span>
                    <span class="review-question-status ${isCorrect ? 'correct' : 'incorrect'}">
                        ${isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                </div>
                <div class="review-question-text">${escapeHtml(q.question)}</div>
                <div class="review-answers">
                    ${Object.entries(options).map(([key, value]) => {
                        let className = 'review-answer';
                        if (key === q.correctAnswer) {
                            className += ' correct-answer';
                        } else if (key === q.userAnswer && !isCorrect) {
                            className += ' incorrect-answer';
                        } else if (key === q.userAnswer) {
                            className += ' user-answer';
                        }
                        
                        return `
                            <div class="${className}">
                                <strong>${key}:</strong> ${escapeHtml(value)}
                                ${key === q.correctAnswer ? ' ✓' : ''}
                                ${key === q.userAnswer && !isCorrect ? ' (Your answer)' : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }).join('');

    // Render math in questions
    renderMath(container);
}

// Filter questions
function filterQuestions(filter) {
    const allQuestions = quizResults.questions || [];

    switch (filter) {
        case 'correct':
            filteredQuestions = allQuestions.filter(q => q.userAnswer === q.correctAnswer);
            break;
        case 'incorrect':
            filteredQuestions = allQuestions.filter(q => q.userAnswer !== q.correctAnswer);
            break;
        default:
            filteredQuestions = allQuestions;
    }

    renderQuestions(filteredQuestions);
}

// Setup retake button
function setupRetakeButton() {
    const retakeButton = document.getElementById('retake-quiz-btn');
    if (!retakeButton) return;

    retakeButton.addEventListener('click', () => {
        // Store quiz settings for retake
        sessionStorage.set('retakeQuiz', {
            topic: quizResults.topic,
            difficulty: quizResults.difficulty,
            questionCount: quizResults.totalQuestions
        });

        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    });
}

// Setup share button
function setupShareButton() {
    const shareButton = document.getElementById('share-results-btn');
    if (!shareButton) return;

    shareButton.addEventListener('click', () => {
        const percentage = calculatePercentage(
            quizResults.correctAnswers,
            quizResults.totalQuestions
        );

        const shareText = `I scored ${percentage}% on a ${quizResults.topic} quiz at MathQuiz Pro! ${getScoreIcon(percentage)}`;
        
        // Update share text
        const shareTextElement = document.getElementById('share-text');
        if (shareTextElement) {
            shareTextElement.textContent = shareText;
        }

        // Show modal
        const modal = document.getElementById('share-modal');
        if (modal) {
            modal.classList.add('active');
        }
    });

    // Setup copy link button
    const copyButton = document.getElementById('copy-link-btn');
    if (copyButton) {
        copyButton.addEventListener('click', async () => {
            const url = window.location.href;
            const success = await copyToClipboard(url);
            
            if (success) {
                showAlert('Link copied to clipboard!', 'success');
            } else {
                showAlert('Failed to copy link', 'error');
            }
        });
    }

    // Setup social share buttons
    setupSocialShare();
}

// Setup social share
function setupSocialShare() {
    const percentage = calculatePercentage(
        quizResults.correctAnswers,
        quizResults.totalQuestions
    );

    const shareText = `I scored ${percentage}% on a ${quizResults.topic} quiz at MathQuiz Pro!`;
    const shareUrl = window.location.origin;

    // Twitter
    const twitterBtn = document.querySelector('.share-btn.twitter');
    if (twitterBtn) {
        twitterBtn.addEventListener('click', () => {
            const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
            window.open(url, '_blank', 'width=600,height=400');
        });
    }

    // Facebook
    const facebookBtn = document.querySelector('.share-btn.facebook');
    if (facebookBtn) {
        facebookBtn.addEventListener('click', () => {
            const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
            window.open(url, '_blank', 'width=600,height=400');
        });
    }
}

// Show error
function showError(message) {
    const errorState = document.getElementById('error-state');
    const errorMessage = document.getElementById('error-message');
    const loadingState = document.getElementById('loading-state');

    if (loadingState) loadingState.style.display = 'none';
    if (errorState) errorState.style.display = 'block';
    if (errorMessage) errorMessage.textContent = message;
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResults);
} else {
    initResults();
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initResults,
        loadResults,
        displayResults,
        filterQuestions
    };
}

// Made with Bob
