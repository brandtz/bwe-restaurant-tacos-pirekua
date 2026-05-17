/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Tokens are wired at runtime from restaurant.config.ts via theme.ts.
        // These are the Tacos Pirekua defaults so the template renders out-of-the-box.
        brand: {
          primary: '#D4941A',
          secondary: '#E05A42',
          accent: '#2B4B8C',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#FFF3DC',
          bg: '#FDF6EC',
          border: '#E8D5B0',
        },
        ink: {
          DEFAULT: '#1C1C1C',
          secondary: '#6B5C47',
          muted: '#9C8A70',
          inverse: '#FFFFFF',
        },
        success: '#3A7D44',
        error: '#C0392B',
        warning: '#E67E22',
      },
      fontFamily: {
        display: ['Fraunces_400Regular', 'Fraunces_700Bold', 'serif'],
        body: ['Inter_400Regular', 'Inter_500Medium', 'Inter_600SemiBold', 'sans-serif'],
      },
      borderRadius: {
        sm: '8px',
        md: '14px',
        lg: '20px',
        pill: '999px',
      },
    },
  },
  plugins: [],
}
