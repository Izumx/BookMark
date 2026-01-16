/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}"],
    theme: {
        extend: {
            colors: {
                "dashboard-bg": "#F4F7F7", // Light minty gray background
                "dark-teal": "#0D2B2C", // Primary button color
                "tag-bg": "#F0F2F2", // Tag background
                "text-main": "#1F2937",
                "text-muted": "#6B7280",
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"], // Switching to Inter for the clean dashboard look
            },
        },
    },
    plugins: [],
}
