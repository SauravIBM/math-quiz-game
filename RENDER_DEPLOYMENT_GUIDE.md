# Render.com Deployment Guide - Mathematics Quiz Game

**Platform**: Render.com (Free Tier)  
**Project**: Mathematics Quiz Game  
**Deployment Type**: Node.js + SQLite Web Service

---

## 🎯 Why Render.com?

✅ **Free tier with 750 hours/month**  
✅ **Native Node.js and SQLite support**  
✅ **Persistent disk for database**  
✅ **Automatic HTTPS**  
✅ **No credit card required**  
✅ **Easy Git-based deployment**  
✅ **IBM policy compliant for educational projects**

---

## 📋 Prerequisites

Before starting, ensure you have:

- [ ] GitHub account with this project repository
- [ ] Render.com account (free - sign up at https://render.com)
- [ ] Project pushed to GitHub
- [ ] `.env` file configured locally (for reference)

---

## 🚀 Step-by-Step Deployment

### Step 1: Prepare Your Repository

1. **Ensure `.gitignore` is configured**
   ```bash
   # Check that these are in .gitignore
   node_modules/
   .env
   backend/database/quiz_game.db
   *.log
   ```

2. **Commit and push all changes**
   ```bash
   git add .
   git commit -m "Prepare for Render deployment"
   git push origin main
   ```

3. **Verify package.json scripts**
   ```json
   {
     "scripts": {
       "start": "node backend/server.js",
       "init-db": "node backend/database/init.js"
     }
   }
   ```

---

### Step 2: Create Render Account

1. Go to https://render.com
2. Click **"Get Started"**
3. Sign up with GitHub (recommended) or email
4. Verify your email address
5. Complete profile setup

---

### Step 3: Create New Web Service

1. **From Render Dashboard:**
   - Click **"New +"** button
   - Select **"Web Service"**

2. **Connect Repository:**
   - Click **"Connect account"** (if first time)
   - Authorize Render to access GitHub
   - Select your repository: `math-quiz-game`
   - Click **"Connect"**

3. **Configure Service:**

   **Basic Settings:**
   - **Name**: `math-quiz-game` (or your preferred name)
   - **Region**: Choose closest to your users
   - **Branch**: `main` (or your default branch)
   - **Root Directory**: Leave blank (uses repository root)

   **Build & Deploy:**
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run init-db`
   - **Start Command**: `npm start`

   **Instance Type:**
   - Select **"Free"** (750 hours/month)

---

### Step 4: Configure Environment Variables

1. **Scroll to "Environment Variables" section**

2. **Add the following variables:**

   | Key | Value | Notes |
   |-----|-------|-------|
   | `NODE_ENV` | `production` | Sets production mode |
   | `PORT` | `3000` | Render will override this |
   | `JWT_SECRET` | `your-super-secret-jwt-key-min-32-chars` | **IMPORTANT: Use strong random string** |
   | `SESSION_SECRET` | `your-session-secret-key-min-32-chars` | **IMPORTANT: Use strong random string** |
   | `DB_PATH` | `/opt/render/project/src/backend/database/quiz_game.db` | Database location |

3. **Generate Strong Secrets:**
   ```bash
   # On your local machine, generate random strings:
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. **Click "Add Environment Variable"** for each entry

---

### Step 5: Add Persistent Disk (CRITICAL for SQLite)

1. **Scroll to "Disks" section**
2. **Click "Add Disk"**
3. **Configure:**
   - **Name**: `database-storage`
   - **Mount Path**: `/opt/render/project/src/backend/database`
   - **Size**: `1 GB` (free tier allows up to 1GB)
4. **Click "Save"**

⚠️ **IMPORTANT**: Without persistent disk, your database will be reset on every deployment!

---

### Step 6: Deploy

1. **Review all settings**
2. **Click "Create Web Service"**
3. **Wait for deployment** (5-10 minutes first time)

**Deployment Process:**
```
→ Cloning repository...
→ Installing dependencies (npm install)...
→ Initializing database (npm run init-db)...
→ Starting server (npm start)...
→ Service live! ✅
```

---

### Step 7: Verify Deployment

1. **Check deployment logs:**
   - Click on your service
   - Go to "Logs" tab
   - Look for: `Server running on port 3000`

2. **Test your application:**
   - Copy the Render URL (e.g., `https://math-quiz-game.onrender.com`)
   - Open in browser
   - You should see the landing page

3. **Test functionality:**
   - Register a new account
   - Login
   - Take a quiz
   - Check leaderboard

---

## 🔧 Post-Deployment Configuration

### Update Frontend API URLs

If your frontend has hardcoded API URLs, update them:

**In `frontend/js/api.js`:**
```javascript
// Change from:
const API_BASE_URL = 'http://localhost:3000/api';

// To:
const API_BASE_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000/api'
  : 'https://math-quiz-game.onrender.com/api';
```

**Commit and push:**
```bash
git add frontend/js/api.js
git commit -m "Update API URL for production"
git push origin main
```

Render will automatically redeploy.

---

## ⚙️ Advanced Configuration

### Custom Domain (Optional)

1. Go to **"Settings"** tab
2. Scroll to **"Custom Domains"**
3. Click **"Add Custom Domain"**
4. Follow DNS configuration instructions

### Auto-Deploy Settings

- **Auto-Deploy**: Enabled by default
- Every push to `main` branch triggers deployment
- Disable in Settings if you want manual deploys

### Health Check Endpoint

Add to your Express server:

```javascript
// In backend/server.js
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date() });
});
```

Configure in Render:
- **Health Check Path**: `/health`

---

## 🐛 Troubleshooting

### Issue 1: Database Not Persisting

**Symptom**: Data disappears after redeployment

**Solution**:
- Verify persistent disk is attached
- Check mount path: `/opt/render/project/src/backend/database`
- Ensure `DB_PATH` environment variable is correct

### Issue 2: Cold Starts (Slow First Load)

**Symptom**: First request takes 30+ seconds

**Cause**: Free tier services sleep after 15 minutes of inactivity

**Solutions**:
1. **Use UptimeRobot** (free service):
   - Sign up at https://uptimerobot.com
   - Add your Render URL
   - Set check interval to 5 minutes
   - Keeps service awake

2. **Accept cold starts** (recommended for free tier)
   - Add loading message on frontend
   - Inform users of initial delay

### Issue 3: Build Fails

**Common Causes**:
- Missing dependencies in `package.json`
- Incorrect build command
- Node version mismatch

**Solution**:
```bash
# Specify Node version in package.json
{
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### Issue 4: Environment Variables Not Working

**Solution**:
- Check spelling and case sensitivity
- Restart service after adding variables
- Verify in Render dashboard under "Environment"

### Issue 5: Database Initialization Fails

**Solution**:
```bash
# Update build command to handle errors:
npm install && npm run init-db || echo "DB already initialized"
```

---

## 📊 Monitoring & Maintenance

### View Logs

1. Go to your service dashboard
2. Click **"Logs"** tab
3. View real-time logs
4. Filter by severity (Info, Warning, Error)

### Monitor Usage

1. Go to **"Metrics"** tab
2. Check:
   - CPU usage
   - Memory usage
   - Request count
   - Response times

### Free Tier Limits

| Resource | Limit | Notes |
|----------|-------|-------|
| **Hours** | 750/month | Service sleeps after 15 min inactivity |
| **RAM** | 512 MB | Sufficient for this app |
| **Disk** | 1 GB | Enough for SQLite database |
| **Bandwidth** | 100 GB/month | Monitor if high traffic |
| **Build Minutes** | 500/month | Plenty for this project |

---

## 🔒 Security Checklist

After deployment, verify:

- [ ] HTTPS is enabled (automatic on Render)
- [ ] Strong JWT_SECRET configured (32+ characters)
- [ ] Strong SESSION_SECRET configured (32+ characters)
- [ ] No secrets in repository
- [ ] `.env` file in `.gitignore`
- [ ] Database file in `.gitignore`
- [ ] CORS configured properly
- [ ] Rate limiting enabled (if implemented)

---

## 🔄 Updating Your Application

### Automatic Updates (Recommended)

1. Make changes locally
2. Test thoroughly
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Your update message"
   git push origin main
   ```
4. Render automatically deploys (2-5 minutes)

### Manual Deploy

1. Go to Render dashboard
2. Click your service
3. Click **"Manual Deploy"**
4. Select branch
5. Click **"Deploy"**

---

## 💰 Upgrading to Paid Tier

If you need better performance:

### Starter Plan ($7/month)
- No cold starts
- Always-on service
- Better performance
- Priority support

**To Upgrade:**
1. Go to service **"Settings"**
2. Scroll to **"Instance Type"**
3. Select **"Starter"**
4. Add payment method
5. Confirm upgrade

---

## 📱 Mobile Access

Your app is automatically mobile-responsive:
- Access from any device
- Same URL works everywhere
- Responsive design adapts to screen size

---

## 🌐 Sharing Your Application

**Your Live URL:**
```
https://math-quiz-game.onrender.com
```

**Share with:**
- Friends and family
- Portfolio viewers
- Potential employers
- Educational institutions

**Add to:**
- Resume/CV
- LinkedIn profile
- GitHub README
- Portfolio website

---

## 📋 Deployment Checklist

Before going live:

- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] Persistent disk attached
- [ ] Database initialized successfully
- [ ] HTTPS working
- [ ] Registration/login working
- [ ] Quiz functionality working
- [ ] Leaderboard displaying
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Privacy policy added (recommended)
- [ ] Terms of service added (recommended)

