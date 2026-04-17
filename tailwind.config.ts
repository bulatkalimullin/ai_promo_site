import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "2.5rem"
      },
      screens: {
        "2xl": "1280px"
      }
    },
    extend: {
      colors: {
        primary: "var(--primary)",
        "primary-dark": "var(--primary-dark)",
        "primary-light": "var(--primary-light)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        background: "var(--background)",
        "background-alt": "var(--background-alt)",
        surface: "var(--surface)",
        border: "var(--border)",
        concrete: "var(--concrete)",
        metal: "var(--metal)",
        "text-main": "var(--text-main)",
        "text-secondary": "var(--text-secondary)",
        "text-on-primary": "var(--text-on-primary)",
        success: "var(--success)",
        warning: "var(--warning)",
        error: "var(--error)",
        link: "var(--link)",
        "link-hover": "var(--link-hover)",
        "neon-glow": "var(--neon-glow)",
        sky: "var(--sky)"
      },
      fontFamily: {
        base: ["var(--font-base)"],
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"]
      },
      borderRadius: {
        lg: "var(--radius-lg)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        elevated: "var(--shadow-elevated)",
        neon: "var(--shadow-neon)"
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)"
      }
    }
  },
  plugins: []
};

export default config;
