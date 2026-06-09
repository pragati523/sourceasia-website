import { motion } from 'framer-motion'
import { slideUpVariant, premiumHoverLift } from '../animations/framerVariants'

// Reusable Button component with multiple variants - Premium SaaS styling
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  ...props
}) => {
  const baseClasses = 'font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2'

  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 shadow-md hover:shadow-lg hover:shadow-primary-400/30',
    secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 shadow-md hover:shadow-lg hover:shadow-secondary-400/30',
    outline: 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50 hover:border-primary-600',
    ghost: 'text-primary-600 hover:text-primary-700 hover:bg-primary-50/50',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <motion.button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      disabled={disabled}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  )
}

// Card component - Premium glassmorphism with light background
export const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div
      className={`bg-white/80 backdrop-blur-md border border-primary-100/40 rounded-2xl p-6 ${hover ? 'hover:border-primary-200 hover:bg-white hover:shadow-md hover:shadow-primary-300/20' : 'shadow-sm'} transition-all duration-300 ${className}`}
      variants={slideUpVariant}
      {...(hover && premiumHoverLift)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

import React from 'react'

// Section container - Premium light theme variants
export const Section = React.forwardRef(({
  children,
  className = '',
  variant = 'default',
  ...props
}, ref) => {
  const variants = {
    default: 'bg-white',
    light: 'bg-primary-50',
    gradient: 'bg-gradient-to-br from-white via-primary-50 to-white',
    greenGradient: 'bg-gradient-to-br from-primary-50 via-accent-50 to-primary-100',
  }

  return (
    <section ref={ref} className={`${variants[variant]} py-16 md:py-24 lg:py-32 ${className}`} {...props}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
})
Section.displayName = 'Section'

// Container
export const Container = ({ children, className = '', ...props }) => {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      {children}
    </div>
  )
}

// Badge component - Premium styling
export const Badge = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const variants = {
    primary: 'bg-primary-100 text-primary-700 border border-primary-200',
    secondary: 'bg-secondary-100 text-secondary-700 border border-secondary-200',
    success: 'bg-accent-100 text-accent-700 border border-accent-200',
    outline: 'bg-transparent text-primary-600 border border-primary-300',
  }

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  return (
    <span className={`inline-block rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </span>
  )
}

// Heading component
export const Heading = ({ children, level = 1, className = '', variant = 'primary', ...props }) => {
  const headingClasses = {
    1: 'text-4xl md:text-5xl lg:text-6xl font-bold',
    2: 'text-3xl md:text-4xl lg:text-5xl font-bold',
    3: 'text-2xl md:text-3xl lg:text-4xl font-bold',
    4: 'text-xl md:text-2xl lg:text-3xl font-bold',
    5: 'text-lg md:text-xl lg:text-2xl font-semibold',
    6: 'text-base md:text-lg font-semibold',
  }

  const variants_map = {
    primary: 'text-secondary-900',
    secondary: 'text-primary-600',
    gradient: 'bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent',
  }

  const Tag = `h${level}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      <Tag className={`${headingClasses[level]} ${variants_map[variant]} leading-tight ${className}`} {...props}>
        {children}
      </Tag>
    </motion.div>
  )
}

// Text component - Premium light theme
export const Text = ({ children, variant = 'body', size = 'base', className = '', ...props }) => {
  const variants = {
    body: 'text-secondary-700',
    muted: 'text-secondary-500',
    light: 'text-secondary-600',
  }

  const sizes = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  }

  return (
    <p className={`${variants[variant]} ${sizes[size]} leading-relaxed ${className}`} {...props}>
      {children}
    </p>
  )
}

// Gradient text - Premium green gradient
export const GradientText = ({ children, className = '', ...props }) => {
  return (
    <span className={`bg-gradient-to-r from-primary-600 via-accent-500 to-primary-500 bg-clip-text text-transparent ${className}`} {...props}>
      {children}
    </span>
  )
}
