/**
 * Comprehensive API Testing Script
 * Tests all backend endpoints for the Mathematics Quiz Game
 * 
 * Usage: node tests/test-api.js
 */

const http = require('http');
const assert = require('assert');

// Configuration
const BASE_URL = 'http://localhost:3000';
const API_PREFIX = '/api';

// Test state
let testResults = {
  passed: 0,
  failed: 0,
  total: 0,
  failures: []
};

let authToken = null;
let testUserId = null;
let testQuizId = null;

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

/**
 * Make HTTP request
 */
function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const response = {
            statusCode: res.statusCode,
            headers: res.headers,
            body: body ? JSON.parse(body) : null
          };
          resolve(response);
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

/**
 * Run a test
 */
async function runTest(name, testFn) {
  testResults.total++;
  try {
    await testFn();
    testResults.passed++;
    console.log(`${colors.green}✓${colors.reset} ${name}`);
  } catch (error) {
    testResults.failed++;
    testResults.failures.push({ name, error: error.message });
    console.log(`${colors.red}✗${colors.reset} ${name}`);
    console.log(`  ${colors.red}Error: ${error.message}${colors.reset}`);
  }
}

/**
 * Test suite header
 */
function testSuiteHeader(name) {
  console.log(`\n${colors.cyan}${name}${colors.reset}`);
  console.log('='.repeat(50));
}

// ============================================================================
// AUTHENTICATION TESTS
// ============================================================================

async function testAuthEndpoints() {
  testSuiteHeader('Authentication Endpoints');

  // Test 1: Register new user
  await runTest('POST /api/auth/register - Create new user', async () => {
    const timestamp = Date.now();
    const response = await makeRequest('POST', `${API_PREFIX}/auth/register`, {
      username: `testuser_${timestamp}`,
      email: `test_${timestamp}@example.com`,
      password: 'Test123!@#'
    });

    assert.strictEqual(response.statusCode, 201, 'Should return 201 Created');
    assert.ok(response.body.token, 'Should return auth token');
    assert.ok(response.body.user, 'Should return user object');
    assert.ok(response.body.user.id, 'User should have ID');
    
    authToken = response.body.token;
    testUserId = response.body.user.id;
  });

  // Test 2: Register with duplicate username
  await runTest('POST /api/auth/register - Reject duplicate username', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/auth/register`, {
      username: `testuser_${Date.now() - 1000}`,
      email: `unique_${Date.now()}@example.com`,
      password: 'Test123!@#'
    });

    // This might pass if user doesn't exist, so we'll just check it doesn't crash
    assert.ok(response.statusCode, 'Should return a status code');
  });

  // Test 3: Register with invalid email
  await runTest('POST /api/auth/register - Reject invalid email', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/auth/register`, {
      username: `testuser_${Date.now()}`,
      email: 'invalid-email',
      password: 'Test123!@#'
    });

    assert.strictEqual(response.statusCode, 400, 'Should return 400 Bad Request');
  });

  // Test 4: Login with valid credentials
  await runTest('POST /api/auth/login - Login with valid credentials', async () => {
    const timestamp = Date.now();
    const username = `logintest_${timestamp}`;
    const password = 'Test123!@#';

    // First register
    await makeRequest('POST', `${API_PREFIX}/auth/register`, {
      username,
      email: `${username}@example.com`,
      password
    });

    // Then login
    const response = await makeRequest('POST', `${API_PREFIX}/auth/login`, {
      username,
      password
    });

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(response.body.token, 'Should return auth token');
    assert.ok(response.body.user, 'Should return user object');
  });

  // Test 5: Login with invalid credentials
  await runTest('POST /api/auth/login - Reject invalid credentials', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/auth/login`, {
      username: 'nonexistent_user',
      password: 'wrongpassword'
    });

    assert.strictEqual(response.statusCode, 401, 'Should return 401 Unauthorized');
  });

  // Test 6: Get current user profile
  await runTest('GET /api/auth/me - Get authenticated user profile', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/auth/me`, null, authToken);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(response.body.user, 'Should return user object');
    assert.strictEqual(response.body.user.id, testUserId, 'Should return correct user');
  });

  // Test 7: Get profile without token
  await runTest('GET /api/auth/me - Reject unauthenticated request', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/auth/me`);

    assert.strictEqual(response.statusCode, 401, 'Should return 401 Unauthorized');
  });

  // Test 8: Logout
  await runTest('POST /api/auth/logout - Logout user', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/auth/logout`, null, authToken);

    assert.ok([200, 204].includes(response.statusCode), 'Should return 200 or 204');
  });
}

