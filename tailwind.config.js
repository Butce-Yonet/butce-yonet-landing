/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#10B981", 600: "#059669", 50: "#ECFDF5" },
        danger:    { DEFAULT: "#EF4444", 50: "#FEF2F2" },
        info:      { DEFAULT: "#3B82F6", 50: "#EFF6FF" },
        secondary: { DEFAULT: "#A855F7", 50: "#FAF5FF" },
        accent:    { DEFAULT: "#F97316", 50: "#FFF7ED" },
        light: "#F3F4F6",
        dark:  "#1F2937",
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
        body:    ["Inter", "system-ui", "sans-serif"],
        mono:    ['"JetBrains Mono"', '"SF Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        card:      "0 1px 2px 0 rgba(17,24,39,0.04)",
        soft:      "0 4px 12px -2px rgba(17,24,39,0.06), 0 2px 4px -1px rgba(17,24,39,0.03)",
        lift:      "0 20px 40px -10px rgba(17,24,39,0.10), 0 8px 16px -6px rgba(17,24,39,0.05)",
        dashboard: "0 40px 80px -20px rgba(17,24,39,0.18), 0 16px 32px -10px rgba(17,24,39,0.08)",
      },
    },
  },
  plugins: [],
};
