# 🚀 Deployment Guide

Deploy the TOEFL ITP Grammar App to make it shareable with a live URL. Multiple options available.

---

## 🧪 Testing First

Before deploying, validate your data:

```bash
# Run the validation test
node validation.js
```

This checks:
- ✅ All 33 topics have valid structure
- ✅ All ~160 questions have correct answer indices
- ✅ All 50 error patterns are present
- ✅ Data integrity across files

**Output example:**
```
✓ All 33 topics validated
   - 165 total examples
   - 160 total questions
   - 80 total error traps
   - Stage distribution: {"1":1,"2":5,"3":5,"4":11,"5":5}
✓ All validations passed! No errors found.
Status: PASS
```

---

## Option 1: Vercel (Recommended ⭐)

**Why Vercel?** Instant deployment, free, automatic HTTPS, auto-rebuilds on push.

### A. Using Git

```bash
# 1. Create a GitHub repository
gh repo create toefl-app --public --source=. --push

# 2. Go to vercel.com and sign up (or login)
# 3. Click "Add New Project"
# 4. Select your GitHub repo
# 5. Click "Deploy" — it's done!

# Your app is now live at: https://toefl-app.vercel.app
```

### B. Using Vercel CLI (No Git)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy directly
vercel

# 3. Follow prompts to create your account and project
# Your app will be live in seconds!
```

### C. Using Vercel Web UI (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"
4. Upload your project folder
5. Click "Deploy"
6. Share the URL!

---

## Option 2: Netlify (Free + Easy)

**Why Netlify?** Drag-and-drop, free hosting, simple interface.

### A. Using Netlify CLI

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Build and deploy
netlify deploy

# 3. Choose:
#    - Publish directory: . (current folder)
#    - Site name: toefl-app (or your choice)

# Your app is live at: https://toefl-app.netlify.app
```

### B. Using Netlify Web UI (Simplest)

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Drag and drop your project folder
4. It deploys automatically!
5. Get a shareable URL instantly

### C. Using GitHub Integration

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/toefl-app.git
git push -u origin main
```

2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Click "Deploy" — done!

---

## Option 3: GitHub Pages (Free, Simple)

**Why GitHub Pages?** Super simple, completely free, built-in to GitHub.

### Steps:

1. **Create a GitHub repository:**
```bash
gh repo create toefl-app --public --source=. --push
```

2. **In repository Settings:**
   - Go to "Pages"
   - Set "Branch" to `main` (or `master`)
   - Set folder to `/ (root)`
   - Click "Save"

3. **Your site is live!**
   - URL: `https://USERNAME.github.io/toefl-app`
   - Takes ~30 seconds to deploy

4. **Share the URL** — it's live and updated automatically with each push!

---

## Option 4: Docker (For Developers)

Want to containerize? Here's a simple Dockerfile:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
EXPOSE 3000
CMD ["npx", "http-server", "-p", "3000"]
```

Deploy with:
```bash
docker build -t toefl-app .
docker run -p 3000:3000 toefl-app
```

---

## Option 5: Firebase Hosting

**Why Firebase?** Google-backed, serverless, auto-scaling.

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login
firebase login

# 3. Initialize project
firebase init hosting

# 4. Deploy
firebase deploy

# Your app is live at: https://toefl-app.firebaseapp.com
```

---

## 📊 Comparison Table

| Service | Cost | Setup Time | Performance | Auto-Deploy | Custom Domain |
|---------|------|-----------|-------------|------------||
| **Vercel** | Free | 2 min | ⭐⭐⭐⭐⭐ | ✅ Git | ✅ |
| **Netlify** | Free | 2 min | ⭐⭐⭐⭐⭐ | ✅ Git | ✅ |
| **GitHub Pages** | Free | 1 min | ⭐⭐⭐⭐ | ✅ Git | ✅ |
| **Firebase** | Free tier | 5 min | ⭐⭐⭐⭐⭐ | ✅ CLI | ✅ |
| **Docker** | Self-hosted | 10 min | ⭐⭐⭐⭐ | ❌ | ✅ |

