/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // UnionMorePerfect Official Design System Colors
        // Primary Palette
        'deep-purple': {
          DEFAULT: '#4A1A5C',
          50: '#F3E8FF',
          100: '#E9D5FF', 
          200: '#D8B4FE',
          300: '#C084FC',
          400: '#A855F7',
          500: '#9333EA',
          600: '#7C2D12',
          700: '#6B21A8',
          800: '#581C87',
          900: '#4A1A5C',
        },
        'light-gray': {
          DEFAULT: '#E5E5E5',
          50: '#F9F9F9',
          100: '#F3F3F3',
          200: '#E5E5E5',
          300: '#D6D6D6',
          400: '#C7C7C7',
          500: '#B8B8B8',
          600: '#A9A9A9',
          700: '#9A9A9A',
          800: '#8B8B8B',
          900: '#7C7C7C',
        },
        'soft-cream': {
          DEFAULT: '#F8F6F0',
          50: '#F8F6F0',
          100: '#F5F3ED',
          200: '#F0EDE5',
          300: '#E8E3D8',
          400: '#DDD6C7',
          500: '#CFC5B0',
          600: '#B8AB91',
          700: '#9A8B6F',
          800: '#7C6E56',
          900: '#65574A',
        },
        'warm-gold': {
          DEFAULT: '#F5A623',
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A', 
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F5A623',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
          900: '#78350F',
        },
        'cool-slate': {
          DEFAULT: '#5A6572',
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#5A6572',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
        
        // Secondary Palette
        'dark-violet': {
          DEFAULT: '#2E5B4A',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#2E5B4A',
          800: '#115E59',
          900: '#134E4A',
        },
        'ice-blue': {
          DEFAULT: '#B8E0FF',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#B8E0FF',
        },
        'bright-indigo': {
          DEFAULT: '#6C7CE8',
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          300: '#A5B4FC',
          400: '#818CF8',
          500: '#6C7CE8',
          600: '#4F46E5',
          700: '#4338CA',
          800: '#3730A3',
          900: '#312E81',
        },
        'lavender': {
          DEFAULT: '#D4A5D4',
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
          400: '#F472B6',
          500: '#EC4899',
          600: '#DB2777',
          700: '#BE185D',
          800: '#9D174D',
          900: '#D4A5D4',
        },
        
        // Government level semantic colors
        government: {
          federal: '#4A1A5C',      // Deep Purple
          state: '#6C7CE8',        // Bright Indigo  
          local: '#2E5B4A',        // Dark Violet
          civic: '#F5A623',        // Warm Gold
        },
        
        // Union More Perfect Brand Colors (legacy support)
        'ump': {
          'purple': '#4A1A5C',     // Updated to match Deep Purple
          'purple-light': '#6C7CE8', // Updated to match Bright Indigo
          'purple-dark': '#2E5B4A',   // Updated to match Dark Violet
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}