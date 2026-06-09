// Framer Motion animation variants
// Premium SaaS/Enterprise quality animations with scroll reveals and micro-interactions

// ============= ENTRANCE ANIMATIONS =============

export const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: (custom = 0) => ({
    opacity: 1,
    transition: { delay: custom * 0.1, duration: 0.5 },
  }),
}

export const slideInVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: (custom = 0) => ({
    opacity: 1,
    x: 0,
    transition: { delay: custom * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

export const slideUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.08, duration: 0.6, ease: 'easeOut' },
  }),
}

export const scaleInVariant = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (custom = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: custom * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

export const rotateInVariant = {
  hidden: { opacity: 0, rotate: -10 },
  visible: (custom = 0) => ({
    opacity: 1,
    rotate: 0,
    transition: { delay: custom * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

// ============= CONTAINER & STAGGER ANIMATIONS =============

export const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

export const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

// Premium stagger for lists
export const premiumListContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
      ease: 'easeOut',
    },
  },
}

export const premiumListItem = {
  hidden: { opacity: 0, x: -20, y: 20 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
}

// ============= HOVER & INTERACTION ANIMATIONS =============

export const hoverScale = {
  whileHover: { scale: 1.05, transition: { duration: 0.3 } },
  whileTap: { scale: 0.95 },
  transition: { type: 'spring', stiffness: 300, damping: 20 },
}

// Premium button/card hover with lift effect
export const premiumHoverLift = {
  whileHover: {
    scale: 1.02,
    y: -2,
    boxShadow: '0 10px 30px rgba(16, 185, 129, 0.15)',
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  whileTap: { scale: 0.98, y: 0 },
}

// Smooth hover glow effect
export const hoverGlow = {
  whileHover: {
    boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)',
    transition: { duration: 0.3 },
  },
}

export const tapPulse = {
  whileTap: { scale: 0.9 },
  transition: { type: 'spring', stiffness: 400 },
}

// ============= PAGE TRANSITIONS =============

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

// Premium page fade with blur effect
export const premiumPageTransition = {
  initial: { opacity: 0, y: 15, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -15, filter: 'blur(8px)' },
  transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
}

// ============= STAGGER CONTAINERS =============

export const staggerContainer = (staggerChildren, delayChildren) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
})

// ============= FLOATING & LOOPING ANIMATIONS =============

export const floatingVariant = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Smooth floating effect for premium feel
export const premiumFloating = {
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

export const pulseVariant = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Subtle pulse for premium CTAs
export const subtlePulse = {
  animate: {
    boxShadow: [
      '0 0 10px rgba(16, 185, 129, 0.3)',
      '0 0 20px rgba(16, 185, 129, 0.5)',
      '0 0 10px rgba(16, 185, 129, 0.3)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// ============= TEXT & REVEAL ANIMATIONS =============

export const textReveal = {
  hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
  visible: (custom = 0) => ({
    opacity: 1,
    clipPath: 'inset(0 0 0 0)',
    transition: {
      delay: custom * 0.05,
      duration: 0.5,
      ease: 'easeInOut',
    },
  }),
}

// Character by character reveal
export const charReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.03,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
}

// ============= SCROLL-BASED ANIMATIONS =============

export const scrollReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export const scrollVariant = {
  visible: { opacity: 1, y: 0 },
  hidden: { opacity: 0, y: 50 },
}

// Premium scroll reveal with stagger
export const premiumScrollReveal = (delay = 0) => ({
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
})

// ============= COUNTER & NUMBER ANIMATIONS =============

export const counterVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
}

// ============= GRADIENT & BACKGROUND ANIMATIONS =============

export const gradientShift = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// ============= BLOB & ORGANIC SHAPES =============

export const blobVariant = {
  animate: {
    x: [0, 20, -15, 0],
    y: [0, -15, 20, 0],
    scale: [1, 1.1, 0.95, 1],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// ============= CARD ANIMATIONS =============

// Premium card with enhanced hover
export const premiumCard = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  whileHover: {
    y: -4,
    boxShadow: '0 10px 30px rgba(16, 185, 129, 0.12)',
    transition: { duration: 0.3 },
  },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: 'easeOut' },
}

// ============= BACKDROP & GLASSMORPHISM =============

export const backdropFade = {
  hidden: { opacity: 0, backdropFilter: 'blur(0px)' },
  visible: {
    opacity: 1,
    backdropFilter: 'blur(4px)',
    transition: { duration: 0.3 },
  },
}

