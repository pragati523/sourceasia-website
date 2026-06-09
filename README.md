# SourceAsia - Premium Supply Chain Automation Website

A premium, animation-rich redesign of SourceAsia built with React, Vite, Tailwind CSS, Framer Motion, and GSAP. This is a next-generation experience designed to feel modern, futuristic, trustworthy, and conversion-focused.

## 🚀 Tech Stack

- **React.js** (JavaScript only, no TypeScript)
- **Vite** - Next-generation bundler
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - React animation library
- **GSAP + ScrollTrigger** - Advanced scroll animations
- **React Router DOM** - Client-side routing
- **React Icons** - Icon library

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── BaseComponents.jsx
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── PageSections.jsx
│   ├── VideoComponents.jsx
│   └── index.js
├── pages/               # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Industries.jsx
│   └── Contact.jsx
├── layouts/             # Layout wrappers
│   └── MainLayout.jsx
├── animations/          # Animation utilities
│   ├── gsapAnimations.js
│   └── framerVariants.js
├── hooks/               # Custom React hooks
│   └── index.js
├── data/                # Content & configuration data
│   ├── contentData.js
│   └── videoConfig.js
├── utils/               # Utility functions
│   └── helpers.js
├── assets/              # Static assets
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## 🎬 Video Integration

Videos are managed through Cloudinary with strategic segmentation:

- **Hero Section**: Strongest visual segment for opening impact
- **About Section**: Collaboration and growth narrative
- **Services Section**: Technology and innovation focus
- **Process Sections**: Different stages (Discovery → Support)
- **CTA Section**: Most inspiring segment for conversion

All videos feature:
- Autoplay, muted, and playsInline enabled
- Lazy loading for performance
- Cloudinary optimization
- Fallback for reduced-motion users

See `src/data/videoConfig.js` for video configuration.

## 🎨 Animations

### Framer Motion Components
- Scroll reveals
- Parallax effects
- Staggered animations
- Hover interactions
- Smooth page transitions

### GSAP Features
- Scroll-triggered animations
- Horizontal scrolling sections
- Text animations (char by char)
- Animated counters
- Magnetic CTA buttons

### Custom Hooks
- `useInView` - Detect viewport visibility
- `useScrollPosition` - Track scroll position
- `useParallax` - Apply parallax effects
- `useTypewriter` - Typewriter animation
- `useMousePosition` - Track cursor
- `usePrefersReducedMotion` - Accessibility
- `useCountAnimation` - Animate numbers

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Development Server**
```bash
npm run dev
```
Runs at http://localhost:5173

3. **Build for Production**
```bash
npm run build
```

4. **Preview Production Build**
```bash
npm run preview
```

## 📄 Pages & Sections

### Home
- Hero with video background
- Stats showcase
- Services preview
- Why Choose SourceAsia features
- Process timeline
- Industries overview
- Testimonials
- CTA section

### About
- Company story
- Mission, Vision, Values
- Leadership team
- Timeline
- CTA section

### Services
- SourceStock (Inventory Automation)
- BINTRIX ERP (Enterprise Resource Planning)
- VMI Solutions (Vendor-Managed Inventory)
- Data Integration (Unified Analytics)

### Industries
- Manufacturing
- Automotive
- Pharma & Healthcare
- Electronics & Semiconductors

### Contact
- Contact form with validation
- Company details
- Social links
- 24/7 support information
- Map placeholder

## 🎯 Key Features

### Responsive Design
- Mobile, tablet, and desktop optimized
- Fluid typography and spacing
- Touch-friendly interactions

### Performance
- Code splitting with lazy loading
- Optimized bundle size
- GSAP ScrollTrigger for smooth scroll animations
- Cloudinary for optimized video delivery

### Accessibility
- ARIA labels on interactive elements
- Keyboard navigation support
- Semantic HTML
- Reduced motion preference detection
- Color contrast compliance

### SEO Friendly
- Semantic HTML structure
- Meta tags in index.html
- Open Graph ready
- Fast loading times

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: { /* Blue palette */ },
  secondary: { /* Purple palette */ },
  dark: { /* Gray/dark palette */ }
}
```

### Fonts
Add custom fonts in `index.css` and configure in Tailwind config.

### Videos
Update `src/data/videoConfig.js` with new Cloudinary URLs:

```javascript
export const VIDEO_SEGMENTS = {
  hero: {
    url: 'https://res.cloudinary.com/...',
    thumbnail: '...',
    duration: 6,
  }
}
```

### Content
Update content in `src/data/contentData.js`:
- Services data
- Industries information
- Testimonials
- Team members
- Process steps

## 🔧 Configuration Files

- **vite.config.js** - Vite bundler configuration
- **tailwind.config.js** - Tailwind CSS customization
- **postcss.config.js** - PostCSS plugins
- **.eslintrc.json** - ESLint rules
- **package.json** - Dependencies and scripts

## 📚 Component Examples

### Using Base Components
```jsx
import { Heading, Text, Button, Card, Section } from '@/components'

export function MyComponent() {
  return (
    <Section>
      <Heading level={1}>Welcome</Heading>
      <Text>This is a paragraph</Text>
      <Button>Click me</Button>
    </Section>
  )
}
```

### Using Animations
```jsx
import { motion } from 'framer-motion'
import { slideUpVariant } from '@/animations/framerVariants'

export function AnimatedCard() {
  return (
    <motion.div variants={slideUpVariant} initial="hidden" whileInView="visible">
      <Card>Content here</Card>
    </motion.div>
  )
}
```

### Using Hooks
```jsx
import { useInView, useScrollPosition } from '@/hooks'

export function MyComponent() {
  const [ref, isInView] = useInView({ once: true })
  const scrollPos = useScrollPosition()

  return <div ref={ref}>{isInView && <p>Visible!</p>}</div>
}
```

## ⚡ Performance Optimization

### Current Optimizations
- Lazy component loading with React.lazy
- Cloudinary image & video optimization
- CSS minification and optimization
- JavaScript tree-shaking
- Automatic code splitting

### Best Practices
1. Use lazy loading for images
2. Leverage `useInView` hook for scroll-triggered animations
3. Implement image optimization via Cloudinary
4. Use code splitting for routes
5. Monitor Lighthouse scores regularly

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Netlify
```bash
netlify deploy
```

### GitHub Pages
```bash
npm run build
# Deploy dist/ folder
```

## 📊 Lighthouse Targets
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 100

## 🐛 Troubleshooting

### Animations Not Working
- Check if GSAP is installed: `npm list gsap`
- Verify ScrollTrigger is registered in gsapAnimations.js
- Check browser console for errors

### Videos Not Loading
- Verify Cloudinary URLs are correct
- Check internet connection
- Ensure Cloudinary cloud name is accurate
- Test video URL directly in browser

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📝 Notes

- No TypeScript or Next.js (as per requirements)
- All animations maintain 60fps performance
- Mobile-first responsive design
- Dark theme with accent colors (primary: blue, secondary: purple)

## 📞 Support

For issues or questions about this implementation, refer to the respective documentation:
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP](https://greensock.com/gsap/)

## 📄 License

Created for SourceAsia - All rights reserved.

---

**Build Date**: 2024
**Version**: 1.0.0
**React**: 18.2.0
**Vite**: 5.0.0
