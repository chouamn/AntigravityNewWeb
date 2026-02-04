# AlgoTech Solutions - Enterprise Consulting Website

A modern, professional B2B consulting website built with Angular 17 and Tailwind CSS for AlgoTech Solutions LLC.

## 🎯 Project Overview

This is a production-ready enterprise website featuring:
- Modern, clean design with AlgoTech brand colors (Navy Blue & Cyan)
- Responsive, mobile-first layout
- Component-based architecture
- Accessibility-friendly markup
- Professional, non-placeholder content

## 🏗️ Architecture

### Folder Structure
```
src/
 ├── app/
 │   ├── core/                    # Core module (singleton services, guards, layout)
 │   │   ├── services/            # Business logic services
 │   │   ├── models/              # TypeScript interfaces/models
 │   │   └── layout/              # Layout components (header, footer)
 │   ├── shared/                  # Shared module (reusable across features)
 │   │   ├── components/          # Shared business components
 │   │   └── ui/                  # Pure UI components (button, card)
 │   ├── pages/                   # Feature modules (routable pages)
 │   │   └── home/                # Home page with sections
 │   │       ├── hero/
 │   │       ├── services/
 │   │       ├── industries/
 │   │       ├── case-studies/
 │   │       ├── insights/
 │   │       └── testimonials/
 │   ├── app-routing.module.ts    # Main routing configuration
 │   └── app.module.ts            # Root module
 ├── assets/                      # Static assets (images, icons, fonts)
 └── styles/                      # Global styles (Tailwind, theme files)
```

## 🎨 Design System

### Brand Colors
- **Primary (Navy Blue)**: `#1e3a5f` - Main brand color from logo
- **Accent (Cyan)**: `#00c3e6` - Tech elements color from logo
- **Neutral (Grays)**: Warm gray palette for text and backgrounds
- **Silver**: `#c0c0c0` - From logo rings

### Typography
- **Display Font**: DM Serif Display - Elegant serif for headlines
- **Body Font**: Instrument Sans - Clean, professional sans-serif
- **Monospace**: JetBrains Mono - For technical content

### Typography Scale
- **Display XL**: 4.5rem (Hero headlines)
- **Display LG**: 3.75rem (Section headlines)
- **Display MD**: 3rem (Sub-headlines)
- **H1-H6**: Standard heading hierarchy
- **Body**: 1rem (base text)
- **Caption**: 0.8125rem (small text)

### Button Styles
```html
<!-- Primary Button -->
<button class="btn btn-primary">Get Started</button>

<!-- Secondary Button -->
<button class="btn btn-secondary">Learn More</button>

<!-- Outline Button -->
<button class="btn btn-outline">View All</button>
```

### Card Styles
```html
<!-- Default Card -->
<app-card [variant]="'default'">Content</app-card>

<!-- Feature Card -->
<app-card [variant]="'feature'">Content</app-card>

<!-- Elevated Card -->
<app-card [variant]="'elevated'">Content</app-card>
```

### Spacing Rules
- **Section Padding**: `py-20 lg:py-30` (5rem / 7.5rem)
- **Large Section**: `py-26 lg:py-38` (6.5rem / 9.5rem)
- **Container**: Max-width 7xl (80rem) with responsive padding
- **Grid Gaps**: 8-12 units (2-3rem)

### Grid Layouts
```css
/* 2-column grid */
.grid-2 { grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 }

/* 3-column grid */
.grid-3 { grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 }

/* 4-column grid */
.grid-4 { grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 }
```

## 📱 Responsive Breakpoints
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

## 🧩 Homepage Sections

1. **Hero Section**
   - Value-driven headline
   - Two CTA buttons
   - Key statistics grid
   - Tech grid background pattern

2. **Services Section**
   - 6 service cards with icons
   - Key capabilities listed
   - Hover effects and animations

3. **Industries Section**
   - 6 industry verticals
   - Solutions for each industry
   - Global statistics

4. **Case Studies Section**
   - Tabbed interface
   - Challenge-Solution-Outcomes format
   - Quantifiable metrics sidebar

5. **Insights Section**
   - 4 thought leadership pieces
   - Newsletter subscription
   - Author and meta information

6. **Testimonials Section**
   - Client quotes
   - Logo wall
   - Trust indicators

7. **Footer CTA Section**
   - Strong call-to-action
   - Multi-column footer
   - Social links

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Angular CLI 17+

### Installation
```bash
# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build
```

### Development Server
Navigate to `http://localhost:4200/`

## ♿ Accessibility Features
- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Alt text for images
- Sufficient color contrast ratios

## 📐 Design Consistency Guidelines

### Color Usage
- Use primary colors for main brand elements
- Accent colors for CTAs and highlights
- Neutral colors for text and backgrounds
- Maintain 4.5:1 contrast ratio minimum

### Component Patterns
- All interactive elements must have hover states
- Cards should have consistent padding
- Maintain visual hierarchy through typography
- Use animations sparingly for emphasis

### Content Guidelines
- Headlines should be action-oriented
- Use specific metrics and outcomes
- Avoid generic placeholder text
- Maintain professional, confident tone

## 🔧 Tech Stack
- **Framework**: Angular 17
- **Styling**: Tailwind CSS 3.3.6
- **Build**: Angular CLI
- **Fonts**: Google Fonts (DM Serif Display, Instrument Sans)

## 📄 License
Copyright © 2026 AlgoTech Solutions LLC. All rights reserved.

## 👥 Contact
For questions or support regarding this website implementation, contact the AlgoTech Solutions development team.
