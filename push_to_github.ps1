# CampusCart - GitHub Upload Script
# Run this script to initialize git and push the project to your GitHub account.

# 1. Ask for user's repository URL
$repoUrl = Read-Host "Please enter your GitHub repository URL (e.g. https://github.com/wsoham-26/CampusCart.git)"

if (-not $repoUrl) {
    Write-Host "Error: Repository URL is required." -ForegroundColor Red
    exit
}

# 2. Check if git is installed
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Error: Git is not installed on your system. Please install Git and try again." -ForegroundColor Red
    exit
}

Write-Host "--- Initializing Git Repository ---" -ForegroundColor Cyan
git init

# 3. Create .gitignore if it doesn't exist
$gitignoreContent = @"
# Backend
campuscart-backend/target/
campuscart-backend/.settings/
campuscart-backend/.project
campuscart-backend/.classpath
campuscart-backend/bin/

# Frontend
campuscart-frontend/node_modules/
campuscart-frontend/dist/
campuscart-frontend/.env

# IDEs
.idea/
.vscode/
*.swp
*.log
"@

if (-not (Test-Path .gitignore)) {
    New-Item -Path .gitignore -ItemType File -Value $gitignoreContent
}

# 4. Add and Commit
Write-Host "--- Adding files and committing ---" -ForegroundColor Cyan
git add .
git commit -m "feat: initial commit for CampusCart - Secure Campus Marketplace"

# 5. Push to GitHub
Write-Host "--- Pushing to GitHub (this may prompt for credentials) ---" -ForegroundColor Cyan
git branch -M main
git remote add origin $repoUrl
git push -u origin main

Write-Host "`nCampusCart has been uploaded successfully! 🚀" -ForegroundColor Green
Write-Host "You can now visit your repository at: $repoUrl" -ForegroundColor Green
