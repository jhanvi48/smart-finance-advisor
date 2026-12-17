/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "var(--primary)",
                secondary: "var(--secondary)",
                accent: "var(--accent)",
                bg: "var(--background)",
                surface: "var(--surface)",
                text: "var(--text)",
                "text-muted": "var(--text-muted)",
            },
        },
    },
    plugins: [],
}
