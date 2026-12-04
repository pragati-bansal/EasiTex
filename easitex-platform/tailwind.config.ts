import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF9F5',
        paper: '#FFFFFF',
        sage: '#b0deb6',
        sagemist: '#E8F3EA',
        ink: '#18181B',
        charcoal: '#27272A',
        muted: '#52525B',
        rule: '#E4E2DA',
        forest: '#14532D',
        slateink: '#18181B',
        olive: '#b0deb6',
        newsprint: '#F3F2EC',
      },
      fontFamily: {
        serif: ['var(--font-newsreader)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '-0.025em',
        micro: '0.08em',
      },
    },
  },
  plugins: [],
};

export default config;
