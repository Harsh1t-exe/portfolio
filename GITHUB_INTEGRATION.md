# 🐙 GitHub Projects Integration Guide

Your portfolio showcases your best work! Here's what you need to do:

## Current Setup

Your projects are configured in: `src/data/projects.js`

The 3 featured projects are:
1. **Collaborative Document Editor**
2. **Whiteboard Sharing App**
3. **Movie Booking Platform**

## ✅ Update Your GitHub Links

Replace the placeholder links with your actual GitHub repositories.

### Step 1: Get Your Repo URLs

Go to your GitHub profile: https://github.com/Harsh1t-exe

For each of your projects, copy the repository URL:
- Example: `https://github.com/Harsh1t-exe/repository-name`

### Step 2: Update projects.js

Edit `src/data/projects.js` and update each project's `github` field:

```javascript
{
  id: 1,
  title: "Collaborative Document Editor",
  github: "https://github.com/Harsh1t-exe/actual-repo-name",  // ← Update this
  // ... other fields
}
```

### Step 3: Add Demo URLs (Optional)

If you have deployed versions:
```javascript
demo: "https://your-deployed-site.vercel.app",
```

## 🔍 Making Your GitHub Stand Out

### Add Repository Descriptions

For each project repo on GitHub:
1. Go to repository Settings
2. Add a detailed description
3. Add relevant topics (React, Node.js, etc.)
4. Add a README with project details

### Example README Template

```markdown
# Project Title

Short description here.

## Tech Stack
- React.js
- Node.js
- MongoDB
- Socket.IO

## Features
- Real-time synchronization
- User authentication
- Responsive design

## Installation
```bash
npm install
npm run dev
```

## Live Demo
[View Demo](https://your-hosted-site.com)

## Author
Harshit Kumar - [GitHub](https://github.com/Harsh1t-exe)
```

## 🎯 Best Practices

1. **Repository Names**: Keep them descriptive and lowercase
   - ✅ `collaborative-document-editor`
   - ❌ `myProject` or `project1`

2. **README Quality**: GitHub first impression comes from your README
   - Add screenshots/GIFs
   - Clear installation steps
   - List key features
   - Include live demo link

3. **Commit Messages**: Show good development practice
   - ✅ "Add real-time sync feature"
   - ❌ "update" or "fix"

4. **Code Quality**: 
   - Add `.gitignore` file
   - Keep code organized
   - Remove unused packages from package.json

## 📊 Checking Your Portfolio

After updating GitHub links, test:
```bash
npm run dev
```

Then visit your portfolio and click the GitHub buttons to verify links work.

## 🚀 Making Repos Even More Impressive

### Add GitHub Actions Badge
In your README:
```markdown
[![Build](https://github.com/Harsh1t-exe/repo-name/workflows/CI/badge.svg)](https://github.com/Harsh1t-exe/repo-name)
```

### Pin Repositories
On GitHub profile, pin your 3-6 best projects for maximum visibility.

### Add Stars & Topics
After each project gains some interest, you can request stars and add relevant topics for better discovery.

## 📌 Your Social Media Integration

Your portfolio automatically links to:
- 🐙 GitHub: https://github.com/Harsh1t-exe
- 💼 LinkedIn: https://www.linkedin.com/in/harshit-k007
- 📧 Email: hk817083@gmail.com

Make sure these are up-to-date and your profiles are well-maintained!

---

**Pro Tip**: The projects section is the star of your portfolio. Make sure your GitHub repos are clean, well-documented, and showcase your best work! 🌟
