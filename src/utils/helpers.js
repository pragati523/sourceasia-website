// Form validation utilities
export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const validatePhone = (phone) => {
  return /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/.test(phone)
}

export const validateRequired = (value) => {
  return value && value.trim().length > 0
}

// Classname helper
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ')
}

// Debounce function
export const debounce = (func, delay) => {
  let timeoutId
  return function (...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

// Throttle function
export const throttle = (func, delay) => {
  let timeoutId
  let lastRun = Date.now()
  return function (...args) {
    if (Date.now() - lastRun >= delay) {
      func(...args)
      lastRun = Date.now()
    } else {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => func(...args), delay)
    }
  }
}

// Format number with commas
export const formatNumber = (num) => {
  return num.toLocaleString('en-US')
}

// Animate scrollTop
export const scrollToTop = (smooth = true) => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto',
  })
}

// Get scroll percentage
export const getScrollPercentage = () => {
  const height = document.documentElement.scrollHeight - window.innerHeight
  return height > 0 ? (window.scrollY / height) * 100 : 0
}

// Detect device type
export const getDeviceType = () => {
  const width = window.innerWidth
  if (width < 640) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

// Sleep utility
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Copy to clipboard
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    return false
  }
}

// Generate unique ID
export const generateId = () => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}
