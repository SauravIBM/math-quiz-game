#!/usr/bin/env node

/**
 * Mathematics Quiz Game - Startup Script
 * 
 * This script automates the setup and startup process:
 * - Checks Node.js installation
 * - Installs dependencies if needed
 * - Initializes the database
 * - Starts the backend server
 * - Opens the frontend in the default browser
 */

const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');

// Configuration
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = `http://localhost:${PORT}`;
const CHECK_INTERVAL = 500; // ms
const MAX_CHECKS = 20; // 10 seconds total

// Color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

/**
 * Print colored message
 */
function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Print section header
 */
function header(message) {
  console.log('');
  log('='.repeat(60), 'cyan');
  log(message, 'bright');
  log('='.repeat(60), 'cyan');
  console.log('');
}

/**
 * Check if Node.js is installed and meets minimum version
 */
function checkNodeVersion() {
  return new Promise((resolve, reject) => {
    const version = process.version;
    const major = parseInt(version.split('.')[0].substring(1));
    
    if (major < 14) {
      reject(new Error(`Node.js version ${version} is too old. Please install Node.js 14 or higher.`));
    } else {
      log(`✓ Node.js ${version} detected`, 'green');
      resolve();
    }
  });
}

/**
 * Check if package.json exists
 */
function checkPackageJson() {
  return new Promise((resolve, reject) => {
    if (fs.existsSync('package.json')) {
      log('✓ package.json found', 'green');
      resolve();
    } else {
      reject(new Error('package.json not found. Are you in the correct directory?'));
    }
  });
}

/**
 * Check if node_modules exists
 */
function checkNodeModules() {
  return fs.existsSync('node_modules');
}

/**
 * Install dependencies
 */
function installDependencies() {
  return new Promise((resolve, reject) => {
    log('Installing dependencies...', 'yellow');
    log('This may take a few minutes...', 'yellow');
    
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const install = spawn(npm, ['install'], {
      stdio: 'inherit',
      shell: true
    });

    install.on('close', (code) => {
      if (code === 0) {
        log('✓ Dependencies installed successfully', 'green');
        resolve();
      } else {
        reject(new Error(`npm install failed with code ${code}`));
      }
    });

    install.on('error', (err) => {
      reject(new Error(`Failed to run npm install: ${err.message}`));
    });
  });
}

/**
 * Check if .env file exists
 */
function checkEnvFile() {
  if (!fs.existsSync('.env')) {
    log('⚠ .env file not found', 'yellow');
    
    if (fs.existsSync('.env.example')) {
      log('Creating .env from .env.example...', 'yellow');
      fs.copyFileSync('.env.example', '.env');
      log('✓ .env file created', 'green');
      log('You may want to customize the settings in .env', 'cyan');
    } else {
      log('⚠ .env.example not found. Using default configuration.', 'yellow');
    }
  } else {
    log('✓ .env file found', 'green');
  }
}

/**
 * Initialize database
 */
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    log('Initializing database...', 'yellow');
    
    const node = process.platform === 'win32' ? 'node.exe' : 'node';
    const init = spawn(node, ['backend/database/init.js'], {
      stdio: 'inherit',
      shell: true
    });

    init.on('close', (code) => {
      if (code === 0) {
        log('✓ Database initialized successfully', 'green');
        resolve();
      } else {
        // Database might already be initialized, which is okay
        log('⚠ Database initialization returned code ' + code, 'yellow');
        log('This is okay if the database already exists', 'yellow');
        resolve();
      }
    });

    init.on('error', (err) => {
      reject(new Error(`Failed to initialize database: ${err.message}`));
    });
  });
}

/**
 * Start the backend server
 */
function startServer() {
  return new Promise((resolve, reject) => {
    log('Starting backend server...', 'yellow');
    
    const node = process.platform === 'win32' ? 'node.exe' : 'node';
    const server = spawn(node, ['backend/server.js'], {
      stdio: 'inherit',
      shell: true,
      detached: false
    });

    server.on('error', (err) => {
      reject(new Error(`Failed to start server: ${err.message}`));
    });

    // Give the server a moment to start
    setTimeout(() => {
      resolve(server);
    }, 2000);
  });
}

/**
 * Check if server is responding
 */
