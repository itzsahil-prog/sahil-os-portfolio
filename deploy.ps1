# SAHIL OS - Deployment Script
# This script checks for required assets and deploys to Vercel

Write-Host "🚀 SAHIL OS - Deployment Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Node.js installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js not found. Please install Node.js first." -ForegroundColor Red
    exit 1
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
$npmVersion = npm --version
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ npm installed: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm not found." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Checking required assets..." -ForegroundColor Yellow
Write-Host "----------------------------" -ForegroundColor Yellow

# Check Resume PDF
$resumeExists = Test-Path "public/resume/Sahil_Goyal_Resume.pdf"
if ($resumeExists) {
    Write-Host "✅ Resume PDF found" -ForegroundColor Green
} else {
    Write-Host "⚠️  Resume PDF missing (optional for deploy)" -ForegroundColor Yellow
    Write-Host "   Location: public/resume/Sahil_Goyal_Resume.pdf" -ForegroundColor Gray
}

# Check OG Image
$ogExists = Test-Path "public/og-image.png"
if ($ogExists) {
    Write-Host "✅ OG Image found" -ForegroundColor Green
} else {
    Write-Host "⚠️  OG Image missing (optional for deploy)" -ForegroundColor Yellow
    Write-Host "   Location: public/og-image.png" -ForegroundColor Gray
}

# Check Favicons
$faviconExists = Test-Path "public/favicon.ico"
$icon192Exists = Test-Path "public/icon-192x192.png"
$icon512Exists = Test-Path "public/icon-512x512.png"
$appleIconExists = Test-Path "public/apple-touch-icon.png"

if ($faviconExists -and $icon192Exists -and $icon512Exists -and $appleIconExists) {
    Write-Host "✅ All favicons found" -ForegroundColor Green
} else {
    Write-Host "⚠️  Some favicons missing (optional for deploy)" -ForegroundColor Yellow
    if (-not $faviconExists) { Write-Host "   Missing: favicon.ico" -ForegroundColor Gray }
    if (-not $icon192Exists) { Write-Host "   Missing: icon-192x192.png" -ForegroundColor Gray }
    if (-not $icon512Exists) { Write-Host "   Missing: icon-512x512.png" -ForegroundColor Gray }
    if (-not $appleIconExists) { Write-Host "   Missing: apple-touch-icon.png" -ForegroundColor Gray }
}

Write-Host ""
Write-Host "Building project..." -ForegroundColor Yellow
Write-Host "----------------------------" -ForegroundColor Yellow

# Clean build
if (Test-Path "dist") {
    Remove-Item -Recurse -Force "dist"
    Write-Host "Cleaned previous build" -ForegroundColor Gray
}

# Build
npm run build
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful!" -ForegroundColor Green
} else {
    Write-Host "❌ Build failed. Please check errors above." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Deployment Options:" -ForegroundColor Cyan
Write-Host "----------------------------" -ForegroundColor Cyan
Write-Host "1. Deploy to Vercel (Production)" -ForegroundColor White
Write-Host "2. Preview locally" -ForegroundColor White
Write-Host "3. Cancel" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-3)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Deploying to Vercel..." -ForegroundColor Yellow
        
        # Check if Vercel CLI is installed
        $vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue
        if (-not $vercelInstalled) {
            Write-Host "⚠️  Vercel CLI not found. Installing..." -ForegroundColor Yellow
            npm install -g vercel
        }
        
        Write-Host ""
        Write-Host "Starting deployment..." -ForegroundColor Green
        vercel --prod
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "🎉 Deployment successful!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Next steps:" -ForegroundColor Cyan
            Write-Host "1. Visit your deployment URL" -ForegroundColor White
            Write-Host "2. Test all features" -ForegroundColor White
            Write-Host "3. Share on social media" -ForegroundColor White
            if (-not $resumeExists -or -not $ogExists) {
                Write-Host ""
                Write-Host "⚠️  Don't forget to add missing assets later!" -ForegroundColor Yellow
            }
        } else {
            Write-Host "❌ Deployment failed. Please check errors above." -ForegroundColor Red
        }
    }
    "2" {
        Write-Host ""
        Write-Host "Starting local preview..." -ForegroundColor Yellow
        Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
        Write-Host ""
        npm run preview
    }
    "3" {
        Write-Host "Deployment cancelled." -ForegroundColor Gray
    }
    default {
        Write-Host "Invalid choice. Deployment cancelled." -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Script completed." -ForegroundColor Cyan
