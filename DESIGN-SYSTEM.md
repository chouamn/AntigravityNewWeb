# AlgoTech Solutions Design System

Complete design system documentation for the AlgoTech Solutions enterprise website.

## 🎨 Brand Identity

### Logo Usage
- Primary logo: `/assets/logo.jpeg`
- Minimum size: 48px x 48px
- Clear space: Equivalent to logo height on all sides
- Never distort or alter colors

### Brand Voice
- **Professional**: Enterprise-grade solutions
- **Confident**: Proven track record
- **Strategic**: Business-outcome focused
- **Innovative**: Cutting-edge technology

## 🌈 Color Palette

### Primary Colors (Navy Blue)
```css
primary-50:  #f0f4f8   /* Lightest backgrounds */
primary-100: #d9e2ec   /* Light backgrounds */
primary-200: #bcccdc   /* Borders, dividers */
primary-300: #9fb3c8   /* Disabled states */
primary-400: #829ab1   /* Muted elements */
primary-500: #627d98   /* Secondary text */
primary-600: #1e3a5f   /* PRIMARY BRAND COLOR */
primary-700: #1a2f4d   /* Hover states */
primary-800: #14253d   /* Dark backgrounds */
primary-900: #0f1929   /* Text, headings */
```

### Accent Colors (Cyan)
```css
accent-50:  #e6ffff   /* Lightest highlights */
accent-100: #b3f5ff   /* Light highlights */
accent-200: #80ebff   /* Subtle accents */
accent-300: #4de0ff   /* Decorative elements */
accent-400: #1ad6ff   /* Interactive elements */
accent-500: #00c3e6   /* ACCENT BRAND COLOR */
accent-600: #00a3c2   /* Hover CTAs */
accent-700: #00829e   /* Active CTAs */
accent-800: #00627a   /* Dark accents */
accent-900: #004156   /* Darkest accents */
```

### Neutral Colors (Warm Grays)
```css
neutral-50:  #fafaf9   /* Page background */
neutral-100: #f5f5f4   /* Section backgrounds */
neutral-200: #e7e5e4   /* Borders */
neutral-300: #d6d3d1   /* Dividers */
neutral-400: #a8a29e   /* Disabled text */
neutral-500: #78716c   /* Secondary text */
neutral-600: #57534e   /* Body text */
neutral-700: #44403c   /* Strong text */
neutral-800: #292524   /* Headings */
neutral-900: #1c1917   /* Darkest text */
```

### Silver (Logo Accent)
```css
silver-400: #c0c0c0   /* Logo rings */
silver-500: #a8a8a8   /* Subtle accents */
silver-600: #909090   /* Muted elements */
```

## 📝 Typography

### Font Families
```css
font-display: 'DM Serif Display', Georgia, serif;
font-sans: 'Instrument Sans', system-ui, sans-serif;
font-mono: 'JetBrains Mono', monospace;
```

### Type Scale
```css
/* Display Scale (Hero Sections) */
display-2xl: 5.5rem / 1.0 / -0.03em / 400   /* 88px */
display-xl:  4.5rem / 1.05 / -0.025em / 400 /* 72px */
display-lg:  3.75rem / 1.1 / -0.02em / 400  /* 60px */
display-md:  3rem / 1.15 / -0.015em / 400   /* 48px */
display-sm:  2.25rem / 1.2 / -0.01em / 400  /* 36px */

/* Heading Scale */
h1: 3.5rem / 1.1 / -0.02em / 600   /* 56px */
h2: 2.5rem / 1.2 / -0.015em / 600  /* 40px */
h3: 2rem / 1.25 / -0.01em / 600    /* 32px */
h4: 1.5rem / 1.3 / 0 / 600         /* 24px */
h5: 1.25rem / 1.4 / 0 / 600        /* 20px */
h6: 1.125rem / 1.4 / 0 / 600       /* 18px */

/* Body Scale */
body-lg: 1.125rem / 1.75 / 0 / 400  /* 18px */
body:    1rem / 1.65 / 0 / 400      /* 16px */
body-sm: 0.875rem / 1.6 / 0 / 400   /* 14px */

/* Captions */
caption:    0.8125rem / 1.5 / 0 / 500  /* 13px */
caption-sm: 0.75rem / 1.5 / 0 / 500    /* 12px */
```

