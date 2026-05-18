/**
 * Authentication middleware
 */

/**
 * Check if user is authenticated
 */
function isAuthenticated(req, res, next) {
    if (req.session && req.session.userId) {
        return next();
    }
    
    return res.status(401).json({
        success: false,
        message: 'Authentication required'
    });
}

/**
 * Check if user is admin (optional - for future use)
 */
function isAdmin(req, res, next) {
    if (req.session && req.session.userId && req.session.isAdmin) {
        return next();
    }
    
    return res.status(403).json({
        success: false,
        message: 'Admin access required'
    });
}

/**
 * Attach user info to request if authenticated
 */
function attachUser(req, res, next) {
    if (req.session && req.session.userId) {
        req.user = {
            id: req.session.userId,
            username: req.session.username,
            isAdmin: req.session.isAdmin || false
        };
    }
    next();
}

module.exports = {
    isAuthenticated,
    isAdmin,
    attachUser
};

// Made with Bob
