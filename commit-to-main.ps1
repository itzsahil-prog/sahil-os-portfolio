# Script to commit files from master to main branch one by one
# This creates a clean commit history

Write-Host "🚀 Committing SAHIL OS to main branch" -ForegroundColor Cyan
Write-Host "======================================`n" -ForegroundColor Cyan

# Make sure we're on master
git checkout master

# Create ordered list of commits
$commitGroups = @(
    @{
        Name = "Project Configuration"
        Files = @(
            ".env.example",
            ".gitignore",
            "package.json",
            "package-lock.json",
            "tsconfig.json",
            "vite.config.ts",
            "tailwind.config.ts",
            "postcss.config.js",
            "vercel.json"
        )
        Message = "🔧 Add project configuration files

- package.json with all dependencies
- TypeScript configuration
- Vite build configuration
- Tailwind CSS v4 setup
- Vercel deployment config
- Environment variables template"
    },
    @{
        Name = "HTML & Assets Entry"
        Files = @(
            "index.html",
            "public/robots.txt",
            "public/sitemap.xml",
            "public/site.webmanifest"
        )
        Message = "📄 Add index.html and SEO files

- Main HTML entry point with meta tags
- robots.txt for search engines
- sitemap.xml for SEO
- PWA manifest"
    },
    @{
        Name = "Public Assets - Icons"
        Files = @(
            "public/favicon.ico",
            "public/apple-touch-icon.png",
            "public/android-chrome-192x192.png",
            "public/android-chrome-512x512.png",
            "public/icon-192x192.png",
            "public/icon-512x512.png",
            "public/og-image.png"
        )
        Message = "🎨 Add favicons and OG image

- Favicon for browsers
- Apple touch icons
- Android chrome icons
- Open Graph image for social sharing"
    },
    @{
        Name = "Public Assets - App Icons"
        Files = @(
            "public/icons/terminal.svg",
            "public/icons/search.svg",
            "public/icons/stream.svg",
            "public/icons/resume.svg",
            "public/icons/contact.svg",
            "public/icons/browser.svg",
            "public/icons/calculator.svg",
            "public/icons/feedback.svg",
            "public/icons/about.svg",
            "public/icons/clock.svg",
            "public/icons/calendar.svg",
            "public/icons/settings.svg",
            "public/icons/github.svg",
            "public/icons/admin.svg",
            "public/icons/aitaskmanager.svg",
            "public/icons/excerts.svg",
            "public/icons/linkedin.svg",
            "public/icons/whatsapp.svg",
            "public/icons/weather.svg",
            "public/icons/maps.svg",
            "public/icons/music.svg",
            "public/icons/notes.svg",
            "public/icons/aichat.svg",
            "public/icons/blog.svg"
        )
        Message = "🖼️ Add desktop application icons

- 24 app icons for desktop OS
- SVG format for scalability
- Cyberpunk themed design"
    },
    @{
        Name = "Public Assets - Images"
        Files = @(
            "public/projects/*",
            "public/certifications/*",
            "public/skills/*",
            "public/resume/*"
        )
        Message = "📸 Add portfolio images and resume

- Project screenshots
- Certification badges
- Skill icons
- Resume PDF"
    },
    @{
        Name = "Main Entry & App Component"
        Files = @(
            "src/main.tsx",
            "src/App.tsx",
            "src/vite-env.d.ts"
        )
        Message = "⚛️ Add main React entry points

- main.tsx - Application entry
- App.tsx - Root component with dual-mode
- vite-env.d.ts - TypeScript environment types"
    },
    @{
        Name = "Core Store - OS State"
        Files = @(
            "src/store/osStore.ts",
            "src/store/portfolioStore.ts"
        )
        Message = "🗄️ Add Zustand state stores

- osStore - Desktop OS state management
- portfolioStore - Portfolio data management
- Window management, app state, theme, auth"
    },
    @{
        Name = "Utility Libraries"
        Files = @(
            "src/lib/utils.ts",
            "src/lib/weatherApi.ts",
            "src/lib/analytics.ts",
            "src/lib/aiChatbot.ts",
            "src/lib/keyboardShortcuts.ts"
        )
        Message = "🛠️ Add utility libraries

- utils.ts - Helper functions
- weatherApi.ts - OpenWeatherMap integration
- analytics.ts - Google Analytics 4
- aiChatbot.ts - Google Gemini AI
- keyboardShortcuts.ts - Keyboard shortcut manager"
    },
    @{
        Name = "UI Components - Base"
        Files = @(
            "src/components/ui/CyberCard.tsx",
            "src/components/ui/CyberButton.tsx",
            "src/components/ui/CyberBadge.tsx",
            "src/components/ui/CyberInput.tsx",
            "src/components/ui/CyberTooltip.tsx",
            "src/components/ui/CyberProgress.tsx",
            "src/components/ui/CyberModal.tsx",
            "src/components/ui/CyberText.tsx",
            "src/components/ui/CyberContainer.tsx",
            "src/components/ui/CyberTerminalPrompt.tsx"
        )
        Message = "🎨 Add base UI components

- 10 cyberpunk-themed components
- Consistent design system
- Neon effects and animations
- Reusable across app"
    },
    @{
        Name = "UI Components - Advanced"
        Files = @(
            "src/components/ui/LoadingSkeleton.tsx",
            "src/components/ui/Toast.tsx",
            "src/components/ui/MarkdownRenderer.tsx",
            "src/components/ui/PerformanceMonitor.tsx",
            "src/components/ui/CommandPalette.tsx",
            "src/components/ui/BackgroundIndicator.tsx"
        )
        Message = "✨ Add advanced UI components

- LoadingSkeleton - 5 loading variants
- Toast - Notification system
- MarkdownRenderer - Enhanced markdown
- PerformanceMonitor - FPS/memory tracking
- CommandPalette - Keyboard command interface"
    },
    @{
        Name = "Error Boundary"
        Files = @(
            "src/components/ErrorBoundary.tsx"
        )
        Message = "🛡️ Add ErrorBoundary component

- React error catching
- Graceful error recovery
- User-friendly error UI
- Analytics integration"
    },
    @{
        Name = "Effect Components"
        Files = @(
            "src/components/effects/CursorGlow.tsx",
            "src/components/effects/CyberGrid.tsx",
            "src/components/effects/ParticleField.tsx",
            "src/components/effects/FloatingParticles.tsx",
            "src/components/effects/AnimatedGradient.tsx",
            "src/components/effects/MeshGradient.tsx",
            "src/components/effects/WaveGradient.tsx",
            "src/components/effects/ColorShift.tsx",
            "src/components/effects/AuroraGradient.tsx",
            "src/components/effects/HolographicGradient.tsx",
            "src/components/effects/NoiseGradient.tsx",
            "src/components/effects/DynamicBackground.tsx"
        )
        Message = "✨ Add visual effect components

- CursorGlow - Trailing cursor effect
- CyberGrid - Animated grid background
- ParticleField - Interactive particles
- Multiple gradient effects
- Dynamic backgrounds"
    },
    @{
        Name = "OS Components"
        Files = @(
            "src/components/os/BootScreen.tsx",
            "src/components/os/LoginScreen.tsx",
            "src/components/os/TopBar.tsx",
            "src/components/os/Desktop.tsx",
            "src/components/os/Window.tsx",
            "src/components/os/Taskbar.tsx",
            "src/components/os/CyberNavPill.tsx"
        )
        Message = "💻 Add OS core components

- BootScreen - Animated boot sequence
- LoginScreen - Authentication UI
- TopBar - System status bar
- Desktop - App icons and layout
- Window - Draggable window system
- Taskbar - Minimized apps
- CyberNavPill - Navigation"
    },
    @{
        Name = "Portfolio Sections"
        Files = @(
            "src/components/sections/HeroSection.tsx",
            "src/components/sections/AboutSection.tsx",
            "src/components/sections/ExperienceSection.tsx",
            "src/components/sections/ProjectsSection.tsx",
            "src/components/sections/SkillsSection.tsx",
            "src/components/sections/CertificationsSection.tsx",
            "src/components/sections/ContactSection.tsx"
        )
        Message = "📄 Add portfolio sections

- HeroSection - Landing intro
- AboutSection - Personal story
- ExperienceSection - 6 internships
- ProjectsSection - 6 major projects
- SkillsSection - 50+ skills
- CertificationsSection - 13 certifications
- ContactSection - Multi-channel form"
    },
    @{
        Name = "Desktop Apps - Part 1"
        Files = @(
            "src/components/apps/TerminalApp.tsx",
            "src/components/apps/SearchApp.tsx",
            "src/components/apps/StreamApp.tsx",
            "src/components/apps/ResumeApp.tsx",
            "src/components/apps/ContactApp.tsx",
            "src/components/apps/BrowserApp.tsx",
            "src/components/apps/CalculatorApp.tsx",
            "src/components/apps/FeedbackApp.tsx"
        )
        Message = "🖥️ Add desktop apps (Part 1/3)

- Terminal - Command line interface
- Search - App search
- Stream - Video streaming
- Resume - PDF viewer
- Contact - Contact form
- Browser - Web browser
- Calculator - Scientific calculator
- Feedback - User feedback"
    },
    @{
        Name = "Desktop Apps - Part 2"
        Files = @(
            "src/components/apps/AboutApp.tsx",
            "src/components/apps/ClockApp.tsx",
            "src/components/apps/CalendarApp.tsx",
            "src/components/apps/SettingsApp.tsx",
            "src/components/apps/GithubApp.tsx",
            "src/components/apps/AdminApp.tsx",
            "src/components/apps/AITaskManagerApp.tsx",
            "src/components/apps/ExperienceCertificationsApp.tsx"
        )
        Message = "🖥️ Add desktop apps (Part 2/3)

- About - Portfolio info
- Clock - Digital clock
- Calendar - Monthly calendar
- Settings - OS configuration
- GitHub - Live profile
- Admin - Dashboard
- AITaskManager - Task automation
- ExperienceCertifications - Career showcase"
    },
    @{
        Name = "Desktop Apps - Part 3"
        Files = @(
            "src/components/apps/LinkedinApp.tsx",
            "src/components/apps/WhatsAppApp.tsx",
            "src/components/apps/WeatherApp.tsx",
            "src/components/apps/MapsApp.tsx",
            "src/components/apps/MusicPlayerApp.tsx",
            "src/components/apps/NotesApp.tsx",
            "src/components/apps/AIChatbotApp.tsx",
            "src/components/apps/BlogApp.tsx"
        )
        Message = "🖥️ Add desktop apps (Part 3/3)

- LinkedIn - Profile integration
- WhatsApp - Messaging interface
- Weather - Live weather data
- Maps - Google Maps embed
- MusicPlayer - Spotify-style player
- Notes - Markdown editor
- AIChatbot - Gemini AI powered
- Blog - Full CMS with posts"
    },
    @{
        Name = "Pages & Blog Store"
        Files = @(
            "src/pages/DesktopOS.tsx",
            "src/pages/PortfolioLanding.tsx",
            "src/store/blogStore.ts"
        )
        Message = "📱 Add pages and blog store

- DesktopOS - Main desktop experience
- PortfolioLanding - Landing page
- blogStore - Blog data management with 3 posts"
    },
    @{
        Name = "Interactive Components"
        Files = @(
            "src/components/interactive/VoiceCommand.tsx",
            "src/components/interactive/GestureControl.tsx",
            "src/components/interactive/ThemeToggle.tsx",
            "src/components/interactive/MagneticButton.tsx"
        )
        Message = "🎮 Add interactive components

- VoiceCommand - Voice control
- GestureControl - Touch gestures
- ThemeToggle - Theme switcher
- MagneticButton - Magnetic hover effect"
    },
    @{
        Name = "Demo Components"
        Files = @(
            "src/components/demos/ShowcaseDemo.tsx",
            "src/components/demos/DesignSystemDemo.tsx"
        )
        Message = "🎪 Add demo components

- ShowcaseDemo - Interactive component showcase
- DesignSystemDemo - Design system preview"
    },
    @{
        Name = "Documentation - Deployment"
        Files = @(
            "README.md",
            "DEPLOY_NOW.md",
            "DEPLOY_MANUAL_STEPS.md",
            "DEPLOY_CHECKLIST.md",
            "DEPLOYMENT_GUIDE.md",
            "deploy.ps1",
            "vercel.json"
        )
        Message = "📚 Add deployment documentation

- Complete deployment guides
- Automated deployment script
- Pre-deployment checklist
- Vercel configuration"
    },
    @{
        Name = "Documentation - Assets"
        Files = @(
            "ASSETS_GUIDE.md",
            "OG_IMAGE_INSTRUCTIONS.md",
            "FAVICON_INSTRUCTIONS.md"
        )
        Message = "📚 Add asset creation guides

- Comprehensive asset guide
- OG image creation instructions
- Favicon generation guide"
    },
    @{
        Name = "Documentation - Project Status"
        Files = @(
            "FINAL_SUMMARY.md",
            "PROJECT_STATUS_2025.md",
            "STATUS_PERFECT.md",
            "CHANGELOG.md",
            "FEATURES.md",
            "FEATURE_STATUS.md"
        )
        Message = "📚 Add project documentation

- Final project summary
- Complete status report
- Changelog and features
- Feature status tracking"
    },
    @{
        Name = "Documentation - Architecture"
        Files = @(
            "ARCHITECTURE.md",
            "DESIGN_SYSTEM.md",
            "IMPLEMENTATION_PLAN.md",
            "INTEGRATION_SETUP.md"
        )
        Message = "📚 Add architecture documentation

- System architecture overview
- Design system documentation
- Implementation plans
- Integration setup guides"
    },
    @{
        Name = "Documentation - Phase Reports"
        Files = @(
            "PHASE0_AUDIT_REPORT.md",
            "PHASE0_SUMMARY.md",
            "PHASE1_COMPLETION_REPORT.md",
            "PHASE1_COMPLETION_REPORT_v2.md",
            "PHASE2_COMPLETION_REPORT.md",
            "PHASE3_COMPLETION_REPORT.md",
            "PHASE4_COMPLETION_REPORT.md",
            "PHASE_8_CHECKLIST.md",
            "PHASE_8_POLISH_COMPLETE.md",
            "PHASE_8_SUMMARY.md"
        )
        Message = "📚 Add phase completion reports

- Phase 0-8 documentation
- Audit reports
- Completion summaries
- Implementation tracking"
    },
    @{
        Name = "Validation & Scripts"
        Files = @(
            "validate.ps1",
            "PERSONAL_INFO_TEMPLATE.md",
            "metadata.json"
        )
        Message = "🔧 Add validation and metadata

- Validation script
- Personal info template
- Project metadata"
    },
    @{
        Name = "Agent Reports"
        Files = @(
            ".agents/*"
        )
        Message = "🤖 Add agent reports

- Investigation reports
- Phase reviews
- Verification documents"
    }
)

