const bcrypt = require('bcryptjs');
const { queryOne, execute } = require('../config/database');
const { validateRegistration, validateLogin, sanitizeString } = require('../utils/validation');

/**
 * Register a new user
 */
async function register(req, res) {
    try {
        const { username, email, password, display_name } = req.body;

        // Validate input
        const validation = validateRegistration({ username, email, password });
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        // Check if username already exists
        const existingUser = await queryOne(
            'SELECT id FROM users WHERE username = ?',
            [username]
        );

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Username already exists'
            });
        }

        // Check if email already exists
        const existingEmail = await queryOne(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (existingEmail) {
            return res.status(409).json({
                success: false,
                message: 'Email already exists'
            });
        }

        // Hash password
        const saltRounds = 10;
        const password_hash = await bcrypt.hash(password, saltRounds);

        // Insert user
        const result = await await execute(
            `INSERT INTO users (username, email, password_hash, display_name, created_at, last_login)
             VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
            [username, email, password_hash, display_name || username]
        );

        // Create session
        req.session.userId = result.lastInsertRowid;
        req.session.username = username;

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                id: result.lastInsertRowid,
                username,
                email,
                display_name: display_name || username
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Login user
 */
async function login(req, res) {
    try {
        const { username, password } = req.body;

        // Validate input
        const validation = validateLogin({ username, password });
        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        // Find user
        const user = await queryOne(
            'SELECT id, username, email, password_hash, display_name, total_points, level, is_active FROM users WHERE username = ?',
            [username]
        );

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        // Check if account is active
        if (!user.is_active) {
            return res.status(403).json({
                success: false,
                message: 'Account is inactive'
            });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username or password'
            });
        }

        // Update last login
        await await execute(
            'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?',
            [user.id]
        );

        // Create session
        req.session.userId = user.id;
        req.session.username = user.username;

        res.json({
            success: true,
            message: 'Login successful',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                display_name: user.display_name,
                total_points: user.total_points,
                level: user.level
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Logout user
 */
function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Logout failed'
            });
        }

        res.json({
            success: true,
            message: 'Logout successful'
        });
    });
}

/**
 * Get current user profile
 */
async function getProfile(req, res) {
    try {
        const userId = req.session.userId;

        const user = await queryOne(
            `SELECT id, username, email, display_name, avatar_url, 
                    total_points, level, created_at, last_login
             FROM users WHERE id = ?`,
            [userId]
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            user
        });

    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Update user profile
 */
async function updateProfile(req, res) {
    try {
        const userId = req.session.userId;
        const { display_name, avatar_url } = req.body;

        const updates = [];
        const params = [];

        if (display_name !== undefined) {
            updates.push('display_name = ?');
            params.push(sanitizeString(display_name));
        }

        if (avatar_url !== undefined) {
            updates.push('avatar_url = ?');
            params.push(sanitizeString(avatar_url));
        }

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No fields to update'
            });
        }

        params.push(userId);

        await execute(
            `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
            params
        );

        res.json({
            success: true,
            message: 'Profile updated successfully'
        });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
}

/**
 * Check authentication status
 */
function checkAuth(req, res) {
    if (req.session && req.session.userId) {
        res.json({
            success: true,
            authenticated: true,
            user: {
                id: req.session.userId,
                username: req.session.username
            }
        });
    } else {
        res.json({
            success: true,
            authenticated: false
        });
    }
}

module.exports = {
    register,
    login,
    logout,
    getProfile,
    updateProfile,
    checkAuth
};

// Made with Bob
