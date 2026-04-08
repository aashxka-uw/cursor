# Creative Portfolio — Alex Mercer

A production-quality creative portfolio website built with React + TypeScript + Tailwind CSS. Implements a strict Brutalist design system with JetBrains Mono typography, sharp edges, and an accent-driven color palette.

## Stack

- **React 19** + **TypeScript**
- **Tailwind CSS v3** — utility-first styling
- **Vite** — fast build tooling with code splitting
- **Phosphor Icons** — 9,000+ icon library
- **react-helmet-async** — SEO and Open Graph tags

## Project Structure

```
src/
├── tokens/            # Design tokens as TypeScript constants
│   ├── colors.ts      # Full color system
│   ├── typography.ts  # Type scale
│   ├── spacing.ts     # Spacing scale + layout + component sizing
│   └── motion.ts      # Easing curves and durations
├── components/
│   ├── ui/            # Atomic components
│   │   ├── Button.tsx      # Primary / Secondary / Ghost variants
│   │   ├── Input.tsx       # Input + Textarea with validation states
│   │   ├── Badge.tsx       # Category badges
│   │   └── MetricCard.tsx  # KPI/stats card
│   └── layout/        # Structural components
│       ├── Navigation.tsx  # Fixed header, active section tracking, mobile hamburger
│       ├── Hero.tsx        # Full-viewport hero with animated entrance
│       ├── Projects.tsx    # 8-project grid + expandable case study modal
│       ├── About.tsx       # Portrait, bio, skills, experience timeline
│       ├── Contact.tsx     # Form with validation + social links
│       ├── Footer.tsx      # Copyright, social icons, back-to-top
│       ├── Container.tsx   # Max-width layout container
│       ├── Section.tsx     # Section wrapper + SectionHeader
│       └── Meta.tsx        # SEO + Open Graph + JSON-LD structured data
├── data/              # Realistic placeholder content
│   ├── projects.ts    # 8 portfolio projects with full case study data
│   └── personal.ts    # Bio, skills, experience, social links
├── hooks/
│   ├── useActiveSection.ts  # IntersectionObserver for nav active state
│   └── useScrollReveal.ts   # Scroll-triggered reveal animations
├── types/index.ts     # TypeScript interfaces
└── styles/globals.css # CSS custom properties + global resets + utilities
```

## Design System

Implements a **Brutalist** aesthetic:
- **Color**: `#FFFFFF` primary + `#FF3B00` accent on `#111110` background
- **Typography**: JetBrains Mono — single font system, 7-step type scale
- **Surfaces**: 0px border radius everywhere — hard geometric edges
- **Borders**: 2px solid at 30% opacity — primary visual separation
- **Elevation**: Flat design — no decorative shadows
- **Motion**: Snappy — 40ms micro, 60ms base, 100ms medium, 150ms large
- **Easing**: `cubic-bezier(0,.9,.1,1)` for all enter transitions

## Features

- Minimal fixed navigation with scroll-spy active state and mobile hamburger menu
- Hero section with staggered entrance animation and grid background
- 8-project grid (3-column desktop, 2 tablet, 1 mobile) with hover lift
- Full case study modal with process images, metrics, and prev/next navigation
- About section with portrait, bio, skills grid, and experience timeline
- Contact form with live validation and success state
- Scroll reveal animations with 20ms stagger via IntersectionObserver
- Skip-to-content link for keyboard accessibility
- WCAG AA focus indicators (outline 2px #FF3B00)
- SEO: semantic HTML, meta tags, Open Graph, Twitter Card, JSON-LD
- Code splitting: React, Phosphor Icons, and Helmet in separate chunks

## Development

```bash
cd portfolio
npm install
npm run dev       # http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Preview production build
```