### Typography Usage
- **Display fonts**: Hero headlines, major section titles
- **Headings**: All h1-h6 elements
- **Body text**: Paragraphs, descriptions, lists
- **Captions**: Labels, metadata, small text

## 🔘 Button Components

### Primary Button
```html
<button class="btn btn-primary">
  Call to Action
</button>
```
- Background: `accent-500`
- Text: `white`
- Hover: `accent-600`
- Shadow: Large
- Use for: Primary CTAs, form submissions

### Secondary Button
```html
<button class="btn btn-secondary">
  Secondary Action
</button>
```
- Background: `white`
- Text: `primary-700`
- Border: `primary-700`
- Hover: Background changes to `primary-700`, text to `white`
- Use for: Secondary actions, alternative options

### Outline Button
```html
<button class="btn btn-outline">
  Tertiary Action
</button>
```
- Background: `transparent`
- Text: `primary-700`
- Border: `primary-300`
- Hover: `primary-50` background
- Use for: Tertiary actions, view more links

### Button Sizes
```css
/* Small */
.btn-sm: px-4 py-2 text-sm

/* Medium (default) */
.btn-md: px-6 py-3 text-base

/* Large */
.btn-lg: px-8 py-4 text-lg
```

## 🃏 Card Components

### Default Card
```html
<app-card variant="default" hoverable="true">
  Content
</app-card>
```
- Border: `neutral-200`
- Background: `white`
- Padding: 32px (2rem)
- Hover: Shadow, border changes to `accent-300`, slight lift

### Feature Card
```html
<app-card variant="feature" hoverable="true">
  Content
</app-card>
```
- Border: 2px `primary-100`
- Background: Gradient from white to `neutral-50`
- Enhanced styling for featured content

### Elevated Card
```html
<app-card variant="elevated" hoverable="false">
  Content
</app-card>
```
- Shadow: Large elevation
- No border
- Use for: Case studies, testimonials

## 📏 Spacing System

### Container Widths
```css
container-custom: max-w-7xl (80rem / 1280px)
container-wide: max-w-8xl (88rem / 1408px)
```

### Section Padding
```css
/* Standard Section */
.section: py-20 lg:py-30 (5rem / 7.5rem)

/* Large Section */
.section-lg: py-26 lg:py-38 (6.5rem / 9.5rem)
```

### Component Spacing
```css
/* Gap between elements */
gap-4: 1rem (16px)
gap-6: 1.5rem (24px)
gap-8: 2rem (32px)
gap-10: 2.5rem (40px)
gap-12: 3rem (48px)

/* Margin/Padding utilities */
mb-6: 1.5rem (24px)
mb-8: 2rem (32px)
mb-12: 3rem (48px)
mb-16: 4rem (64px)
mb-20: 5rem (80px)
```

## 📐 Grid Layouts

### 2-Column Grid
```html
<div class="grid-2">
  <!-- 2 columns on md+, 1 column on mobile -->
</div>
```

### 3-Column Grid
```html
<div class="grid-3">
  <!-- 3 columns on lg+, 2 on md, 1 on mobile -->
</div>
```

### 4-Column Grid
```html
<div class="grid-4">
  <!-- 4 columns on lg+, 2 on sm+, 1 on mobile -->
</div>
```

## ✨ Animations

### Fade In
```css
.animate-fade-in
/* Duration: 0.6s, Easing: ease-out */
```

### Slide Up
```css
.animate-slide-up
/* Duration: 0.7s, Easing: ease-out */
/* Translates from Y+30px */
```

