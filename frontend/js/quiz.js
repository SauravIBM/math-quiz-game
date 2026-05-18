/* ===================================
   MathQuiz Pro - Quiz Module
   Quiz gameplay, question display, answer submission, timer, progress
   =================================== */

// Quiz state
let quizSession = null;
let currentQuestionIndex = 0;
let questions = [];
let answers = {};
let timerInterval = null;
let timeRemaining = 0;
let quizStartTime = null;

// Initialize quiz
async function initQuiz() {
    // Protect page
    if (!protectPage()) return;

    // Get session ID from URL
    const sessionId = getQueryParam('session');
    if (!sessionId) {
        showError('No quiz session found');
        return;
    }

    // Load quiz data
    await loadQuiz(sessionId);
}

// Load quiz data
async function loadQuiz(sessionId) {
    const loadingState = document.getElementById('loading-state');
    const quizContainer = document.getElementById('quiz-container');
    const errorState = document.getElementById('error-state');

    try {
        const response = await api.getQuiz(sessionId);
        quizSession = response.quiz;
        questions = quizSession.questions || [];
        answers = {};

        // Initialize quiz state
        quizStartTime = new Date(quizSession.startTime);
        timeRemaining = quizSession.timeLimit || 600;

        // Hide loading, show quiz
        if (loadingState) loadingState.style.display = 'none';
        if (quizContainer) quizContainer.style.display = 'block';

        // Update quiz info
        updateQuizInfo();

        // Start timer
        startTimer();

        // Load first question
        loadQuestion(0);

        // Setup question navigator
        setupQuestionNavigator();

        // Set quiz in progress flag
        window.quizInProgress = true;

    } catch (error) {
        console.error('Error loading quiz:', error);
        if (loadingState) loadingState.style.display = 'none';
        if (errorState) {
            errorState.style.display = 'block';
            const errorMessage = document.getElementById('error-message');
            if (errorMessage) {
                errorMessage.textContent = error.message || 'Failed to load quiz';
            }
        }
    }
}

// Update quiz info display
function updateQuizInfo() {
    const topicElement = document.getElementById('quiz-topic');
    const difficultyElement = document.getElementById('quiz-difficulty');
    const totalQuestionsElement = document.getElementById('total-questions');

    if (topicElement) {
        topicElement.textContent = quizSession.topic;
    }

    if (difficultyElement) {
        difficultyElement.textContent = quizSession.difficulty;
        difficultyElement.className = getDifficultyBadgeClass(quizSession.difficulty);
    }

    if (totalQuestionsElement) {
        totalQuestionsElement.textContent = questions.length;
    }
}

