/* ===================================
   MathQuiz Pro - Authentication Module
   Login, register, logout, session management
   =================================== */

// Authentication state
let currentUser = null;

// Check if user is authenticated
function isAuthenticated() {
    const user = storage.get('user');
    return user !== null;
}

// Get current user from storage
function getCurrentUser() {
    return storage.get('user');
}

// Set current user in storage
function setCurrentUser(user) {
    currentUser = user;
    storage.set('user', user);
}

// Clear current user from storage
function clearCurrentUser() {
    currentUser = null;
    storage.remove('user');
}

// Initialize authentication on page load
async function initAuth() {
    try {
        const response = await api.checkAuth();
        if (response.authenticated) {
            setCurrentUser(response.user);
            return response.user;
        } else {
            clearCurrentUser();
            return null;
        }
    } catch (error) {
        console.error('Auth initialization error:', error);
        clearCurrentUser();
        return null;
    }
}

// Handle user registration
async function handleRegister(event) {
    event.preventDefault();
    
    const form = event.target;
    const username = form.username.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;
    const terms = form.terms.checked;

    // Clear previous errors
    clearFormErrors(form);

    // Validate inputs
    let hasError = false;

    if (!isValidUsername(username)) {
        showFieldError('username', 'Username must be 3-30 characters and contain only letters, numbers, and underscores');
        hasError = true;
    }

    if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        hasError = true;
    }

    if (!isValidPassword(password)) {
        showFieldError('password', 'Password must be at least 6 characters');
        hasError = true;
    }

    if (password !== confirmPassword) {
        showFieldError('confirm-password', 'Passwords do not match');
        hasError = true;
    }

    if (!terms) {
        showFieldError('terms', 'You must agree to the terms and conditions');
        hasError = true;
    }

    if (hasError) return;

    // Show loading state
    setButtonLoading('register-btn', true);

    try {
        const response = await api.register(username, email, password);
        
        if (response.success) {
            setCurrentUser(response.user);
            showAlert('Account created successfully! Redirecting...', 'success');
            
            // Redirect to dashboard after 1 second
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }
    } catch (error) {
        console.error('Registration error:', error);
        showAlert(error.message || 'Registration failed. Please try again.', 'error');
        setButtonLoading('register-btn', false);
    }
}

// Handle user login
async function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.email.value.trim();
    const password = form.password.value;
    const rememberMe = form.remember ? form.remember.checked : false;

    // Clear previous errors
    clearFormErrors(form);

    // Validate inputs
    let hasError = false;

    if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        hasError = true;
    }

    if (!password) {
        showFieldError('password', 'Please enter your password');
        hasError = true;
    }

    if (hasError) return;

    // Show loading state
    setButtonLoading('login-btn', true);

    try {
        const response = await api.login(email, password);
        
        if (response.success) {
            setCurrentUser(response.user);
            
            // Store remember me preference
            if (rememberMe) {
                storage.set('rememberMe', true);
            }
            
            showAlert('Login successful! Redirecting...', 'success');
            
            // Redirect to dashboard after 1 second
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert(error.message || 'Login failed. Please check your credentials.', 'error');
        setButtonLoading('login-btn', false);
    }
}

// Handle user logout
async function logout() {
    try {
        await api.logout();
        clearCurrentUser();
        showAlert('Logged out successfully', 'success');
        
        // Redirect to home page after 1 second
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } catch (error) {
        console.error('Logout error:', error);
        // Clear local data even if API call fails
        clearCurrentUser();
        window.location.href = 'index.html';
    }
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field) {
        field.classList.add('error');
    }
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Clear form errors
function clearFormErrors(form) {
    const errorElements = form.querySelectorAll('.form-error');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });

    const inputElements = form.querySelectorAll('.form-input, .form-select');
    inputElements.forEach(element => {
        element.classList.remove('error');
    });
}

// Update user display
function updateUserDisplay() {
    const user = getCurrentUser();
    if (!user) return;

    // Update username displays
    const usernameElements = document.querySelectorAll('#user-name, #welcome-username');
    usernameElements.forEach(element => {
        if (element) {
            element.textContent = user.username;
        }
    });

    // Update user initial
    const initialElement = document.getElementById('user-initial');
    if (initialElement) {
        initialElement.textContent = user.username.charAt(0).toUpperCase();
    }
}

// Protect page (redirect if not authenticated)
function protectPage() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Redirect if authenticated (for login/register pages)
function redirectIfAuthenticated() {
    if (isAuthenticated()) {
        window.location.href = 'dashboard.html';
        return true;
    }
    return false;
}

// Initialize authentication forms
function initAuthForms() {
    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Update user display if authenticated
    if (isAuthenticated()) {
        updateUserDisplay();
    }
}

// Initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthForms);
} else {
    initAuthForms();
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isAuthenticated,
        getCurrentUser,
        setCurrentUser,
        clearCurrentUser,
        initAuth,
        handleRegister,
        handleLogin,
        logout,
        updateUserDisplay,
        protectPage,
        redirectIfAuthenticated
    };
}

// Made with Bob
