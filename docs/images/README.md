# 📸 Visual Assets Guide

This directory is designated for screenshots, images, and other visual assets used in the project documentation.

---

## 📁 Directory Structure

```
docs/images/
├── README.md              # This file
├── dashboard.png          # Dashboard screenshot
├── quiz-interface.png     # Quiz interface screenshot
├── results.png            # Results page screenshot
├── leaderboard.png        # Leaderboard screenshot
├── login.png              # Login page screenshot
├── register.png           # Registration page screenshot
├── architecture/          # Architecture diagrams
├── screenshots/           # Additional screenshots
└── icons/                 # Icons and logos
```

---

## 🎯 Required Screenshots

To complete the documentation, please add the following screenshots:

### 1. Dashboard Screenshot (`dashboard.png`)
**What to capture:**
- User dashboard showing statistics
- Progress charts and graphs
- Topic mastery indicators
- Recent quiz history
- Achievement badges

**Recommended size:** 1920x1080 or 1280x720  
**Format:** PNG (preferred) or JPG  
**File size:** < 500KB (optimize if needed)

**How to capture:**
1. Log in to the application
2. Navigate to the dashboard
3. Take a full-page screenshot
4. Crop to show main content area
5. Save as `dashboard.png`

---

### 2. Quiz Interface Screenshot (`quiz-interface.png`)
**What to capture:**
- Active quiz with a question displayed
- Multiple choice options
- Timer (if enabled)
- Progress indicator
- Navigation buttons
- Mathematical notation (if applicable)

**Recommended size:** 1920x1080 or 1280x720  
**Format:** PNG (preferred)  
**File size:** < 500KB

**How to capture:**
1. Start a quiz
2. Navigate to a question with good visual elements
3. Capture the quiz interface
4. Save as `quiz-interface.png`

---

### 3. Results Page Screenshot (`results.png`)
**What to capture:**
- Quiz completion screen
- Score display
- Correct/incorrect breakdown
- Time taken
- Performance metrics
- Detailed answer review

**Recommended size:** 1920x1080 or 1280x720  
**Format:** PNG (preferred)  
**File size:** < 500KB

**How to capture:**
1. Complete a quiz
2. View the results page
3. Capture the full results display
4. Save as `results.png`

---

### 4. Leaderboard Screenshot (`leaderboard.png`)
**What to capture:**
- Leaderboard rankings
- User positions
- Scores and statistics
- Topic filters (if visible)
- User avatars/names

**Recommended size:** 1920x1080 or 1280x720  
**Format:** PNG (preferred)  
**File size:** < 500KB

**How to capture:**
1. Navigate to leaderboard page
2. Ensure some data is visible
3. Capture the leaderboard
4. Save as `leaderboard.png`

---

## 📱 Optional Screenshots

### Mobile Views
Create a `mobile/` subdirectory for mobile screenshots:
- `mobile/dashboard-mobile.png`
- `mobile/quiz-mobile.png`
- `mobile/results-mobile.png`

**Recommended size:** 375x667 (iPhone) or 360x640 (Android)

### Additional Pages
- `login.png` - Login page
- `register.png` - Registration page
- `profile.png` - User profile page
- `settings.png` - Settings page

---

## 🎨 Image Guidelines

### Quality Standards

1. **Resolution**
   - Minimum: 1280x720
   - Recommended: 1920x1080
   - Maximum: 2560x1440

2. **File Format**
   - Primary: PNG (for UI screenshots)
   - Alternative: JPG (for photos)
   - Avoid: BMP, TIFF (too large)

3. **File Size**
   - Target: < 500KB per image
   - Maximum: 1MB per image
   - Use compression tools if needed

4. **Naming Convention**
   - Use lowercase
   - Use hyphens for spaces
   - Be descriptive
   - Examples: `quiz-interface.png`, `user-dashboard.png`

### Content Guidelines

1. **Privacy**
   - Remove or blur personal information
   - Use test accounts for screenshots
   - Don't include real user data

2. **Clarity**
   - Ensure text is readable
   - Avoid blurry images
   - Use good lighting/contrast
   - Capture at actual size (no scaling)

3. **Consistency**
   - Use same browser/device for all screenshots
   - Maintain consistent zoom level
   - Use same theme/settings
   - Capture at same time of day (for consistency)

---

## 🛠️ Tools for Screenshots

### Desktop Tools

**Windows:**
- Snipping Tool (built-in)
- Snip & Sketch (Windows 10+)
- ShareX (free, advanced)
- Greenshot (free, open-source)

**macOS:**
- Screenshot app (Cmd+Shift+5)
- Grab (built-in)
- Skitch (free)

**Linux:**
- GNOME Screenshot
- Flameshot (recommended)
- Shutter
- Spectacle (KDE)

### Browser Extensions

- Awesome Screenshot
- Nimbus Screenshot
- Full Page Screen Capture
- Fireshot

### Mobile Tools

**iOS:**
- Built-in screenshot (Power + Volume Up)
- Markup for editing

**Android:**
- Built-in screenshot (Power + Volume Down)
- Google Photos for editing

---

