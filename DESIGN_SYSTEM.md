# SAHIL OS DESIGN SYSTEM

**Version:** 2.0.0  
**Last Updated:** 2024-11-30  
**Theme:** Cyberpunk / Neon / Futuristic

---

## OVERVIEW

The SAHIL OS Design System is a comprehensive collection of cyberpunk-themed UI components, design tokens, and animation primitives built for a premium developer portfolio experience.

**Philosophy:**
- **Consistency:** Unified visual language across all components
- **Performance:** GPU-accelerated animations, reduced motion support
- **Accessibility:** WCAG AA compliant, keyboard navigation, screen reader support
- **Modularity:** Reusable, composable components
- **Themeable:** CSS custom properties for easy customization

---

## DESIGN TOKENS

### Color Palette

**Primary Neon Colors:**
```css
--cyber-lime: #39FF14      /* Primary accent, success states */
--cyber-blue: #00d4ff      /* Secondary accent, info states */
--cyber-magenta: #ff00ff   /* Tertiary accent, error states */
--cyber-purple: #9d00ff    /* Accent gradient */
--cyber-pink: #ff10f0      /* Accent gradient */
--cyber-cyan: #00ffff      /* Info states */
```

**Background Colors:**
```css
--cyber-black: #000000     /* Pure black background */
--cyber-dark: #0a0a0a      /* Primary dark background */
--cyber-charcoal: #1a1a1a  /* Secondary surface */
--cyber-gray: #2a2a2a      /* Tertiary surface */
--cyber-gray-light: #3a3a3a /* Hover states */
```

**Gradients:**
```css
--cyber-gradient-primary: linear-gradient(135deg, #39FF14, #00d4ff)
--cyber-gradient-secondary: linear-gradient(135deg, #00d4ff, #ff00ff)
--cyber-gradient-accent: linear-gradient(135deg, #ff00ff, #9d00ff)
--cyber-gradient-neon: linear-gradient(135deg, #39FF14, #00ffff, #ff00ff)
```

