# 🚀 How to Push QuizMaster to GitHub

This guide will walk you through pushing your QuizMaster project to GitHub.

## Prerequisites

Before you start, make sure you have:

1. ✅ **Git installed** on your computer
2. ✅ **GitHub account** created at https://github.com
3. ✅ **Git configured** with your name and email

### Check if Git is Installed

Open PowerShell or Command Prompt and run:

```bash
git --version
```

If you see a version number (e.g., `git version 2.x.x`), you're good to go!

If not, download Git from: https://git-scm.com/download/win

### Configure Git (First Time Only)

If you haven't configured Git before, run these commands:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and GitHub email address.

---

## Step-by-Step Guide

### Step 1: Create a New Repository on GitHub

1. Go to https://github.com
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `quiz-master` (or any name you prefer)
   - **Description**: "Modern, responsive online quiz platform with 40 questions across 4 categories"
   - **Visibility**: Choose **Public** or **Private**
   - ⚠️ **DO NOT** check "Initialize with README" (we already have one!)
5. Click **"Create repository"**

GitHub will show you a page with setup instructions. Keep this page open!

---

### Step 2: Initialize Git in Your Local Project

Open **PowerShell** or **Command Prompt** and navigate to your project folder:

```bash
cd "c:\Users\HP 840 G8\Desktop\newtt"
```

Initialize git:

```bash
git init
```

You should see: `Initialized empty Git repository in...`

---

### Step 3: Add All Files to Git

Add all your project files:

```bash
git add .
```

The `.` means "add all files in this folder"

---

### Step 4: Create Your First Commit

Commit your files with a message:

```bash
git commit -m "Initial commit: QuizMaster v1.0 with Question Review feature"
```

---

### Step 5: Connect to GitHub Repository

Connect your local repository to GitHub (replace `YOUR-USERNAME` with your actual GitHub username):

```bash
git remote add origin https://github.com/YOUR-USERNAME/quiz-master.git
```

**Example:**
If your username is `johndoe`, the command would be:

```bash
git remote add origin https://github.com/johndoe/quiz-master.git
```

---

### Step 6: Push to GitHub

Push your code to GitHub:

```bash
git branch -M main
git push -u origin main
```

You may be prompted to log in to GitHub. Enter your credentials when asked.

**Note:** GitHub may require a **Personal Access Token** instead of a password. If so:

1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it a name and select `repo` scope
4. Copy the token and use it as your password

---

## 🎉 Done!

Your QuizMaster project is now on GitHub!

Visit: `https://github.com/YOUR-USERNAME/quiz-master`

---

## Quick Reference Commands

### All Commands in One Go

```bash
# Navigate to project
cd "c:\Users\HP 840 G8\Desktop\newtt"

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: QuizMaster v1.0 with Question Review feature"

# Connect to GitHub (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/quiz-master.git

# Set main branch and push
git branch -M main
git push -u origin main
```

---

## Future Updates

After you make changes to your project, push updates with:

```bash
# Add changed files
git add .

# Commit with a message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

---

## Enable GitHub Pages (Optional)

To host your quiz online for free:

1. Go to your GitHub repository
2. Click **Settings** (top menu)
3. Scroll to **Pages** (left sidebar)
4. Under "Source", select **main** branch
5. Click **Save**

After a few minutes, your quiz will be live at:
`https://YOUR-USERNAME.github.io/quiz-master/`

Users can access it by opening:
`https://YOUR-USERNAME.github.io/quiz-master/start.html`

---

## Troubleshooting

### "git: command not found"

- Install Git from https://git-scm.com/download/win
- Restart your terminal after installation

### "Permission denied"

- Make sure you're using the correct GitHub username
- Use a Personal Access Token instead of password

### "Repository already exists"

- You may have already created it. Check GitHub
- Or use a different repository name

### "failed to push"

- Make sure you've created the repository on GitHub first
- Check that you're connected to the internet
- Verify the repository URL is correct

---

## Additional Tips

### Add a Description Badge to README

Add this to the top of your README.md on GitHub:

```markdown
![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/quiz-master?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR-USERNAME/quiz-master?style=social)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
```

### Add a Live Demo Link

Update your README.md with:

```markdown
## 🌐 Live Demo

Try it now: [QuizMaster Live Demo](https://YOUR-USERNAME.github.io/quiz-master/start.html)
```

---

## Project Files Summary

Your repository will include:

- ✅ `index.html` - Main quiz application
- ✅ `start.html` - Quick start page
- ✅ `styles.css` - Complete design system
- ✅ `script.js` - Application logic
- ✅ `quiz-data.js` - Quiz questions
- ✅ `README.md` - Documentation
- ✅ `FEATURES.md` - Features list
- ✅ `DESIGN_GUIDE.md` - Design specifications
- ✅ `QUESTION_REVIEW_FEATURE.md` - New feature docs
- ✅ `Launch QuizMaster.bat` - Windows launcher
- ✅ `.gitignore` - Git ignore rules

---

## Need Help?

If you encounter any issues:

1. Check GitHub's official docs: https://docs.github.com
2. Search for the error message on Google
3. Ask on GitHub Community: https://github.community

---

**Happy Coding!** 🎉
