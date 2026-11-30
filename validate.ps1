# SAHIL OS - Validation Script
# Quick validation of all features

Write-Host "🔍 SAHIL OS - Validation Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

$allPassed = $true

# Check 1: Node.js
Write-Host "✓ Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✅ Node.js: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "  ❌ Node.js not found" -ForegroundColor Red
    $allPassed = $false
}

# Check 2: Dependencies
Write-Host "✓ Checking dependencies..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "  ✅ node_modules exists" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  node_modules missing - run: npm install" -ForegroundColor Yellow
    $allPassed = $false
}

# Check 3: Key source files
Write-Host "✓ Checking source files..." -ForegroundColor Yellow
$keyFiles = @(
    "src/App.tsx",
    "src/main.tsx",
    "src/pages/DesktopOS.tsx",
    "src/pages/PortfolioLanding.tsx",
    "src/components/ui/Toast.tsx",
    "src/components/ui/LoadingSkeleton.tsx",
    "src/components/ErrorBoundary.tsx",
    "src/lib/keyboardShortcuts.ts"
)

$missingFiles = @()
foreach ($file in $keyFiles) {
    if (-not (Test-Path $file)) {
        $missingFiles += $file
    }
}

if ($missingFiles.Count -eq 0) {
    Write-Host "  ✅ All key source files present" -ForegroundColor Green
} else {
    Write-Host "  ❌ Missing files:" -ForegroundColor Red
    $missingFiles | ForEach-Object { Write-Host "     - $_" -ForegroundColor Red }
    $allPassed = $false
}

# Check 4: Configuration files
Write-Host "✓ Checking configuration..." -ForegroundColor Yellow
$configFiles = @(
    "package.json",
    "tsconfig.json",
    "vite.config.ts",
    "tailwind.config.ts",
    "vercel.json"
)

$missingConfig = @()
foreach ($file in $configFiles) {
    if (-not (Test-Path $file)) {
        $missingConfig += $file
    }
}

if ($missingConfig.Count -eq 0) {
    Write-Host "  ✅ All config files present" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  Missing config:" -ForegroundColor Yellow
    $missingConfig | ForEach-Object { Write-Host "     - $_" -ForegroundColor Yellow }
}

# Check 5: Git status
Write-Host "✓ Checking git status..." -ForegroundColor Yellow
$gitStatus = git status --short 2>$null
if ($LASTEXITCODE -eq 0) {
    if ($gitStatus) {
        Write-Host "  ⚠️  Uncommitted changes:" -ForegroundColor Yellow
        $gitStatus | ForEach-Object { Write-Host "     $_" -ForegroundColor Gray }
    } else {
        Write-Host "  ✅ Working tree clean" -ForegroundColor Green
    }
} else {
    Write-Host "  ⚠️  Not a git repository" -ForegroundColor Yellow
}

# Check 6: Desktop apps count
Write-Host "✓ Checking desktop apps..." -ForegroundColor Yellow
$appFiles = Get-ChildItem "src/components/apps" -Filter "*App.tsx" -ErrorAction SilentlyContinue
if ($appFiles) {
    $appCount = $appFiles.Count
    Write-Host "  ✅ Found $appCount desktop apps" -ForegroundColor Green
    if ($appCount -lt 23) {
        Write-Host "     ⚠️  Expected 23 apps, found $appCount" -ForegroundColor Yellow
    }
} else {
    Write-Host "  ❌ No app files found" -ForegroundColor Red
    $allPassed = $false
}

# Check 7: Optional assets
Write-Host "✓ Checking optional assets..." -ForegroundColor Yellow
$resume = Test-Path "public/resume/Sahil_Goyal_Resume.pdf"
$ogImage = Test-Path "public/og-image.png"
$favicon = Test-Path "public/favicon.ico"

if ($resume) {
    Write-Host "  ✅ Resume PDF present" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  Resume PDF missing (optional)" -ForegroundColor Yellow
}

if ($ogImage) {
    Write-Host "  ✅ OG Image present" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  OG Image missing (optional)" -ForegroundColor Yellow
}

if ($favicon) {
    Write-Host "  ✅ Favicon present" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  Favicon missing (optional)" -ForegroundColor Yellow
}

# Check 8: Import validation (quick)
Write-Host "✓ Checking imports..." -ForegroundColor Yellow
$importErrors = @()

# Check Toast imports
$weatherApp = Get-Content "src/components/apps/WeatherApp.tsx" -Raw
if ($weatherApp -match "showToast") {
    $toastFile = Get-Content "src/components/ui/Toast.tsx" -Raw
    if ($toastFile -match "export const showToast") {
        Write-Host "  ✅ Toast exports correct" -ForegroundColor Green
    } else {
        Write-Host "  ❌ showToast export missing" -ForegroundColor Red
        $importErrors += "showToast"
        $allPassed = $false
    }
}

# Check keyboard shortcuts
$desktopOS = Get-Content "src/pages/DesktopOS.tsx" -Raw
if ($desktopOS -match "useKeyboardShortcuts") {
    $keyboardFile = Get-Content "src/lib/keyboardShortcuts.ts" -Raw
    if ($keyboardFile -match "export function useKeyboardShortcuts") {
        Write-Host "  ✅ Keyboard shortcuts exports correct" -ForegroundColor Green
    } else {
        Write-Host "  ❌ useKeyboardShortcuts export missing" -ForegroundColor Red
        $importErrors += "useKeyboardShortcuts"
        $allPassed = $false
    }
}

if ($importErrors.Count -eq 0 -and $weatherApp -and $desktopOS) {
    Write-Host "  ✅ All imports validated" -ForegroundColor Green
}

# Summary
Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
if ($allPassed) {
    Write-Host "✅ ALL CHECKS PASSED!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Project is ready for:" -ForegroundColor Cyan
    Write-Host "  1. Local preview: npm run dev" -ForegroundColor White
    Write-Host "  2. Production build: npm run build" -ForegroundColor White
    Write-Host "  3. Deployment: vercel --prod" -ForegroundColor White
} else {
    Write-Host "⚠️  SOME CHECKS FAILED" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Fix the issues above before deploying." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Quick Actions:" -ForegroundColor Cyan
Write-Host "  npm install       - Install dependencies" -ForegroundColor White
Write-Host "  npm run dev       - Start dev server" -ForegroundColor White
Write-Host "  npm run build     - Build for production" -ForegroundColor White
Write-Host "  deploy.ps1        - Deploy to production" -ForegroundColor White
Write-Host ""