**Usage Guide:**
- **Lime (#39FF14):** Primary buttons, success states, main accents
- **Blue (#00d4ff):** Secondary buttons, links, info states
- **Magenta (#ff00ff):** Error states, danger actions, warnings
- **Black/Charcoal:** Backgrounds, surfaces, containers
- **Gray:** Borders, dividers, disabled states

---

### Typography

**Font Families:**
```css
font-cyber-heading: 'Orbitron', system-ui, sans-serif
font-cyber-body: 'Rajdhani', system-ui, sans-serif
font-cyber-mono: 'Share Tech Mono', Consolas, monospace
```

**Font Scale:**
```css
text-cyber-xs:   0.75rem (12px) - line-height: 1.2
text-cyber-sm:   0.875rem (14px) - line-height: 1.3
text-cyber-base: 1rem (16px) - line-height: 1.5
text-cyber-lg:   1.25rem (20px) - line-height: 1.4
text-cyber-xl:   1.5rem (24px) - line-height: 1.3
text-cyber-2xl:  2rem (32px) - line-height: 1.2
text-cyber-3xl:  2.5rem (40px) - line-height: 1.1
text-cyber-4xl:  3rem (48px) - line-height: 1.0
text-cyber-5xl:  4rem (64px) - line-height: 1.0
```

**Usage Guide:**
- **Orbitron (Headings):** Hero titles, section headers, app titles
- **Rajdhani (Body):** Body text, descriptions, labels
- **Share Tech Mono:** Code snippets, terminal, technical data

---

### Spacing

```css
--space-xs:  0.25rem (4px)
--space-sm:  0.5rem (8px)
--space-md:  1rem (16px)
--space-lg:  1.5rem (24px)
--space-xl:  2rem (32px)
--space-2xl: 3rem (48px)
--space-3xl: 4rem (64px)
```

**Tailwind Utilities:**
```
cyber-xs, cyber-sm, cyber-md, cyber-lg, cyber-xl, cyber-2xl, cyber-3xl
```

---

### Border Radius

```css
--radius-sm:   0.25rem (4px)  - Small elements
--radius-md:   0.5rem (8px)   - Default
--radius-lg:   0.75rem (12px) - Cards, modals
--radius-xl:   1rem (16px)    - Large surfaces
--radius-pill: 9999px         - Pills, badges
```

**Tailwind Utilities:**
```
rounded-cyber-sm, rounded-cyber-md, rounded-cyber-lg, 
rounded-cyber-xl, rounded-cyber-pill
```

---

### Shadows & Glows

**Glow Effects:**
```css
--glow-lime: 0 0 10px rgba(57, 255, 20, 0.5), 
             0 0 20px rgba(57, 255, 20, 0.3), 
             0 0 30px rgba(57, 255, 20, 0.2)

--glow-lime-strong: 0 0 15px rgba(57, 255, 20, 0.7), 
                     0 0 30px rgba(57, 255, 20, 0.5), 
                     0 0 50px rgba(57, 255, 20, 0.3)
```

Similar patterns for `glow-blue`, `glow-magenta`, etc.

**Usage:**
```css
box-shadow: var(--glow-lime);
text-shadow: var(--glow-lime);
```

---

### Animation Timing

**Transitions:**
```css
--transition-fast:   0.2s cubic-bezier(0.4, 0, 0.2, 1)
--transition-normal: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
--transition-slow:   0.5s cubic-bezier(0.4, 0, 0.2, 1)
--transition-spring: 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

**Spring Presets:**
```typescript
cyberpunkSpring: { type: "spring", stiffness: 400, damping: 30 }
cyberpunkSpringBouncy: { type: "spring", stiffness: 500, damping: 25 }
cyberpunkSpringGentle: { type: "spring", stiffness: 300, damping: 35 }
```

---

## COMPONENT LIBRARY

### Core Components

#### 1. CyberButton

**Variants:**
- `primary` - Lime background, black text
- `secondary` - Blue border, transparent background
- `ghost` - Transparent, lime text
- `danger` - Magenta border, transparent background

**Sizes:** `sm`, `md`, `lg`

**Props:**
```typescript
interface CyberButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  children: ReactNode;
}
```

**Usage:**
```tsx
<CyberButton variant="primary" glow>
  Click Me
</CyberButton>

<CyberIconButton 
  icon={<Search />} 
  variant="ghost" 
  aria-label="Search"
/>

<CyberButtonLoading 
  loading={isLoading} 
  loadingText="Saving..."
>
  Save
</CyberButtonLoading>
```

---

#### 2. CyberCard

**Variants:**
- `default` - Standard glass morphism
- `neon` - Lime border with glow
- `blue` - Blue border with glow
- `magenta` - Magenta border with glow
- `danger` - Magenta border, no glow

**Props:**
```typescript
interface CyberCardProps {
  variant?: 'default' | 'neon' | 'blue' | 'magenta' | 'danger';
  glow?: boolean;
  animated?: boolean;
  children: ReactNode;
}
```

**Usage:**
```tsx
<CyberCard variant="neon" glow>
  <h3>Card Title</h3>
  <p>Card content</p>
</CyberCard>

<CyberCardHover hoverScale={1.05}>
  Hover to scale
</CyberCardHover>

<CyberCard3D tiltIntensity={10}>
  3D tilt effect
</CyberCard3D>
```

---

#### 3. CyberInput

**Variants:** `default`, `neon`

**Components:**
- `CyberInput` - Text input
- `CyberTextarea` - Multi-line text
- `CyberSelect` - Dropdown select

**Props:**
```typescript
interface CyberInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'neon';
}
```

**Usage:**
```tsx
<CyberInput
  label="Email Address"
  placeholder="your@email.com"
  error={errors.email}
  variant="neon"
/>

<CyberTextarea
  label="Message"
  rows={5}
  helperText="Max 500 characters"
/>

<CyberSelect
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
  ]}
/>
```

---

#### 4. CyberText

**Variants:** `h1`, `h2`, `h3`, `h4`, `body`, `caption`, `mono`

**Glow Colors:** `lime`, `blue`, `magenta`, `none`

**Components:**
- `CyberText` - Base text component
- `CyberH1`, `CyberH2`, `CyberH3`, `CyberH4` - Pre-configured headings
- `TypewriterText` - Animated typing effect
- `GlitchText` - Glitch hover effect

**Props:**
```typescript
interface CyberTextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'mono';
  glow?: 'lime' | 'blue' | 'magenta' | 'none';
  glowStrong?: boolean;
  animated?: boolean;
}
```

**Usage:**
```tsx
<CyberH1 glow="lime" glowStrong>
  SAHIL OS
</CyberH1>

<CyberText variant="body">
  Body text with Rajdhani font
</CyberText>

<TypewriterText 
  text="Welcome to the future" 
  speed={50} 
  glow="lime"
/>