Write-Host "Total commit groups: $($commitGroups.Count)" -ForegroundColor Yellow
Write-Host ""

# Switch to main branch
Write-Host "Switching to main branch..." -ForegroundColor Yellow
git checkout main

# Process each commit group
$commitNumber = 1
foreach ($group in $commitGroups) {
    Write-Host "[$commitNumber/$($commitGroups.Count)] $($group.Name)..." -ForegroundColor Cyan
    
    # Add files
    $filesAdded = 0
    foreach ($file in $group.Files) {
        if ($file -like "*/*") {
            # It's a path with wildcards
            git checkout master -- $file 2>$null
            $filesAdded++
        } else {
            if (Test-Path "../$file" -PathType Leaf) {
                git checkout master -- $file
                $filesAdded++
            }
        }
    }
    
    # Commit if files were added
    if ($filesAdded -gt 0) {
        git add .
        git commit -m $group.Message
        Write-Host "  ✅ Committed $filesAdded files" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️  No files found to commit" -ForegroundColor Yellow
    }
    
    $commitNumber++
    Start-Sleep -Milliseconds 100
}

Write-Host ""
Write-Host "✅ All commits complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Review commits: git log --oneline" -ForegroundColor White
Write-Host "  2. Push to GitHub: git push origin main" -ForegroundColor White
Write-Host ""
