# 🚀 Deployment Guide

## GitHub Pages Deployment

### Quick Setup

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Stephen Curry Tribute Site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/stephen-curry-tribute.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Source", select **main** branch
   - Select **/ (root)** folder
   - Click **Save**
   - Your site will be available at: `https://YOUR_USERNAME.github.io/stephen-curry-tribute/`

### Creating the Repository

1. Go to [GitHub.com](https://github.com)
2. Click **New Repository** (green button)
3. Repository name: `stephen-curry-tribute` (or your choice)
4. Description: "Modern tribute website to Stephen Curry, the greatest shooter in NBA history"
5. Choose **Public** (for GitHub Pages)
6. Don't initialize with README (we already have one)
7. Click **Create repository**

---

## Alternative Hosting Options

### Netlify

1. Go to [Netlify.com](https://www.netlify.com/)
2. Sign up/Login
3. Drag and drop the project folder
4. Done! Your site is live

**Or with Git:**
```bash
# Connect repository
netlify init
# Deploy
netlify deploy --prod
```

### Vercel

1. Go to [Vercel.com](https://vercel.com/)
2. Import Git Repository
3. Select your GitHub repository
4. Click **Deploy**

### Cloudflare Pages

1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Create a new project
3. Connect to Git provider
4. Select repository
5. Deploy

---

## Git Commands Quick Reference

### First Time Setup
```bash
# Initialize repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Regular Updates
```bash
# Check status
git status

# Add changes
git add .

# Commit with message
git commit -m "Description of changes"

# Push to GitHub
git push
```

### Useful Commands
```bash
# View commit history
git log --oneline

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature

# Pull latest changes
git pull origin main
```

---

## File Structure Check

Before deploying, ensure you have:
- ✅ `index.html` (main file)
- ✅ `README.md` (documentation)
- ✅ `.gitignore` (ignore unnecessary files)
- ✅ `LICENSE` (license file)
- ✅ `css/` folder with all CSS files
- ✅ `js/` folder with all JavaScript files
- ✅ `images/` folder with all images

---

## Performance Optimization Tips

### Before Deploying

1. **Optimize Images**
   - Compress images (use TinyPNG, ImageOptim, or similar)
   - Convert to modern formats (WebP) if possible
   - Ensure images are appropriately sized

2. **Minify CSS/JS** (Optional)
   - Use online tools or build processes
   - Keep unminified versions for development

3. **Test Locally**
   - Open `index.html` in browsers
   - Test on mobile devices
   - Check all links and images work

4. **Test Responsiveness**
   - Chrome DevTools (F12) → Toggle device toolbar
   - Test various screen sizes
   - Check landscape/portrait modes

---

## Custom Domain (Optional)

### GitHub Pages with Custom Domain

1. Buy domain from registrar (Namecheap, Google Domains, etc.)
2. Add `CNAME` file to repository root:
   ```
   www.yoursite.com
   ```
3. Configure DNS records at your domain registrar:
   ```
   Type: CNAME
   Host: www
   Value: YOUR_USERNAME.github.io
   ```
4. In GitHub Settings → Pages, add custom domain
5. Enable "Enforce HTTPS"

---

## Troubleshooting

### Site not showing up
- Wait 5-10 minutes after enabling Pages
- Check repository is Public
- Verify `index.html` is in root folder
- Clear browser cache

### Images not loading
- Check image paths are relative
- Verify images exist in repository
- Check file extensions match (case-sensitive)

### CSS/JS not working
- Check file paths in `index.html`
- Verify files are committed to repository
- Clear browser cache and hard reload (Ctrl+F5)

### Mobile issues
- Test with real devices, not just DevTools
- Check viewport meta tag is present
- Verify mobile-optimized.css is loaded

---

## Updating Your Site

After making changes:
```bash
git add .
git commit -m "Update: description of what you changed"
git push
```

GitHub Pages will automatically rebuild (takes 1-2 minutes).

---

## Security & Privacy

- ✅ No sensitive data in code
- ✅ No API keys exposed
- ✅ All dependencies from CDN (no npm packages)
- ✅ Static site (no backend/database)
- ✅ HTTPS enabled by default on GitHub Pages

---

## SEO Optimization (Optional)

Add to `<head>` in `index.html`:
```html
<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://yoursite.com/">
<meta property="og:title" content="Stephen Curry Tribute Site">
<meta property="og:description" content="Modern tribute to Stephen Curry, the greatest shooter in NBA history">
<meta property="og:image" content="https://yoursite.com/images/preview.jpg">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="https://yoursite.com/">
<meta property="twitter:title" content="Stephen Curry Tribute Site">
<meta property="twitter:description" content="Modern tribute to Stephen Curry, the greatest shooter in NBA history">
<meta property="twitter:image" content="https://yoursite.com/images/preview.jpg">
```

---

## 🎉 Congratulations!

Your Stephen Curry tribute site is now live and accessible to the world!

**Share it:**
- Copy the URL and share with friends
- Post on social media
- Add to your portfolio

**Keep it updated:**
- Update stats as Curry breaks more records
- Add new achievements
- Improve design and performance

---

**Good luck with your deployment! 🏀✨**
