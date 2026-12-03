/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Chrome theme (feature/chrome-demo)
        primary: "#F5F5F7",     // silver: main text, primary button
        accent: "#A8A9AD",      // steel: secondary text
        success: "#5FD68A",
        warning: "#F2B05E",
        background: "#0E0F12",  // charcoal page background
        surface: "rgba(255,255,255,0.05)",  // frosted-glass cards (translucent over the glows)
        white: "#ffffff",
        chrome: {
          light: "#F5F5F7",     // gradient start
          mid: "#A8A9AD",       // gradient middle
          sheen: "#E8E8EA",     // gradient end / highlights
          metal: "#2A2D33",     // dark brushed metal
          border: "#3A3D45",
        },
      },
      fontFamily: {
        // Y2K chrome pair, loaded once in App.tsx; system sans-serif until they load.
        sans: ['SpaceGrotesk_400Regular', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],      // body text
        bold: ['SpaceGrotesk_700Bold', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Michroma_400Regular', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],       // headings, numbers, the score only
      },
      borderRadius: { card: '16px' },
    },
  },
  plugins: [],
};
