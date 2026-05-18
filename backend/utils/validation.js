/**
 * Validation utilities for input validation
 */

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate username format
 * - 3-50 characters
 * - Alphanumeric, underscore, hyphen only
 */
function isValidUsername(username) {
    if (!username || username.length < 3 || username.length > 50) {
        return false;
    }
    const usernameRegex = /^[a-zA-Z0-9_-]+$/;
    return usernameRegex.test(username);
}

/**
 * Validate password strength
 * - At least 8 characters
 * - Contains at least one letter and one number
 */
function isValidPassword(password) {
    if (!password || password.length < 8) {
        return false;
    }
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return hasLetter && hasNumber;
}

/**
 * Validate topic
 */
function isValidTopic(topic) {
    const validTopics = [
        'arithmetic',
        'algebra',
        'geometry',
        'trigonometry',
        'calculus',
        'statistics',
        'probability',
        'fractions',
        'decimals',
        'percentages'
    ];
    return validTopics.includes(topic);
}

/**
 * Validate difficulty level
 */
function isValidDifficulty(difficulty) {
    const validDifficulties = [
        'elementary',
        'middle_school',
        'high_school',
        'undergraduate',
        'advanced'
    ];
    return validDifficulties.includes(difficulty);
}

/**
 * Validate question type
 */
function isValidQuestionType(type) {
    const validTypes = [
        'mcq',
        'single_choice',
        'true_false',
        'fill_blank',
        'numeric'
    ];
    return validTypes.includes(type);
}

/**
 * Validate quiz type
 */
function isValidQuizType(type) {
    const validTypes = [
        'practice',
        'challenge',
        'timed',
        'adaptive',
        'custom'
    ];
    return validTypes.includes(type);
}

/**
 * Sanitize string input
 */
function sanitizeString(str) {
    if (typeof str !== 'string') return '';
    return str.trim().replace(/[<>]/g, '');
}

/**
 * Validate integer within range
 */
function isValidInteger(value, min = null, max = null) {
    const num = parseInt(value);
    if (isNaN(num)) return false;
    if (min !== null && num < min) return false;
    if (max !== null && num > max) return false;
    return true;
}

/**
 * Validate registration data
 */
function validateRegistration(data) {
    const errors = [];

    if (!data.username) {
        errors.push('Username is required');
    } else if (!isValidUsername(data.username)) {
        errors.push('Username must be 3-50 characters and contain only letters, numbers, underscore, or hyphen');
    }

    if (!data.email) {
        errors.push('Email is required');
    } else if (!isValidEmail(data.email)) {
        errors.push('Invalid email format');
    }

    if (!data.password) {
        errors.push('Password is required');
    } else if (!isValidPassword(data.password)) {
        errors.push('Password must be at least 8 characters and contain at least one letter and one number');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Validate login data
 */
function validateLogin(data) {
    const errors = [];

    if (!data.username) {
        errors.push('Username is required');
    }

    if (!data.password) {
        errors.push('Password is required');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Validate question data
 */
function validateQuestion(data) {
    const errors = [];

    if (!data.topic) {
        errors.push('Topic is required');
    } else if (!isValidTopic(data.topic)) {
        errors.push('Invalid topic');
    }

    if (!data.difficulty) {
        errors.push('Difficulty is required');
    } else if (!isValidDifficulty(data.difficulty)) {
        errors.push('Invalid difficulty level');
    }

    if (!data.type) {
        errors.push('Question type is required');
    } else if (!isValidQuestionType(data.type)) {
        errors.push('Invalid question type');
    }

    if (!data.question_text) {
        errors.push('Question text is required');
    }

    if (!data.correct_answer) {
        errors.push('Correct answer is required');
    }

    if (data.type === 'mcq' || data.type === 'single_choice') {
        if (!data.options || !Array.isArray(data.options) || data.options.length < 2) {
            errors.push('Multiple choice questions must have at least 2 options');
        }
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Validate quiz creation data
 */
function validateQuizCreation(data) {
    const errors = [];

    if (!data.topic) {
        errors.push('Topic is required');
    } else if (!isValidTopic(data.topic)) {
        errors.push('Invalid topic');
    }

    if (!data.difficulty) {
        errors.push('Difficulty is required');
    } else if (!isValidDifficulty(data.difficulty)) {
        errors.push('Invalid difficulty level');
    }

    if (!data.quiz_type) {
        errors.push('Quiz type is required');
    } else if (!isValidQuizType(data.quiz_type)) {
        errors.push('Invalid quiz type');
    }

    if (!data.total_questions) {
        errors.push('Number of questions is required');
    } else if (!isValidInteger(data.total_questions, 1, 50)) {
        errors.push('Number of questions must be between 1 and 50');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

/**
 * Validate quiz answer submission
 */
function validateQuizAnswer(data) {
    const errors = [];

    if (!data.session_id) {
        errors.push('Session ID is required');
    }

    if (!data.question_id) {
        errors.push('Question ID is required');
    }

    if (data.user_answer === undefined || data.user_answer === null) {
        errors.push('Answer is required');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = {
    isValidEmail,
    isValidUsername,
    isValidPassword,
    isValidTopic,
    isValidDifficulty,
    isValidQuestionType,
    isValidQuizType,
    sanitizeString,
    isValidInteger,
    validateRegistration,
    validateLogin,
    validateQuestion,
    validateQuizCreation,
    validateQuizAnswer
};

// Made with Bob
