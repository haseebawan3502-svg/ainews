/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0B0F19",
                foreground: "#FFFFFF",
                primary: {
                    DEFAULT: "#00F2FF",
                    foreground: "#000000",
                },
                secondary: {
                    DEFAULT: "#7C3AED",
                    foreground: "#FFFFFF",
                },
                dark: {
                    DEFAULT: "#0B0F19",
                    lighter: "#101522",
                    card: "rgba(16, 21, 34, 0.6)",
                },
                muted: {
                    DEFAULT: "#101522",
                    foreground: "#94A3B8",
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
            animation: {
                float: "float 3s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
        },
    },
    plugins: [],
};