---

## 🎓 IBM Compliance Notes

For IBM employees/contractors:

- [ ] Project is personal/educational
- [ ] No IBM proprietary code
- [ ] No IBM confidential data
- [ ] No IBM branding used
- [ ] Developed on personal time
- [ ] Using personal resources
- [ ] Clear disclaimer added
- [ ] Manager informed (if required)

**Recommended Disclaimer:**

Add to your landing page:
```html
<footer>
  <p>
    This is a personal educational project and is not affiliated with, 
    endorsed by, or connected to IBM Corporation in any way.
  </p>
</footer>
```

---

## 📞 Support Resources

### Render Support
- Documentation: https://render.com/docs
- Community: https://community.render.com
- Status: https://status.render.com

### Project Support
- GitHub Issues: Your repository issues page
- Documentation: See `docs/` folder
- Email: Your contact email

---

## 🎉 Success!

Your Mathematics Quiz Game is now live and accessible worldwide!

**Next Steps:**
1. Share your URL with others
2. Monitor usage and performance
3. Gather feedback
4. Plan future enhancements
5. Add to your portfolio

**Congratulations on your deployment!** 🚀

---

**Document Version**: 1.0  
**Last Updated**: May 18, 2026  
**Platform**: Render.com Free Tier  
**Status**: Production Ready