<GlitchText text="GLITCH" glow="magenta" />
```

---

### Status & Feedback Components

#### 5. CyberBadge

**Variants:** `default`, `success`, `warning`, `error`, `info`

**Sizes:** `sm`, `md`, `lg`

**Components:**
- `CyberBadge` - Status badge
- `CyberDotBadge` - Small indicator dot
- `CyberCounterBadge` - Notification counter

**Usage:**
```tsx
<CyberBadge variant="success" glow pulse>
  Online
</CyberBadge>

<CyberDotBadge variant="success" pulse />

<CyberCounterBadge count={12} max={99} />
```

---

#### 6. CyberTooltip

**Positions:** `top`, `bottom`, `left`, `right`

**Props:**
```typescript
interface CyberTooltipProps {
  content: string | ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  disabled?: boolean;
}
```

**Usage:**
```tsx
<CyberTooltip content="Click to open" position="top">
  <button>Hover me</button>
</CyberTooltip>

<CyberInlineTooltip content="Keyboard shortcut: Cmd+K">
  <span>Press me</span>
</CyberInlineTooltip>
```

---

#### 7. CyberProgress

**Components:**
- `CyberProgress` - Linear progress bar
- `CyberSpinner` - Circular spinner
- `CyberSkeleton` - Loading placeholder
- `CyberLoadingBar` - Indeterminate progress

**Usage:**
```tsx
<CyberProgress 
  value={75} 
  variant="success" 
  showValue 
  glow 
/>

<CyberSpinner size="lg" variant="default" />

<CyberSkeleton variant="rect" width="200px" height="40px" />

<CyberLoadingBar variant="default" />
```

---

### Dialogs & Overlays

#### 8. CyberModal

**Sizes:** `sm`, `md`, `lg`, `xl`, `full`

**Components:**
- `CyberModal` - Base modal
- `CyberConfirmDialog` - Confirmation dialog
- `CyberAlertDialog` - Alert/info dialog

**Usage:**
```tsx
<CyberModal
  isOpen={isOpen}
  onClose={onClose}
  title="Settings"
  size="lg"
>
  <div>Modal content</div>
</CyberModal>

<CyberConfirmDialog
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleDelete}
  title="Delete Item"
  message="Are you sure you want to delete this?"
  variant="danger"
/>

<CyberAlertDialog
  isOpen={showAlert}
  onClose={() => setShowAlert(false)}
  title="Success"
  message="Your changes have been saved!"
  variant="success"
/>
```

---

## GLASSMORPHISM SYSTEM

### Utility Classes

**Standard Glassmorphism:**
```css
.glass-morphism {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

**Strong Glassmorphism:**
```css
.glass-morphism-strong {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(40px) saturate(200%);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

**Cyberpunk Variants:**
```css
.cyber-glass {
  background: rgba(10, 10, 10, 0.8);
  backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(57, 255, 20, 0.2);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.5);
}
```

---

## ANIMATION LIBRARY

### Fade Animations

```typescript
fadeIn         - Opacity 0 → 1
fadeInUp       - Fade + slide up
fadeInDown     - Fade + slide down
fadeInLeft     - Fade + slide from left
fadeInRight    - Fade + slide from right
```

### Scale Animations

```typescript
scaleIn        - Scale 0.8 → 1 with fade
scaleInBounce  - Scale with bouncy spring
```

### Special Effects

```typescript
glitchAnimation - Skew + slide entrance
glitchHover     - Glitch on hover
neonPulse       - Scale + opacity pulse
neonGlow        - Glow intensity pulse
floatAnimation  - Gentle floating motion
rotateAnimation - Continuous rotation
```

### Slide Animations

```typescript
slideInFromLeft    - 100% left → 0
slideInFromRight   - 100% right → 0
slideInFromBottom  - 100% bottom → 0
```

### Stagger Animations

```typescript
staggerContainer - Parent for stagger children
staggerItem      - Child with staggered entrance
```

**Usage:**
```tsx
<motion.div variants={fadeInUp} initial="hidden" animate="visible">
  Content
</motion.div>

