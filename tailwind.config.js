/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": {
                    DEFAULT: "#f4c025",
                    dark: "#d4a520",
                    light: "#f9d84a",
                },
                "background-light": "#fafaf9",
                "background-dark": "#0f0f0f",
                "surface-dark": "#1a1a1a",
                "border-dark": "#2a2a2a",
                "steel": {
                    500: "#64748b",
                    600: "#475569",
                    700: "#334155",
                }
            },
            fontFamily: {
                "display": ["Manrope", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            letterSpacing: {
                tighter: "-0.05em",
                tight: "-0.025em",
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries'),
    ],
}