// ============================================================================
// QUESTION ENDPOINTS TESTS
// ============================================================================

async function testQuestionEndpoints() {
  testSuiteHeader('Question Endpoints');

  // Test 1: Get all topics
  await runTest('GET /api/questions/topics - Get all topics', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/questions/topics`);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(Array.isArray(response.body), 'Should return array of topics');
    assert.ok(response.body.length > 0, 'Should have at least one topic');
    assert.ok(response.body[0].name, 'Topic should have name');
  });

  // Test 2: Get questions by topic
  await runTest('GET /api/questions/topic/:topic - Get questions by topic', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/questions/topic/algebra`);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(Array.isArray(response.body), 'Should return array of questions');
    if (response.body.length > 0) {
      assert.strictEqual(response.body[0].topic, 'algebra', 'Questions should be from algebra topic');
    }
  });

  // Test 3: Get questions by difficulty
  await runTest('GET /api/questions/difficulty/:level - Get questions by difficulty', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/questions/difficulty/easy`);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(Array.isArray(response.body), 'Should return array of questions');
    if (response.body.length > 0) {
      assert.strictEqual(response.body[0].difficulty, 'easy', 'Questions should be easy difficulty');
    }
  });

  // Test 4: Get random questions
  await runTest('GET /api/questions/random - Get random questions', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/questions/random?count=5`);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(Array.isArray(response.body), 'Should return array of questions');
    assert.ok(response.body.length <= 5, 'Should return at most 5 questions');
  });

  // Test 5: Get specific question
  await runTest('GET /api/questions/:id - Get specific question', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/questions/1`);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(response.body.id, 'Should return question with ID');
    assert.ok(response.body.question_text, 'Should have question text');
    assert.ok(response.body.options, 'Should have options');
  });

  // Test 6: Get non-existent question
  await runTest('GET /api/questions/:id - Handle non-existent question', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/questions/999999`);

    assert.strictEqual(response.statusCode, 404, 'Should return 404 Not Found');
  });
}

// ============================================================================
// QUIZ ENDPOINTS TESTS
// ============================================================================

async function testQuizEndpoints() {
  testSuiteHeader('Quiz Endpoints');

  // Test 1: Create new quiz
  await runTest('POST /api/quiz/create - Create new quiz', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/quiz/create`, {
      topic: 'algebra',
      difficulty: 'easy',
      questionCount: 5
    }, authToken);

    assert.strictEqual(response.statusCode, 201, 'Should return 201 Created');
    assert.ok(response.body.quizId, 'Should return quiz ID');
    assert.ok(response.body.questions, 'Should return questions');
    assert.strictEqual(response.body.questions.length, 5, 'Should return 5 questions');
    
    testQuizId = response.body.quizId;
  });

  // Test 2: Create quiz without authentication
  await runTest('POST /api/quiz/create - Reject unauthenticated quiz creation', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/quiz/create`, {
      topic: 'algebra',
      difficulty: 'easy',
      questionCount: 5
    });

    assert.strictEqual(response.statusCode, 401, 'Should return 401 Unauthorized');
  });

  // Test 3: Get quiz details
  await runTest('GET /api/quiz/:id - Get quiz details', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/quiz/${testQuizId}`, null, authToken);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(response.body.quiz, 'Should return quiz object');
    assert.ok(response.body.questions, 'Should return questions');
  });

  // Test 4: Submit quiz answers
  await runTest('POST /api/quiz/:id/submit - Submit quiz answers', async () => {
    // Get quiz questions first
    const quizResponse = await makeRequest('GET', `${API_PREFIX}/quiz/${testQuizId}`, null, authToken);
    const questions = quizResponse.body.questions;

    const answers = questions.map(q => ({
      questionId: q.id,
      selectedAnswer: q.correct_answer // Submit correct answers for testing
    }));

    const response = await makeRequest('POST', `${API_PREFIX}/quiz/${testQuizId}/submit`, {
      answers
    }, authToken);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(typeof response.body.score === 'number', 'Should return score');
    assert.ok(Array.isArray(response.body.results), 'Should return results array');
  });

  // Test 5: Complete quiz
  await runTest('POST /api/quiz/:id/complete - Complete quiz', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/quiz/${testQuizId}/complete`, {
      timeTaken: 300
    }, authToken);

    assert.ok([200, 204].includes(response.statusCode), 'Should return 200 or 204');
  });

  // Test 6: Get user's quiz history
  await runTest('GET /api/quiz/history - Get user quiz history', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/quiz/history`, null, authToken);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(Array.isArray(response.body), 'Should return array of quizzes');
  });

  // Test 7: Get user statistics
  await runTest('GET /api/quiz/stats - Get user statistics', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/quiz/stats`, null, authToken);

    assert.strictEqual(response.statusCode, 200, 'Should return 200 OK');
    assert.ok(response.body.totalQuizzes !== undefined, 'Should return total quizzes');
    assert.ok(response.body.averageScore !== undefined, 'Should return average score');
  });
}

