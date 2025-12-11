// UnionMorePerfect Design System Colors
// Based on the official color palette specification

export const themeColors = {
  // Primary Palette
  primary: {
    deepPurple: '#4A1A5C',     // Deep Purple - Primary brand color
    lightGray: '#E5E5E5',      // Light Gray - Background and borders
    white: '#FFFFFF',          // White - Base background
    softCream: '#F8F6F0',      // Soft Cream - Warm background
    warmGold: '#F5A623',       // Warm Gold - Accent and highlights
    coolSlate: '#5A6572',      // Cool Slate - Secondary text
    black: '#000000'           // Black - Primary text
  },
  
  // Secondary Palette
  secondary: {
    deepPurple: '#4A1A5C',     // Deep Purple (same as primary)
    darkViolet: '#2E5B4A',     // Dark Violet - Secondary actions
    iceBlue: '#B8E0FF',        // Ice Blue - Information states
    brightIndigo: '#6C7CE8',   // Bright Indigo - Links and interactive
    lavender: '#D4A5D4'        // Lavender - Soft accents
  },

  // Semantic Colors (derived from palette)
  semantic: {
    success: '#2E5B4A',        // Dark Violet for success states
    info: '#B8E0FF',           // Ice Blue for information
    warning: '#F5A623',        // Warm Gold for warnings
    error: '#DC2626',          // Standard red for errors (not in palette, but needed)
    link: '#6C7CE8'            // Bright Indigo for links
  },

  // Government Level Colors (using palette colors)
  government: {
    federal: '#4A1A5C',        // Deep Purple for federal
    state: '#6C7CE8',          // Bright Indigo for state  
    local: '#2E5B4A',          // Dark Violet for local
    civic: '#F5A623'           // Warm Gold for civic engagement
  }
};

// Color utility functions
export const getColorVariants = (baseColor: string) => {
  // Generate lighter and darker variants
  // This is a simplified version - in production you'd use a color manipulation library
  return {
    50: `${baseColor}0D`,   // 5% opacity
    100: `${baseColor}1A`,  // 10% opacity
    200: `${baseColor}33`,  // 20% opacity
    300: `${baseColor}4D`,  // 30% opacity
    400: `${baseColor}66`,  // 40% opacity
    500: baseColor,         // Base color
    600: baseColor,         // Slightly darker (simplified)
    700: baseColor,         // Darker (simplified)
    800: baseColor,         // Much darker (simplified)
    900: baseColor          // Darkest (simplified)
  };
};

// Tailwind-compatible color configuration
export const tailwindColors = {
  'deep-purple': themeColors.primary.deepPurple,
  'light-gray': themeColors.primary.lightGray,
  'soft-cream': themeColors.primary.softCream,
  'warm-gold': themeColors.primary.warmGold,
  'cool-slate': themeColors.primary.coolSlate,
  'dark-violet': themeColors.secondary.darkViolet,
  'ice-blue': themeColors.secondary.iceBlue,
  'bright-indigo': themeColors.secondary.brightIndigo,
  'lavender': themeColors.secondary.lavender
};

// Component-specific color mappings
export const componentColors = {
  budget: {
    primary: themeColors.primary.deepPurple,
    accent: themeColors.primary.warmGold,
    background: themeColors.primary.softCream,
    text: themeColors.primary.black
  },
  civic: {
    primary: themeColors.secondary.brightIndigo,
    accent: themeColors.primary.warmGold,
    background: themeColors.secondary.iceBlue,
    text: themeColors.primary.black
  },
  account: {
    primary: themeColors.secondary.darkViolet,
    accent: themeColors.secondary.lavender,
    background: themeColors.primary.softCream,
    text: themeColors.primary.coolSlate
  },
  articles: {
    primary: themeColors.primary.warmGold,
    accent: themeColors.secondary.brightIndigo,
    background: themeColors.primary.white,
    text: themeColors.primary.black
  },
  calendar: {
    primary: themeColors.secondary.lavender,
    accent: themeColors.primary.deepPurple,
    background: themeColors.primary.lightGray,
    text: themeColors.primary.coolSlate
  }
};