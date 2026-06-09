import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Scroll reveal animation
export const scrollReveal = (element, options = {}) => {
  if (!element) return

  const {
    duration = 0.8,
    delay = 0,
    stagger = 0,
    x = 0,
    y = 100,
    opacity = 0,
    ...rest
  } = options

  gsap.fromTo(
    element,
    {
      opacity,
      x,
      y,
    },
    {
      opacity: 1,
      x: 0,
      y: 0,
      duration,
      delay,
      stagger,
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'top 20%',
        markers: false,
      },
      ...rest,
    }
  )
}

// Parallax effect
export const parallaxEffect = (element, options = {}) => {
  if (!element) return

  const { speed = 0.5, ...rest } = options

  gsap.to(element, {
    y: (i, target) => {
      const distance = window.innerHeight - target.getBoundingClientRect().top
      return distance * -speed
    },
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
      markers: false,
      ...rest,
    },
  })
}

// Horizontal scroll animation
export const horizontalScroll = (container, panel, options = {}) => {
  if (!container || !panel) return

  const { duration = 1 } = options

  gsap.to(panel, {
    x: () => -(panel.scrollWidth - window.innerWidth),
    duration,
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      markers: false,
      pin: true,
    },
  })
}

// Animated counter
export const animateCounter = (element, endValue, options = {}) => {
  if (!element) return

  const { duration = 2, decimals = 0, ...rest } = options

  const obj = { count: 0 }

  gsap.to(obj, {
    count: endValue,
    duration,
    onUpdate: () => {
      element.textContent = obj.count.toFixed(decimals)
    },
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      once: true,
      markers: false,
    },
    ...rest,
  })
}

// Stagger animation
export const staggerChildren = (container, options = {}) => {
  if (!container) return

  const {
    duration = 0.6,
    stagger = 0.1,
    y = 30,
    opacity = 0,
    ...rest
  } = options

  const children = container.querySelectorAll('[data-stagger]')

  gsap.fromTo(
    children,
    {
      opacity,
      y,
    },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        markers: false,
      },
      ...rest,
    }
  )
}

// Text animation (char by char)
export const charAnimation = (element, options = {}) => {
  if (!element) return

  const { duration = 1, stagger = 0.05 } = options
  const text = element.textContent
  element.innerHTML = text
    .split('')
    .map((char) => `<span style="display:inline-block">${char}</span>`)
    .join('')

  const chars = element.querySelectorAll('span')

  gsap.fromTo(
    chars,
    { opacity: 0, y: 10 },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease: 'back.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
        markers: false,
      },
    }
  )
}

// Pin animation
export const pinElement = (element, duration = 1) => {
  if (!element) return

  gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: 'top center',
      end: `+=${duration * 1000}`,
      pin: true,
      scrub: 1,
      markers: false,
    },
  })
}

// Flip animation
export const flipAnimation = (element, options = {}) => {
  if (!element) return

  const { duration = 0.6 } = options

  gsap.to(element, {
    rotationY: 360,
    duration,
    ease: 'back.inOut',
  })
}
