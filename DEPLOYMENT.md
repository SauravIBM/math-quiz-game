# 🚀 Deployment Guide - Mathematics Quiz Game

This comprehensive guide covers all deployment options for the Mathematics Quiz Game, from localhost development to production deployment on various platforms.

---

## 📋 Table of Contents

1. [Localhost Deployment](#localhost-deployment)
2. [Production Deployment Options](#production-deployment-options)
3. [Heroku Deployment](#heroku-deployment)
4. [Vercel/Netlify (Frontend)](#vercelnettlify-frontend)
5. [Railway/Render (Backend)](#railwayrender-backend)
6. [Docker Deployment](#docker-deployment)
7. [Environment Variables](#environment-variables)
8. [Database Migration](#database-migration)
9. [Security Considerations](#security-considerations)
10. [Performance Optimization](#performance-optimization)
11. [Monitoring & Logging](#monitoring--logging)
12. [Troubleshooting](#troubleshooting)

---

## 🏠 Localhost Deployment

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Git** (optional)

### Quick Setup

```bash
# 1. Navigate to project directory
cd math-quiz-game

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Edit .env file
# Set JWT_SECRET to a strong random string
# Example: JWT_SECRET=your-super-secret-key-change-this-in-production

# 5. Initialize database
npm run init-db

# 6. Start the server
npm start
```

### Development Mode

```bash
# Start with auto-reload on file changes
npm run dev
```

### Accessing the Application

- **URL**: http://localhost:3000
- **Default Port**: 3000 (configurable via PORT in .env)

### Windows-Specific Setup

If you encounter issues with `better-sqlite3` on Windows:

**Option 1: Install Build Tools**
```powershell
# Run as Administrator
npm install --global windows-build-tools
```

**Option 2: Install Visual Studio Build Tools**
1. Download from: https://visualstudio.microsoft.com/downloads/
2. Install "Desktop development with C++"
3. Restart terminal and run `npm install`

**Option 3: Use Chocolatey**
```powershell
choco install python visualstudio2019-workload-vctools
```

### Verifying Installation

```bash
# Check if server is running
curl http://localhost:3000/api/auth/me

# Run tests
node tests/test-api.js
```

---

## 🌐 Production Deployment Options

### Comparison Matrix

| Platform | Best For | Difficulty | Cost | Database |
|----------|----------|------------|------|----------|
| **Heroku** | Full-stack apps | Easy | Free tier available | PostgreSQL addon |
| **Vercel** | Frontend only | Very Easy | Free tier generous | External DB needed |
| **Netlify** | Frontend only | Very Easy | Free tier generous | External DB needed |
| **Railway** | Full-stack apps | Easy | Pay-as-you-go | PostgreSQL included |
| **Render** | Full-stack apps | Easy | Free tier available | PostgreSQL included |
| **DigitalOcean** | Full control | Medium | $5/month+ | Self-managed |
| **AWS** | Enterprise | Hard | Variable | RDS/DynamoDB |
| **Docker** | Any platform | Medium | Depends on host | Containerized |

---

## 🟣 Heroku Deployment

### Prerequisites

- Heroku account (free tier available)
- Heroku CLI installed

### Step 1: Install Heroku CLI

```bash
# macOS
brew tap heroku/brew && brew install heroku

# Windows
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 2: Login to Heroku

```bash
heroku login
```

### Step 3: Prepare Application

Create `Procfile` in project root:
```
web: node backend/server.js
```

Update `package.json` scripts:
```json
{
  "scripts": {
    "start": "node backend/server.js",
    "heroku-postbuild": "npm run init-db"
  }
}
```

### Step 4: Create Heroku App

```bash
# Create new app
heroku create your-math-quiz-app

# Or use existing app
heroku git:remote -a your-math-quiz-app
```

### Step 5: Configure Environment Variables

```bash
# Set JWT secret
heroku config:set JWT_SECRET=$(openssl rand -base64 32)

# Set Node environment
heroku config:set NODE_ENV=production

# Set port (optional, Heroku sets this automatically)
heroku config:set PORT=3000
```

### Step 6: Add PostgreSQL (Optional)

For production, consider PostgreSQL instead of SQLite:

```bash
# Add PostgreSQL addon
heroku addons:create heroku-postgresql:hobby-dev

# Get database URL
heroku config:get DATABASE_URL
```

Update `backend/config/database.js` to support PostgreSQL:
```javascript
const isProd = process.env.NODE_ENV === 'production';
const dbConfig = isProd && process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL }
  : { filename: './database/quiz.db' };
```

### Step 7: Deploy

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial deployment"

# Deploy to Heroku
git push heroku main

# Or if using master branch
git push heroku master
```

### Step 8: Open Application

```bash
heroku open
```

### Heroku Maintenance

```bash
# View logs
heroku logs --tail

# Restart app
heroku restart

# Run database migrations
heroku run npm run init-db

# Scale dynos
heroku ps:scale web=1
```

---

## ▲ Vercel/Netlify (Frontend)

For frontend-only deployment with separate backend.

### Vercel Deployment

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Configure Vercel

Create `vercel.json` in project root:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "frontend/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/frontend/$1"
    }
  ],
  "env": {
    "API_URL": "https://your-backend-api.com"
  }
}
```

#### Step 3: Deploy

```bash
# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Netlify Deployment

#### Step 1: Create `netlify.toml`

```toml
[build]
  publish = "frontend"
  command = "echo 'No build needed'"

[[redirects]]
  from = "/api/*"
  to = "https://your-backend-api.com/api/:splat"
  status = 200
  force = true

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
```

#### Step 2: Deploy via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

#### Step 3: Deploy via Git

1. Push code to GitHub
2. Connect repository in Netlify dashboard
3. Configure build settings
4. Deploy automatically on push

---

## 🚂 Railway/Render (Backend)

### Railway Deployment

#### Step 1: Install Railway CLI

```bash
npm install -g @railway/cli
```

#### Step 2: Login and Initialize

```bash
# Login
railway login

# Initialize project
railway init
```

#### Step 3: Add PostgreSQL

```bash
# Add PostgreSQL service
railway add postgresql
```

#### Step 4: Configure Environment

```bash
# Set environment variables
railway variables set JWT_SECRET=$(openssl rand -base64 32)
railway variables set NODE_ENV=production
```

#### Step 5: Deploy

```bash
# Deploy
railway up

# View logs
railway logs
```

### Render Deployment

#### Step 1: Create `render.yaml`

```yaml
services:
  - type: web
    name: math-quiz-backend
    env: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: JWT_SECRET
        generateValue: true
      - key: DATABASE_URL
        fromDatabase:
          name: math-quiz-db
          property: connectionString

databases:
  - name: math-quiz-db
    databaseName: mathquiz
    user: mathquiz
```

#### Step 2: Deploy via Dashboard

1. Go to https://render.com
2. Connect GitHub repository
3. Select "New Web Service"
4. Configure settings from `render.yaml`
5. Deploy

---

## 🐳 Docker Deployment

### Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Use Node.js LTS
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Create database directory
RUN mkdir -p /app/backend/database

# Initialize database
RUN npm run init-db

# Expose port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Start application
CMD ["npm", "start"]
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - JWT_SECRET=${JWT_SECRET}
      - DATABASE_URL=postgresql://postgres:password@db:5432/mathquiz
    volumes:
      - ./backend/database:/app/backend/database
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=mathquiz
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  postgres_data:
```

### Build and Run

```bash
# Build image
docker build -t math-quiz-game .

# Run container
docker run -p 3000:3000 \
  -e JWT_SECRET=your-secret-key \
  -e NODE_ENV=production \
  math-quiz-game

# Or use Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

### Docker Hub Deployment

```bash
# Tag image
docker tag math-quiz-game yourusername/math-quiz-game:latest

# Push to Docker Hub
docker push yourusername/math-quiz-game:latest

# Pull and run on any server
docker pull yourusername/math-quiz-game:latest
docker run -p 3000:3000 yourusername/math-quiz-game:latest
```

---

## 🔐 Environment Variables

### Required Variables

```bash
# JWT Secret (REQUIRED)
JWT_SECRET=your-super-secret-key-min-32-chars

# Node Environment
NODE_ENV=production

# Server Port
PORT=3000

# Database URL (if using PostgreSQL)
DATABASE_URL=postgresql://user:password@host:5432/database

# CORS Origin (for production)
CORS_ORIGIN=https://yourdomain.com
```

### Optional Variables

```bash
# Session Secret
SESSION_SECRET=another-secret-key

# Database Path (SQLite)
DB_PATH=./backend/database/quiz.db

# Log Level
LOG_LEVEL=info

# Rate Limiting
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

# Email Configuration (future)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-password
```

### Generating Secure Secrets

```bash
# Generate random secret (32 bytes)
openssl rand -base64 32

# Or using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Or using Python
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

---

## 💾 Database Migration

### SQLite to PostgreSQL Migration

#### Step 1: Export SQLite Data

```bash
# Install sqlite3 command-line tool
# Export schema
sqlite3 backend/database/quiz.db .schema > schema.sql

# Export data
sqlite3 backend/database/quiz.db .dump > data.sql
```

#### Step 2: Convert to PostgreSQL

Create `migrate.js`:

```javascript
const sqlite3 = require('better-sqlite3');
const { Pool } = require('pg');

async function migrate() {
  const sqliteDb = new sqlite3('./backend/database/quiz.db');
  const pgPool = new Pool({
    connectionString: process.env.DATABASE_URL
  });

  // Get all tables
  const tables = sqliteDb.prepare(`
    SELECT name FROM sqlite_master 
    WHERE type='table' AND name NOT LIKE 'sqlite_%'
  `).all();

  for (const table of tables) {
    console.log(`Migrating table: ${table.name}`);
    
    // Get data from SQLite
    const rows = sqliteDb.prepare(`SELECT * FROM ${table.name}`).all();
    
    // Insert into PostgreSQL
    for (const row of rows) {
      const columns = Object.keys(row).join(', ');
      const values = Object.values(row);
      const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');
      
      await pgPool.query(
        `INSERT INTO ${table.name} (${columns}) VALUES (${placeholders})`,
        values
      );
    }
  }

  console.log('Migration complete!');
  await pgPool.end();
}

migrate().catch(console.error);
```

#### Step 3: Run Migration

```bash
npm install pg
node migrate.js
```

### Database Backup

```bash
# SQLite backup
cp backend/database/quiz.db backend/database/quiz.db.backup

# PostgreSQL backup
pg_dump $DATABASE_URL > backup.sql

# Restore PostgreSQL
psql $DATABASE_URL < backup.sql
```

---

## 🔒 Security Considerations

### Production Checklist

- [ ] **HTTPS Only** - Use SSL/TLS certificates
- [ ] **Strong JWT Secret** - Minimum 32 characters, random
- [ ] **Environment Variables** - Never commit secrets to git
- [ ] **CORS Configuration** - Restrict to specific domains
- [ ] **Rate Limiting** - Prevent abuse and DDoS
- [ ] **Input Validation** - Sanitize all user inputs
- [ ] **SQL Injection Prevention** - Use parameterized queries
- [ ] **XSS Protection** - Escape output, use CSP headers
- [ ] **CSRF Protection** - Implement CSRF tokens
- [ ] **Security Headers** - Use helmet.js
- [ ] **Database Backups** - Regular automated backups
- [ ] **Error Handling** - Don't leak sensitive information
- [ ] **Logging** - Monitor suspicious activities
- [ ] **Dependencies** - Keep packages updated

### Implementing Security Headers

Install helmet:
```bash
npm install helmet
```

Update `backend/server.js`:
```javascript
const helmet = require('helmet');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "https://cdn.jsdelivr.net"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  }
}));
```

### Rate Limiting

Install express-rate-limit:
```bash
npm install express-rate-limit
```

Implement rate limiting:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

app.use('/api/', limiter);
```

---

## ⚡ Performance Optimization

### Backend Optimization

#### 1. Enable Compression

```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

#### 2. Caching Strategy

```javascript
// Cache static assets
app.use(express.static('frontend', {
  maxAge: '1d',
  etag: true
}));

// API response caching
const cache = new Map();

app.get('/api/questions/topics', (req, res) => {
  const cacheKey = 'topics';
  if (cache.has(cacheKey)) {
    return res.json(cache.get(cacheKey));
  }
  
  const topics = getTopics();
  cache.set(cacheKey, topics);
  res.json(topics);
});
```

#### 3. Database Optimization

```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_questions_topic ON questions(topic);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);
CREATE INDEX idx_quiz_sessions_user ON quiz_sessions(user_id);
CREATE INDEX idx_user_progress_user ON user_progress(user_id);

-- Analyze query performance
EXPLAIN QUERY PLAN SELECT * FROM questions WHERE topic = 'Algebra';
```

### Frontend Optimization

#### 1. Minify Assets

```bash
# Install minification tools
npm install -g terser csso-cli html-minifier

# Minify JavaScript
terser frontend/js/api.js -o frontend/js/api.min.js

# Minify CSS
csso frontend/css/main.css -o frontend/css/main.min.css

# Minify HTML
html-minifier --collapse-whitespace --remove-comments \
  frontend/index.html -o frontend/index.min.html
```

#### 2. Lazy Loading

```javascript
// Load MathJax only when needed
function loadMathJax() {
  if (!window.MathJax) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
    document.head.appendChild(script);
  }
}
```

#### 3. Image Optimization

```bash
# Install image optimization tools
npm install -g imagemin-cli

# Optimize images
imagemin frontend/images/* --out-dir=frontend/images/optimized
```

### CDN Configuration

Use CDN for static assets:

```html
<!-- Use CDN for libraries -->
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
```

---

## 📊 Monitoring & Logging

### Application Monitoring

#### 1. Install Winston for Logging

```bash
npm install winston
```

Create `backend/utils/logger.js`:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

module.exports = logger;
```

#### 2. Use Logger in Application

```javascript
const logger = require('./utils/logger');

// Log requests
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.url}`);
  next();
});

// Log errors
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});
```

### Performance Monitoring

#### Using PM2 (Process Manager)

```bash
# Install PM2
npm install -g pm2

# Start application
pm2 start backend/server.js --name math-quiz

# Monitor
pm2 monit

# View logs
pm2 logs

# Restart
pm2 restart math-quiz

# Stop
pm2 stop math-quiz

# Startup script
pm2 startup
pm2 save
```

#### PM2 Ecosystem File

Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'math-quiz-game',
    script: './backend/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true
  }]
};
```

Start with ecosystem:
```bash
pm2 start ecosystem.config.js
```

### Health Checks

Add health check endpoint in `backend/server.js`:
```javascript
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});
```

### External Monitoring Services

- **New Relic** - Application performance monitoring
- **Datadog** - Infrastructure and application monitoring
- **Sentry** - Error tracking and monitoring
- **LogRocket** - Frontend monitoring and session replay
- **UptimeRobot** - Uptime monitoring (free tier available)

---

## 🔧 Troubleshooting

### Common Issues

#### Issue 1: Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

#### Issue 2: Database Locked

```bash
# SQLite database locked
# Solution: Close all connections and restart

# Check for lock file
ls backend/database/*.db-*

# Remove lock files (if safe)
rm backend/database/*.db-shm
rm backend/database/*.db-wal
```

#### Issue 3: Module Not Found

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

#### Issue 4: CORS Errors

Update `backend/server.js`:
```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
```

#### Issue 5: JWT Token Errors

```bash
# Ensure JWT_SECRET is set
echo $JWT_SECRET

# Generate new secret if needed
export JWT_SECRET=$(openssl rand -base64 32)
```

### Debug Mode

Enable debug logging:
```bash
# Set debug environment variable
DEBUG=* npm start

# Or specific modules
DEBUG=express:* npm start
```

### Performance Issues

```bash
# Profile Node.js application
node --prof backend/server.js

# Generate report
node --prof-process isolate-*.log > profile.txt

# Analyze memory usage
node --inspect backend/server.js
# Open chrome://inspect in Chrome
```

---

## 📚 Additional Resources

### Documentation
- [Node.js Deployment Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
- [Express Production Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)
- [Heroku Node.js Guide](https://devcenter.heroku.com/articles/getting-started-with-nodejs)
- [Docker Documentation](https://docs.docker.com/)

### Tools
- [PM2 Documentation](https://pm2.keymetrics.io/)
- [Nginx Configuration](https://nginx.org/en/docs/)
- [Let's Encrypt SSL](https://letsencrypt.org/)

---

## ✅ Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] Security headers implemented
- [ ] Rate limiting configured
- [ ] Error handling tested
- [ ] Logging configured
- [ ] Backup strategy in place

### Deployment
- [ ] Deploy to staging first
- [ ] Run smoke tests
- [ ] Check logs for errors
- [ ] Verify database connections
- [ ] Test all API endpoints
- [ ] Test frontend functionality
- [ ] Check performance metrics

### Post-Deployment
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Verify backups working
- [ ] Test rollback procedure
- [ ] Update documentation
- [ ] Notify team/users

---

## 🎉 Conclusion

This guide covers comprehensive deployment options for the Mathematics Quiz Game. Choose the deployment method that best fits your needs:

- **Localhost**: Development and testing
- **Heroku**: Quick full-stack deployment
- **Vercel/Netlify**: Frontend-focused deployment
- **Railway/Render**: Modern full-stack platforms
- **Docker**: Containerized deployment anywhere

For questions or issues, refer to the [main README](README.md) or open an issue on GitHub.

**Happy Deploying! 🚀**