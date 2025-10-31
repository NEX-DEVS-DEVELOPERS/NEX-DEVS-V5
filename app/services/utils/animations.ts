/**
 * Reusable Framer Motion animation variants for service pages
 * Optimized for scroll-triggered animations with smooth easing
 */

import { Variants } from 'framer-motion'

// Viewport configuration for all animations
export const viewport = {
  once: true,
  amount: 0.3,
  margin: "0px 0px -100px 0px"
}

// Fade in from bottom with slide
export const fadeInUp: Variants = {
  initial: { 
    opacity: 0, 
    y: 60 
  },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Fade in from left
export const fadeInLeft: Variants = {
  initial: { 
    opacity: 0, 
    x: -60 
  },
  whileInView: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Fade in from right
export const fadeInRight: Variants = {
  initial: { 
    opacity: 0, 
    x: 60 
  },
  whileInView: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Scale in with fade
export const scaleIn: Variants = {
  initial: { 
    opacity: 0, 
    scale: 0.8 
  },
  whileInView: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Smooth slide from bottom (less distance than fadeInUp)
export const slideInUp: Variants = {
  initial: { 
    opacity: 0, 
    y: 40 
  },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Container for staggered children animations
export const staggerContainer: Variants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
}

// Fast stagger for grids
export const staggerContainerFast: Variants = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05
    }
  }
}

// Item for staggered container
export const staggerItem: Variants = {
  initial: { 
    opacity: 0, 
    y: 30 
  },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Fade in only (no movement)
export const fadeIn: Variants = {
  initial: { 
    opacity: 0 
  },
  whileInView: { 
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

// Rotate and fade in (for icons)
export const rotateIn: Variants = {
  initial: { 
    opacity: 0, 
    rotate: -10,
    scale: 0.9
  },
  whileInView: { 
    opacity: 1, 
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.34, 1.56, 0.64, 1]
    }
  }
}

// Blur in effect
export const blurIn: Variants = {
  initial: { 
    opacity: 0,
    filter: 'blur(10px)'
  },
  whileInView: { 
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
}

// Expand width animation
export const expandWidth: Variants = {
  initial: { 
    width: 0,
    opacity: 0
  },
  whileInView: { 
    width: '100%',
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Sequential reveal (for timeline/process steps)
export const sequentialReveal: Variants = {
  initial: { 
    opacity: 0, 
    x: -30 
  },
  whileInView: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Hero text animation (larger movement)
export const heroText: Variants = {
  initial: { 
    opacity: 0, 
    y: 80,
    scale: 0.95
  },
  animate: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  }
}

// Hero icon animation
export const heroIcon: Variants = {
  initial: { 
    opacity: 0, 
    scale: 0.5,
    rotate: -20
  },
  animate: { 
    opacity: 1, 
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.8,
      delay: 0.2,
      ease: [0.34, 1.56, 0.64, 1]
    }
  }
}

// Glow pulse animation (for hover states)
export const glowPulse = {
  scale: [1, 1.02, 1],
  boxShadow: [
    '0 0 15px rgba(168, 85, 247, 0.15)',
    '0 0 25px rgba(168, 85, 247, 0.3)',
    '0 0 15px rgba(168, 85, 247, 0.15)'
  ],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut"
  }
}