<motion.div variants={staggerContainer} initial="hidden" animate="visible">
  {items.map(item => (
    <motion.div key={item.id} variants={staggerItem}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

---

## ACCESSIBILITY

### Keyboard Navigation

All components support:
- **Tab:** Focus next element
- **Shift+Tab:** Focus previous element
- **Enter/Space:** Activate buttons
- **Escape:** Close modals/dialogs
- **Arrow keys:** Navigate lists/dropdowns

### Screen Reader Support

All interactive components include:
- Proper ARIA labels (`aria-label`, `aria-labelledby`)
- Role attributes (`role="button"`, `role="dialog"`)
- State attributes (`aria-pressed`, `aria-expanded`)
- Live regions for dynamic content (`aria-live`)

### Reduced Motion

Respects `prefers-reduced-motion` media query:
```typescript
const prefersReducedMotion = usePrefersReducedMotion();

// Disable animations if user prefers reduced motion
const animation = prefersReducedMotion 
  ? { opacity: 1 } 
  : fadeInUp.visible;
```

### Color Contrast

All text meets WCAG AA standards:
- **Normal text:** 4.5:1 contrast ratio
- **Large text (18pt+):** 3:1 contrast ratio
- **UI components:** 3:1 contrast ratio

---

## RESPONSIVE DESIGN

### Breakpoints

```css
xs:  375px  - Small phones
sm:  640px  - Phones
md:  768px  - Tablets
lg:  1024px - Laptops
xl:  1280px - Desktops
2xl: 1536px - Large screens
```

### Mobile-First Approach

```tsx
// Base styles for mobile
<div className="text-cyber-base md:text-cyber-lg lg:text-cyber-xl">
  Responsive text
</div>

// Mobile: 1 column, Tablet: 2 columns, Desktop: 3 columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  ...
</div>
```

---

## BEST PRACTICES

### Component Composition

✅ **Good:** Use composition for complex UI
```tsx
<CyberCard variant="neon" glow>
  <CyberH3 glow="lime">Title</CyberH3>
  <CyberText variant="body">Description</CyberText>
  <CyberButton variant="primary">Action</CyberButton>
</CyberCard>
```

❌ **Avoid:** Creating one-off custom styled components

### Performance

✅ **Good:** Use `usePrefersReducedMotion` for animations
```tsx
const prefersReducedMotion = usePrefersReducedMotion();
const animation = prefersReducedMotion ? {} : fadeInUp;
```

✅ **Good:** Memoize expensive components
```tsx
const MemoizedCard = memo(CyberCard);
```

### Consistency

✅ **Good:** Use design tokens
```css
color: var(--cyber-lime);
padding: var(--space-md);
```

❌ **Avoid:** Hardcoding values
```css
color: #39FF14;
padding: 16px;
```

---

## THEMING

### CSS Custom Properties

Override tokens for custom themes:
```css
:root {
  --cyber-lime: #00ff00;      /* Change primary color */
  --cyber-dark: #0a0a0a;      /* Change background */
  --glow-lime: 0 0 20px ...;  /* Adjust glow intensity */
}
```

### Dark Mode (Default)

The design system is optimized for dark mode by default.

---

## USAGE EXAMPLE

Complete form example using the design system:

```tsx
import {
  CyberCard,
  CyberH2,
  CyberInput,
  CyberTextarea,
  CyberSelect,
  CyberButton,
  CyberBadge,
} from '@/components/ui';

function ContactForm() {
  return (
    <CyberCard variant="neon" glow>
      <CyberH2 glow="lime">Contact Us</CyberH2>
      
      <CyberBadge variant="success">Online</CyberBadge>
      
      <form className="space-y-4 mt-4">
        <CyberInput
          label="Name"
          placeholder="Your name"
          variant="neon"
        />
        
        <CyberInput
          label="Email"
          type="email"
          placeholder="your@email.com"
        />
        
        <CyberSelect
          label="Subject"
          options={[
            { value: 'general', label: 'General Inquiry' },
            { value: 'support', label: 'Support' },
          ]}
        />
        
        <CyberTextarea
          label="Message"
          rows={5}
          placeholder="Your message"
        />
        
        <CyberButton variant="primary" glow fullWidth>
          Send Message
        </CyberButton>
      </form>
    </CyberCard>
  );
}
```

---

## CONCLUSION

The SAHIL OS Design System provides a complete, production-ready component library for building cyberpunk-themed interfaces. All components are:

- ✅ Accessible (WCAG AA compliant)
- ✅ Performant (GPU-accelerated animations)
- ✅ Responsive (Mobile-first approach)
- ✅ Themeable (CSS custom properties)
- ✅ Type-safe (TypeScript)
- ✅ Well-documented

**Next Steps:**
1. Explore component examples in `ShowcaseDemo.tsx`
2. Review animation presets in `cyberpunk-animations.ts`
3. Customize design tokens in `cyberpunk-tokens.css`
4. Build your application with confidence!

---

**Document Version:** 1.0  
**Last Updated:** 2024-11-30  
**Maintained By:** Sahil Goyal
