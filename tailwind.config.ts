import type { Config } from "tailwindcss";

/**
 * «آرام» design tokens.
 * A calm clinical system: eucalyptus linen canvas, deep evergreen brand,
 * saffron used only as a pinpoint. Semantic + risk scales are muted on
 * purpose — noticeable without alarm.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-vazir)", "system-ui", "sans-serif"],
        display: ["var(--font-markazi)", "var(--font-vazir)", "serif"],
      },
      colors: {
        // Brand — deep evergreen
        brand: {
          50: "#EAF0EC",
          100: "#D6E2DA",
          200: "#AEC6B7",
          300: "#83A793",
          400: "#588772",
          DEFAULT: "#2C5545",
          500: "#2C5545",
          600: "#244838",
          700: "#1B3A2E",
          800: "#153026",
          900: "#0F241C",
        },
        // Surfaces
        canvas: "#ECEEE9",
        surface: "#FBFCFA",
        "surface-2": "#F4F6F1",
        // Ink
        ink: {
          DEFAULT: "#1E2A25",
          soft: "#47544D",
          muted: "#78847C",
          faint: "#A4AEA6",
        },
        line: {
          DEFAULT: "#DEE4DA",
          soft: "#E7EBE3",
          strong: "#CBD3C7",
        },
        // Saffron — pinpoint accent only
        saffron: {
          DEFAULT: "#C69A3E",
          soft: "#F3E9D2",
          ink: "#8A6A22",
        },
        // Session status (muted, calm)
        status: {
          scheduled: "#4C6F7C",
          "scheduled-bg": "#E7EEF0",
          completed: "#3F7256",
          "completed-bg": "#E4EDE7",
          cancelled: "#9E524C",
          "cancelled-bg": "#F1E4E2",
          noshow: "#B07E33",
          "noshow-bg": "#F4EAD6",
          rescheduled: "#6E5C86",
          "rescheduled-bg": "#EBE6F0",
        },
        // Risk scale — noticeable, never fire-red
        risk: {
          low: "#3F7256",
          "low-bg": "#E4EDE7",
          medium: "#B07E33",
          "medium-bg": "#F4EAD6",
          high: "#A6514A",
          "high-bg": "#F1E2E0",
        },
        // Clinical signal hues — earthy categorical set for the signature strip
        signal: {
          mood: "#5E9487",
          engagement: "#8A9E52",
          progress: "#2C5545",
          risk: "#A6514A",
        },
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        // Gentle, layered depth — no harsh drop shadows
        card: "0 1px 2px rgba(30,42,37,0.04), 0 1px 3px rgba(30,42,37,0.03)",
        raised:
          "0 2px 4px rgba(30,42,37,0.05), 0 8px 24px -8px rgba(30,42,37,0.10)",
        panel: "0 24px 60px -20px rgba(21,48,38,0.28)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.6)",
        focus: "0 0 0 3px rgba(44,85,69,0.16)",
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.01em" }],
      },
      transitionTimingFunction: {
        calm: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-rise": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "fade-rise": "fade-rise 0.5s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