## 🖼️ Image Optimization

### Compression Tools

**Online:**
- TinyPNG (https://tinypng.com/)
- Squoosh (https://squoosh.app/)
- Compressor.io (https://compressor.io/)

**Command Line:**
```bash
# Install ImageMagick
# macOS: brew install imagemagick
# Ubuntu: sudo apt-get install imagemagick

# Optimize PNG
convert input.png -quality 85 -strip output.png

# Resize image
convert input.png -resize 1920x1080 output.png

# Batch optimize all PNGs
for file in *.png; do convert "$file" -quality 85 -strip "optimized-$file"; done
```

**Node.js:**
```bash
# Install sharp
npm install sharp

# Optimize images
node -e "
const sharp = require('sharp');
sharp('input.png')
  .resize(1920, 1080, { fit: 'inside' })
  .png({ quality: 85 })
  .toFile('output.png');
"
```

---

## 📐 Architecture Diagrams

For technical documentation, create architecture diagrams in `architecture/` subdirectory:

### Recommended Tools

1. **Draw.io** (https://app.diagrams.net/)
   - Free, web-based
   - Export as PNG/SVG
   - Great for system diagrams

2. **Lucidchart** (https://www.lucidchart.com/)
   - Professional diagrams
   - Collaboration features
   - Free tier available

3. **PlantUML** (https://plantuml.com/)
   - Text-based diagrams
   - Version control friendly
   - Great for developers

4. **Mermaid** (https://mermaid.js.org/)
   - Markdown-based diagrams
   - GitHub integration
   - Simple syntax

### Diagram Types Needed

- `architecture/system-architecture.png` - Overall system design
- `architecture/database-schema.png` - Database ERD
- `architecture/api-flow.png` - API request flow
- `architecture/authentication-flow.png` - Auth process
- `architecture/deployment-diagram.png` - Deployment architecture

---

## 🎯 Using Images in Documentation

### Markdown Syntax

```markdown
# Absolute path
![Dashboard](docs/images/dashboard.png)

# Relative path (from README.md)
![Dashboard](docs/images/dashboard.png)

# With alt text and title
![Dashboard Screenshot](docs/images/dashboard.png "User Dashboard")

# Centered with HTML
<div align="center">
  <img src="docs/images/dashboard.png" alt="Dashboard" width="600">
</div>

# Multiple images side by side
<div align="center">
  <img src="docs/images/dashboard.png" alt="Dashboard" width="45%">
  <img src="docs/images/quiz.png" alt="Quiz" width="45%">
</div>
```

### HTML Syntax (for more control)

```html
<!-- Responsive image -->
<img src="docs/images/dashboard.png" 
     alt="Dashboard" 
     style="max-width: 100%; height: auto;">

<!-- Image with caption -->
<figure>
  <img src="docs/images/dashboard.png" alt="Dashboard">
  <figcaption>User Dashboard with Statistics</figcaption>
</figure>

<!-- Clickable image -->
<a href="docs/images/dashboard.png">
  <img src="docs/images/dashboard.png" alt="Dashboard" width="600">
</a>
```

---

## ✅ Checklist

Before committing images, ensure:

- [ ] Images are properly named (lowercase, hyphens)
- [ ] File sizes are optimized (< 500KB each)
- [ ] Personal information is removed/blurred
- [ ] Images are clear and readable
- [ ] Correct format used (PNG for UI, JPG for photos)
- [ ] Images are referenced in documentation
- [ ] Alt text is descriptive
- [ ] Images are added to `.gitignore` if too large

---

## 🚫 What NOT to Include

- Personal user data (emails, names, addresses)
- API keys or secrets
- Database credentials
- Internal URLs or IPs
- Unoptimized large files (> 1MB)
- Copyrighted images without permission
- Low-quality or blurry screenshots

---

## 📝 Image Metadata Template

When adding images, update this section:

```markdown
### dashboard.png
- **Description**: User dashboard with statistics and progress
- **Size**: 1920x1080
- **File Size**: 245KB
- **Date Added**: 2026-05-13
- **Used In**: README.md, docs/FRONTEND_GUIDE.md

### quiz-interface.png
- **Description**: Active quiz interface with timer
- **Size**: 1920x1080
- **File Size**: 312KB
- **Date Added**: 2026-05-13
- **Used In**: README.md, docs/FRONTEND_GUIDE.md
```

---

## 🔄 Updating Images

When updating screenshots:

1. **Keep old versions** (rename with date: `dashboard-2026-05-13.png`)
2. **Update documentation** to reference new images
3. **Maintain consistency** with other screenshots
4. **Document changes** in commit message
5. **Optimize new images** before committing

---

## 📞 Questions?

If you have questions about adding images:

1. Check this guide first
2. Review existing images for examples
3. See [CONTRIBUTING.md](../../CONTRIBUTING.md) for general guidelines
4. Open an issue on GitHub
5. Contact the documentation team

---

## 🎉 Thank You!

Thank you for contributing visual assets to the project! Good screenshots and diagrams greatly improve documentation quality and help users understand the application better.

**Happy Documenting! 📸**