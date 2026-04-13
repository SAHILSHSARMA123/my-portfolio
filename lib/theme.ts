/**
 * Theme Configuration
 * 
 * Centralized color and styling configuration for the portfolio.
 * Update these values to customize the entire portfolio theme.
 */

export const theme = {
  // Primary Colors
  colors: {
    primary: {
      from: 'from-blue-400',
      to: 'to-purple-400',
      gradient: 'from-blue-400 to-purple-400',
    },
    secondary: {
      from: 'from-purple-500',
      to: 'to-pink-500',
      gradient: 'from-purple-500 to-pink-500',
    },
    accent: {
      light: 'purple-500/20',
      medium: 'purple-500/50',
      dark: 'purple-500',
      border: 'border-purple-500/30',
      borderHover: 'border-purple-500/60',
    },
    background: {
      dark: 'bg-slate-950',
      darker: 'bg-slate-900',
      card: 'from-slate-800/80 to-slate-900/80',
    },
    text: {
      primary: 'text-white',
      secondary: 'text-gray-300',
      tertiary: 'text-gray-400',
      muted: 'text-gray-500',
    },
  },

  // Animation Configuration
  animation: {
    duration: {
      fast: 0.3,
      normal: 0.5,
      slow: 0.8,
    },
    transition: {
      default: 'transition-all duration-300',
      smooth: 'transition-all duration-500',
    },
  },

  // Spacing
  spacing: {
    section: 'py-20',
    container: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  },

  // Breakpoints
  breakpoints: {
    mobile: 'sm',
    tablet: 'md',
    desktop: 'lg',
  },
}

/**
 * Sample Color Theme Presets
 * Switch between different color schemes
 */

export const themes = {
  // Blue to Purple (Current)
  blueToPurple: {
    primary: 'from-blue-400 to-purple-400',
    secondary: 'from-purple-500 to-pink-500',
    accent: 'purple-500',
  },

  // Purple to Pink
  purpleToPink: {
    primary: 'from-purple-400 to-pink-400',
    secondary: 'from-pink-500 to-rose-500',
    accent: 'pink-500',
  },

  // Blue to Cyan
  blueToCyan: {
    primary: 'from-blue-400 to-cyan-400',
    secondary: 'from-cyan-500 to-teal-500',
    accent: 'cyan-500',
  },

  // Green to Teal
  greenToTeal: {
    primary: 'from-green-400 to-teal-400',
    secondary: 'from-teal-500 to-emerald-500',
    accent: 'teal-500',
  },

  // Red to Orange
  redToOrange: {
    primary: 'from-red-400 to-orange-400',
    secondary: 'from-orange-500 to-yellow-500',
    accent: 'orange-500',
  },
}

/**
 * Helper function to get theme colors
 */
export function getThemeColor(key: keyof typeof theme.colors) {
  return theme.colors[key]
}

/**
 * Animation Presets
 */
export const animationPresets = {
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  },
  fadeInLeft: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6 },
  },
  fadeInRight: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6 },
  },
  scaleIn: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 },
  },
  stagger: (delay: number = 0.1) => ({
    container: {
      staggerChildren: delay,
    },
  }),
}

/**
 * Shadow Presets
 */
export const shadows = {
  glow: 'shadow-lg shadow-purple-500/50',
  glowBlue: 'shadow-lg shadow-blue-500/50',
  glowPink: 'shadow-lg shadow-pink-500/50',
}

/**
 * Border Radius Presets
 */
export const borderRadius = {
  small: 'rounded-lg',
  medium: 'rounded-2xl',
  large: 'rounded-3xl',
  full: 'rounded-full',
}
