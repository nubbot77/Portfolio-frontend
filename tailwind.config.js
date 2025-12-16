/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#ffffff", // White
                secondary: "#f3f4f6", // Gray 100
                accent: "#a78bfa", // Violet 400 (Lavender-ish)
                "accent-glow": "#c4b5fd", // Violet 300
                cyan: "#06b6d4", // Cyan 500 (Keep for contrast or change to softer blue if needed)
                "cyan-glow": "#22d3ee", // Cyan 400
                "text-main": "#1f2937", // Gray 800
                "text-muted": "#6b7280", // Gray 500
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