function checkServer() {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${PORT}`, (res) => {
      resolve(res.statusCode === 200);
    });

    req.on('error', () => {
      resolve(false);
    });

    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

/**
 * Wait for server to be ready
 */
async function waitForServer() {
  log('Waiting for server to be ready...', 'yellow');
  
  for (let i = 0; i < MAX_CHECKS; i++) {
    const isReady = await checkServer();
    
    if (isReady) {
      log('✓ Server is ready!', 'green');
      return true;
    }
    
    await new Promise(resolve => setTimeout(resolve, CHECK_INTERVAL));
  }
  
  return false;
}

/**
 * Open browser
 */
function openBrowser() {
  return new Promise((resolve) => {
    log(`Opening browser at ${FRONTEND_URL}...`, 'yellow');
    
    let command;
    switch (process.platform) {
      case 'darwin':
        command = `open ${FRONTEND_URL}`;
        break;
      case 'win32':
        command = `start ${FRONTEND_URL}`;
        break;
      default:
        command = `xdg-open ${FRONTEND_URL}`;
    }

    exec(command, (error) => {
      if (error) {
        log('⚠ Could not open browser automatically', 'yellow');
        log(`Please open your browser and navigate to: ${FRONTEND_URL}`, 'cyan');
      } else {
        log('✓ Browser opened', 'green');
      }
      resolve();
    });
  });
}

/**
 * Print success message
 */
function printSuccess() {
  console.log('');
  log('╔════════════════════════════════════════════════════════════╗', 'green');
  log('║                                                            ║', 'green');
  log('║          Mathematics Quiz Game is now running!            ║', 'green');
  log('║                                                            ║', 'green');
  log('╚════════════════════════════════════════════════════════════╝', 'green');
  console.log('');
  log(`Frontend: ${FRONTEND_URL}`, 'cyan');
  log(`Backend API: http://localhost:${PORT}/api`, 'cyan');
  console.log('');
  log('Press Ctrl+C to stop the server', 'yellow');
  console.log('');
}

/**
 * Handle cleanup on exit
 */
function setupCleanup(serverProcess) {
  const cleanup = () => {
    log('\nShutting down server...', 'yellow');
    
    if (serverProcess) {
      serverProcess.kill();
    }
    
    process.exit(0);
  };

  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);
  process.on('exit', cleanup);
}

/**
 * Main startup function
 */
async function main() {
  try {
    // Print banner
    console.log('');
    log('╔════════════════════════════════════════════════════════════╗', 'blue');
    log('║                                                            ║', 'blue');
    log('║           Mathematics Quiz Game - Startup Script          ║', 'blue');
    log('║                                                            ║', 'blue');
    log('╚════════════════════════════════════════════════════════════╝', 'blue');
    console.log('');

    // Step 1: Check Node.js
    header('Step 1: Checking Node.js Installation');
    await checkNodeVersion();

    // Step 2: Check package.json
    header('Step 2: Checking Project Files');
    await checkPackageJson();

    // Step 3: Install dependencies if needed
    header('Step 3: Checking Dependencies');
    if (!checkNodeModules()) {
      log('⚠ node_modules not found', 'yellow');
      await installDependencies();
    } else {
      log('✓ Dependencies already installed', 'green');
    }

    // Step 4: Check .env file
    header('Step 4: Checking Configuration');
    checkEnvFile();

    // Step 5: Initialize database
    header('Step 5: Initializing Database');
    await initializeDatabase();

    // Step 6: Start server
    header('Step 6: Starting Server');
    const serverProcess = await startServer();
    setupCleanup(serverProcess);

    // Step 7: Wait for server to be ready
    header('Step 7: Verifying Server Status');
    const isReady = await waitForServer();
    
    if (!isReady) {
      throw new Error('Server failed to start within the expected time');
    }

    // Step 8: Open browser
    header('Step 8: Opening Browser');
    await openBrowser();

    // Print success message
    printSuccess();

    // Keep the process running
    await new Promise(() => {});

  } catch (error) {
    console.log('');
    log('╔════════════════════════════════════════════════════════════╗', 'red');
    log('║                                                            ║', 'red');
    log('║                    Startup Failed!                         ║', 'red');
    log('║                                                            ║', 'red');
    log('╚════════════════════════════════════════════════════════════╝', 'red');
    console.log('');
    log(`Error: ${error.message}`, 'red');
    console.log('');
    log('Troubleshooting:', 'yellow');
    log('1. Make sure Node.js 14+ is installed', 'cyan');
    log('2. Make sure you are in the project root directory', 'cyan');
    log('3. Check if port 3000 is already in use', 'cyan');
    log('4. Try running: npm install', 'cyan');
    log('5. Check the logs above for more details', 'cyan');
    console.log('');
    process.exit(1);
  }
}

// Run the startup script
main();

// Made with Bob
