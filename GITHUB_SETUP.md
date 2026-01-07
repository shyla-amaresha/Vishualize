# GitHub Setup Instructions

## Step 1: Configure Git (if not already done)

Run these commands with your GitHub information:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

## Step 2: Create the Initial Commit

```bash
cd /Users/sivik/Documents/Vishualize
git commit -m "Initial commit: Node.js TypeScript backend and React TypeScript frontend with Google Gen AI integration"
```

## Step 3: Create a GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., "Vishualize")
3. **DO NOT** initialize it with README, .gitignore, or license (since we already have files)
4. Copy the repository URL (e.g., `https://github.com/yourusername/Vishualize.git`)

## Step 4: Connect and Push to GitHub

Replace `YOUR_GITHUB_URL` with your actual repository URL:

```bash
cd /Users/sivik/Documents/Vishualize
git remote add origin YOUR_GITHUB_URL
git branch -M main
git push -u origin main
```

## Example:

If your repository URL is `https://github.com/username/Vishualize.git`:

```bash
git remote add origin https://github.com/username/Vishualize.git
git branch -M main
git push -u origin main
```

## Note:

If you're using SSH instead of HTTPS, use:
```bash
git remote add origin git@github.com:username/Vishualize.git
```

