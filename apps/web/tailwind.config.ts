import type { Config } from 'tailwindcss';

// Tailwind v4 detects content automatically. This file is loaded from the stylesheet with
// `@config` when Phase 1 adds styles and the @kiln/ui preset.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {} },
} satisfies Config;