// Start timer
function startTimer() {
    const timerElement = document.getElementById('quiz-timer');
    const timerText = document.getElementById('timer-text');

    if (!timerElement || !timerText) return;

    // Calculate initial time remaining
    const elapsed = Math.floor((Date.now() - quizStartTime.getTime()) / 1000);
    timeRemaining = Math.max(0, quizSession.timeLimit - elapsed);

    // Update timer display
    updateTimerDisplay();

    // Start interval
    timerInterval = setInterval(() => {
        timeRemaining--;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
            return;
        }

        updateTimerDisplay();

        // Add warning classes
        if (timeRemaining <= 60) {
            timerElement.classList.add('danger');
        } else if (timeRemaining <= 300) {
            timerElement.classList.add('warning');
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    const timerText = document.getElementById('timer-text');
    if (timerText) {
        timerText.textContent = formatTime(timeRemaining);
    }
}

// Handle time up
function handleTimeUp() {
    window.quizInProgress = false;
    const modal = document.getElementById('timeout-modal');
    if (modal) {
        modal.classList.add('active');
    }

    // Setup submit button
    const submitButton = document.getElementById('submit-timeout');
    if (submitButton) {
        submitButton.addEventListener('click', () => {
            finishQuiz();
        });
    }
}

// Load question
function loadQuestion(index) {
    if (index < 0 || index >= questions.length) return;

    currentQuestionIndex = index;
    const question = questions[index];

    // Update question display
    const questionNum = document.getElementById('question-num');
    const questionText = document.getElementById('question-text');
    const questionPoints = document.getElementById('question-points');
    const answerOptions = document.getElementById('answer-options');

    if (questionNum) {
        questionNum.textContent = index + 1;
    }

    if (questionText) {
        questionText.innerHTML = escapeHtml(question.question);
        // Render math if MathJax is available
        renderMath(questionText);
    }

    if (questionPoints) {
        questionPoints.textContent = `${question.points || 10} points`;
    }

    // Render answer options
    if (answerOptions) {
        const options = [
            question.option_a,
            question.option_b,
            question.option_c,
            question.option_d
        ];

        answerOptions.innerHTML = options.map((option, i) => {
            const optionLetter = String.fromCharCode(65 + i); // A, B, C, D
            const isSelected = answers[question.id] === optionLetter;
            
            return `
                <label class="answer-option ${isSelected ? 'selected' : ''}">
                    <input type="radio" name="answer" value="${optionLetter}" ${isSelected ? 'checked' : ''}>
                    <div class="answer-option-indicator"></div>
                    <div class="answer-option-text">${escapeHtml(option)}</div>
                </label>
            `;
        }).join('');

        // Add change listeners
        answerOptions.querySelectorAll('input[type="radio"]').forEach(input => {
            input.addEventListener('change', handleAnswerSelection);
        });

        // Render math in options
        renderMath(answerOptions);
    }

    // Update progress
    updateProgress();

    // Hide feedback
    const feedback = document.getElementById('answer-feedback');
    if (feedback) {
        feedback.style.display = 'none';
    }

    // Update buttons
    updateNavigationButtons();

    // Update navigator
    updateQuestionNavigator();
}

// Handle answer selection
function handleAnswerSelection(event) {
    const selectedAnswer = event.target.value;
    const question = questions[currentQuestionIndex];

    // Store answer
    answers[question.id] = selectedAnswer;

    // Update UI
    document.querySelectorAll('.answer-option').forEach(option => {
        option.classList.remove('selected');
    });
    event.target.closest('.answer-option').classList.add('selected');

    // Enable submit button
    const submitButton = document.getElementById('submit-answer-btn');
    if (submitButton) {
        submitButton.disabled = false;
    }

    // Update navigator
    updateQuestionNavigator();
}

// Submit answer
async function submitAnswer() {
    const question = questions[currentQuestionIndex];
    const selectedAnswer = answers[question.id];

    if (!selectedAnswer) {
        showAlert('Please select an answer', 'warning');
        return;
    }

    setButtonLoading('submit-answer-btn', true);

    try {
        const response = await api.submitAnswer(
            quizSession.sessionId,
            question.id,
            selectedAnswer
        );

        // Show feedback
        showAnswerFeedback(response.correct, response.correctAnswer);

        // Update score
        updateScore();

        // Show next/finish button
        showNextButton();

    } catch (error) {
        console.error('Error submitting answer:', error);
        showAlert(error.message || 'Failed to submit answer', 'error');
    } finally {
        setButtonLoading('submit-answer-btn', false);
    }
}

// Show answer feedback
function showAnswerFeedback(isCorrect, correctAnswer) {
    const feedback = document.getElementById('answer-feedback');
    const feedbackIcon = document.getElementById('feedback-icon');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackMessage = document.getElementById('feedback-message');

    if (!feedback) return;

    feedback.className = `answer-feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedback.style.display = 'block';

    if (feedbackIcon) {
        feedbackIcon.textContent = isCorrect ? '✓' : '✗';
    }

    if (feedbackTitle) {
        feedbackTitle.textContent = isCorrect ? 'Correct!' : 'Incorrect';
    }

    if (feedbackMessage) {
        if (isCorrect) {
            feedbackMessage.textContent = 'Great job! You got it right.';
        } else {
            feedbackMessage.textContent = `The correct answer is ${correctAnswer}.`;
        }
    }

    // Highlight correct/incorrect options
    document.querySelectorAll('.answer-option').forEach(option => {
        const input = option.querySelector('input[type="radio"]');
        const value = input.value;
        
        option.classList.add('disabled');
        
        if (value === correctAnswer) {
            option.classList.add('correct');
        } else if (value === answers[questions[currentQuestionIndex].id] && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
}

// Show next button
function showNextButton() {
    const submitButton = document.getElementById('submit-answer-btn');
    const nextButton = document.getElementById('next-question-btn');
    const finishButton = document.getElementById('finish-quiz-btn');

    if (submitButton) submitButton.style.display = 'none';

    if (currentQuestionIndex < questions.length - 1) {
        if (nextButton) {
            nextButton.style.display = 'inline-flex';
            nextButton.onclick = () => loadQuestion(currentQuestionIndex + 1);
        }
    } else {
        if (finishButton) {
            finishButton.style.display = 'inline-flex';
            finishButton.onclick = finishQuiz;
        }
    }
}

// Update navigation buttons
function updateNavigationButtons() {
    const submitButton = document.getElementById('submit-answer-btn');
    const nextButton = document.getElementById('next-question-btn');
    const finishButton = document.getElementById('finish-quiz-btn');

    if (submitButton) {
        submitButton.style.display = 'inline-flex';
        submitButton.disabled = !answers[questions[currentQuestionIndex].id];
        submitButton.onclick = submitAnswer;
    }

    if (nextButton) nextButton.style.display = 'none';
    if (finishButton) finishButton.style.display = 'none';
}

// Update progress
function updateProgress() {
    const currentQuestionElement = document.getElementById('current-question');
    const progressFill = document.getElementById('progress-fill');

    if (currentQuestionElement) {
        currentQuestionElement.textContent = currentQuestionIndex + 1;
    }

    if (progressFill) {
        const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
        progressFill.style.width = `${progress}%`;
    }
}

// Update score
function updateScore() {
    const scoreElement = document.getElementById('current-score');
    if (scoreElement) {
        const correctCount = Object.keys(answers).length; // This is simplified
        scoreElement.textContent = correctCount;
    }
}

// Setup question navigator
function setupQuestionNavigator() {
    const navigator = document.getElementById('question-navigator');
    if (!navigator) return;

    navigator.innerHTML = questions.map((q, index) => `
        <button class="navigator-btn" data-index="${index}">
            ${index + 1}
        </button>
    `).join('');

    // Add click handlers
    navigator.querySelectorAll('.navigator-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.index);
            loadQuestion(index);
        });
    });
}

// Update question navigator
function updateQuestionNavigator() {
    const navigator = document.getElementById('question-navigator');
    if (!navigator) return;

    navigator.querySelectorAll('.navigator-btn').forEach((btn, index) => {
        btn.classList.remove('current', 'answered');
        
        if (index === currentQuestionIndex) {
            btn.classList.add('current');
        } else if (answers[questions[index].id]) {
            btn.classList.add('answered');
        }
    });
}

// Finish quiz
async function finishQuiz() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    window.quizInProgress = false;

    try {
        await api.completeQuiz(quizSession.sessionId);
        window.location.href = `results.html?session=${quizSession.sessionId}`;
    } catch (error) {
        console.error('Error completing quiz:', error);
        showAlert(error.message || 'Failed to complete quiz', 'error');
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
    document.addEventListener('DOMContentLoaded', initQuiz);
} else {
    initQuiz();
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initQuiz,
        loadQuiz,
        loadQuestion,
        submitAnswer,
        finishQuiz
    };
}

// Made with Bob