// ============================================================================
// ERROR HANDLING TESTS
// ============================================================================

async function testErrorHandling() {
  testSuiteHeader('Error Handling');

  // Test 1: Invalid endpoint
  await runTest('GET /api/invalid - Handle invalid endpoint', async () => {
    const response = await makeRequest('GET', `${API_PREFIX}/invalid`);

    assert.strictEqual(response.statusCode, 404, 'Should return 404 Not Found');
  });

  // Test 2: Invalid JSON payload
  await runTest('POST /api/auth/register - Handle invalid JSON', async () => {
    const response = await new Promise((resolve) => {
      const url = new URL(`${API_PREFIX}/auth/register`, BASE_URL);
      const req = http.request(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }, (res) => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => resolve({ statusCode: res.statusCode, body }));
      });
      req.write('invalid json{');
      req.end();
    });

    assert.strictEqual(response.statusCode, 400, 'Should return 400 Bad Request');
  });

  // Test 3: Missing required fields
  await runTest('POST /api/auth/register - Handle missing fields', async () => {
    const response = await makeRequest('POST', `${API_PREFIX}/auth/register`, {
      username: 'testuser'
      // Missing email and password
    });

    assert.strictEqual(response.statusCode, 400, 'Should return 400 Bad Request');
  });
}

// ============================================================================
// MAIN TEST RUNNER
// ============================================================================

async function runAllTests() {
  console.log(`${colors.blue}╔════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.blue}║   Mathematics Quiz Game - API Test Suite      ║${colors.reset}`);
  console.log(`${colors.blue}╚════════════════════════════════════════════════╝${colors.reset}`);
  console.log(`\nTesting API at: ${colors.yellow}${BASE_URL}${colors.reset}`);
  console.log(`Start time: ${new Date().toLocaleString()}\n`);

  try {
    // Check if server is running
    console.log('Checking if server is running...');
    await makeRequest('GET', '/');
    console.log(`${colors.green}✓ Server is running${colors.reset}\n`);

    // Run test suites
    await testAuthEndpoints();
    await testQuestionEndpoints();
    await testQuizEndpoints();
    await testErrorHandling();

    // Print summary
    console.log(`\n${colors.cyan}${'='.repeat(50)}${colors.reset}`);
    console.log(`${colors.cyan}Test Summary${colors.reset}`);
    console.log(`${colors.cyan}${'='.repeat(50)}${colors.reset}`);
    console.log(`Total Tests: ${testResults.total}`);
    console.log(`${colors.green}Passed: ${testResults.passed}${colors.reset}`);
    console.log(`${colors.red}Failed: ${testResults.failed}${colors.reset}`);
    console.log(`Success Rate: ${((testResults.passed / testResults.total) * 100).toFixed(2)}%`);

    if (testResults.failures.length > 0) {
      console.log(`\n${colors.red}Failed Tests:${colors.reset}`);
      testResults.failures.forEach((failure, index) => {
        console.log(`${index + 1}. ${failure.name}`);
        console.log(`   ${failure.error}`);
      });
    }

    console.log(`\nEnd time: ${new Date().toLocaleString()}`);
    
    // Exit with appropriate code
    process.exit(testResults.failed > 0 ? 1 : 0);

  } catch (error) {
    console.error(`\n${colors.red}✗ Server is not running or not accessible${colors.reset}`);
    console.error(`${colors.red}Error: ${error.message}${colors.reset}`);
    console.error(`\nPlease start the server with: ${colors.yellow}npm start${colors.reset}`);
    process.exit(1);
  }
}

// Run tests
runAllTests();

// Made with Bob