### Animation Delays
```css
.animate-delay-100  /* 100ms delay */
.animate-delay-200  /* 200ms delay */
.animate-delay-300  /* 300ms delay */
.animate-delay-400  /* 400ms delay */
```

### Usage Pattern
```html
<div class="animate-fade-in">
  <div class="animate-slide-up animate-delay-100">Content 1</div>
  <div class="animate-slide-up animate-delay-200">Content 2</div>
  <div class="animate-slide-up animate-delay-300">Content 3</div>
</div>
```

## 🎭 Background Patterns

### Tech Grid
```css
.bg-tech-grid
/* Light cyan grid pattern for technical sections */
```

### Hero Gradient
```css
.bg-hero-gradient
/* Dark navy gradient for hero sections */
```

## 📱 Responsive Design

### Mobile First Approach
Always design for mobile first, then enhance for larger screens.

### Breakpoint Usage
```css
/* Mobile: Base styles (no prefix) */
text-base

/* Tablet: md (768px+) */
md:text-lg

/* Desktop: lg (1024px+) */
lg:text-xl

/* Large Desktop: xl (1280px+) */
xl:text-2xl
```

### Common Patterns
```html
<!-- Stack on mobile, side-by-side on desktop -->
<div class="flex flex-col lg:flex-row">

<!-- Full width on mobile, half on desktop -->
<div class="w-full lg:w-1/2">

<!-- Hide on mobile, show on desktop -->
<div class="hidden lg:block">
```

## ♿ Accessibility Guidelines

### Color Contrast
- Body text: Minimum 4.5:1 contrast ratio
- Large text: Minimum 3:1 contrast ratio
- Interactive elements: Clear focus indicators

### Semantic HTML
```html
<!-- Use proper heading hierarchy -->
<h1> → <h2> → <h3>

<!-- Use semantic elements -->
<header>, <nav>, <main>, <section>, <article>, <footer>

<!-- Add ARIA labels -->
<button aria-label="Close menu">
```

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Logical tab order
- Visible focus states

### Screen Readers
- Alt text for all images
- Descriptive link text
- ARIA labels for icon buttons

## 📋 Component Checklist

When creating new components:
- [ ] Mobile-responsive
- [ ] Keyboard accessible
- [ ] ARIA labels added
- [ ] Hover states defined
- [ [ ] Focus states visible
- [ ] Uses design tokens (colors, spacing)
- [ ] Follows typography scale
- [ ] Animations are subtle
- [ ] Loading states considered

## 🎯 Design Principles

1. **Clarity**: Every element should have a clear purpose
2. **Consistency**: Reuse patterns and components
3. **Hierarchy**: Guide users through content with visual weight
4. **Whitespace**: Let content breathe
5. **Performance**: Optimize for fast loading
6. **Accessibility**: Design for everyone

## 📖 Usage Examples

### Section Header Pattern
```html
<div class="text-center max-w-3xl mx-auto mb-16">
  <span class="caption-text text-accent-600 mb-4 block">
    SECTION LABEL
  </span>
  <h2 class="text-display-md font-display text-primary-900 mb-6">
    Section Headline
  </h2>
  <p class="text-xl text-neutral-600 leading-relaxed">
    Section description text that provides context.
  </p>
</div>
```

### Card with Icon Pattern
```html
<app-card variant="feature" hoverable="true">
  <div class="w-14 h-14 rounded-lg bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center mb-6">
    <svg class="w-7 h-7 text-white"><!-- icon --></svg>
  </div>
  <h3 class="text-2xl font-display font-semibold text-primary-900 mb-4">
    Card Title
  </h3>
  <p class="text-neutral-600 leading-relaxed">
    Card description
  </p>
</app-card>
```

## 🔄 Updates and Maintenance

This design system should be:
- Reviewed quarterly
- Updated when new patterns emerge
- Documented when components are added
- Referenced by all developers

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Maintained By**: AlgoTech Solutions Design Team
