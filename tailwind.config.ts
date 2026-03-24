import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        vibe: {
          bg: "#FAFAF9", 
          charcoal: {
            DEFAULT: "#2D312E",
            light: "#5C635E"
          },
          green: {
            soft: "#E2EDE5",
            DEFAULT: "#94B49F",
            deep: "#5B7B66"
          }
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(148, 180, 159, 0.15)',
      }
    },
  },
  plugins: [],
};
export default config;