**Recommendation: Start with Vercel or Netlify** — they're the easiest and fastest.

---

## 🔗 Sharing Your Deployed App

Once deployed, you have a live URL:

```
Example URLs:
- Vercel:     https://toefl-app.vercel.app
- Netlify:    https://toefl-app.netlify.app
- GitHub:     https://username.github.io/toefl-app
- Firebase:   https://toefl-app.firebaseapp.com
```

### Share with:
- **Social Media:** Paste the URL directly
- **Email:** Send the link
- **QR Code:** Generate at [qr-code-generator.com](https://www.qr-code-generator.com/)
- **Class:** Add to syllabus or learning management system
- **Teaching Platform:** Embed or link from Moodle, Canvas, etc.

---

## 🔄 Updating Your Live App

### After Vercel/Netlify (Git Integration):
```bash
# Make changes to your code
# Commit and push
git add .
git commit -m "Update grammar content"
git push origin main

# App automatically redeploys! ✨
```

### After GitHub Pages:
```bash
# Same as above — just push to main
git push origin main

# Site updates in ~30 seconds
```

### After Firebase:
```bash
# Make changes and redeploy
firebase deploy
```

---

## 📈 Monitoring Your Deployment

### Vercel:
- Dashboard: [vercel.com/dashboard](https://vercel.com/dashboard)
- View analytics, deployments, errors

### Netlify:
- Dashboard: [app.netlify.com](https://app.netlify.com)
- View builds, analytics, logs

### GitHub Pages:
- Actions tab in your GitHub repo
- See deployment logs and history

---

## 🆘 Troubleshooting

### App not loading?
- Check that all files (App.jsx, topics.json, errors.json) are in the root
- Validate data with `node validation.js`
- Check browser console for errors (F12 → Console tab)

### Old version showing?
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Wait 5 minutes for CDN to update

### CORS errors?
- Use the standalone `index.html` (has data embedded)
- Or deploy backend to same domain

### Large file sizes?
- topics.json and errors.json are included
- Use minification if needed

---

## 📱 Testing Before Deploy

### Test locally:
```bash
# If using Node.js:
npx http-server

# Or Python 3:
python -m http.server 8000

# Then visit: http://localhost:8000
```

### Test on phone:
1. Find your computer's IP: `ipconfig getifaddr en0` (Mac)
2. Visit: `http://YOUR_IP:8000`
3. Should work perfectly on mobile!

---

## 🎯 Quick Deploy Checklist

- [ ] Run validation: `node validation.js`
- [ ] Test locally on desktop
- [ ] Test on mobile/tablet
- [ ] Check all 5 screens work
- [ ] Try a practice quiz
- [ ] Review Top 50 errors
- [ ] Choose deployment platform
- [ ] Deploy! 🚀
- [ ] Test live app
- [ ] Share URL

---

## 📊 Expected Performance

After deployment, your app should have:

| Metric | Expected |
|--------|----------|
| Load time | < 2 seconds |
| Time to interactive | < 3 seconds |
| Lighthouse score | 90+ |
| Uptime | 99.9% |

---

## 🤝 Custom Domain (Optional)

Most platforms support custom domains:

**Vercel/Netlify:**
1. Buy domain (Namecheap, GoDaddy, Vercel domains)
2. Point DNS to your deployment
3. Add custom domain in dashboard
4. Free HTTPS certificate auto-generated

**Example:**
- Instead of `https://toefl-app.vercel.app`
- Use `https://grammar.example.com`

---

## 📞 Support

- **Vercel Support:** [vercel.com/support](https://vercel.com/support)
- **Netlify Support:** [netlify.com/support](https://netlify.com/support)
- **GitHub Support:** [github.com/support](https://github.com/support)

---

## 🎓 For Teachers

### Classroom Setup:
1. Deploy the app
2. Share URL with students
3. No installations needed
4. Works on any device with a browser
5. Runs offline (if using standalone index.html)

### Grade Tracking:
- App is stateless (resets on reload)
- Students can export their scores manually
- Or you can build a backend to track progress (advanced)

---

**You're all set! Deploy and start teaching! 🚀**
