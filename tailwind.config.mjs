/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                'nexus-bg': '#050505',
                'accent-primary': '#00f2ff',
                'accent-secondary': '#7000ff',
                'accent-tertiary': '#ff00c8',
                'glass-bg': 'rgba(255, 255, 255, 0.03)',
                'glass-border': 'rgba(255, 255, 255, 0.1)',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                heading: ['Space Grotesk', 'sans-serif'],
            },
            animation: {
                'spin-slow': 'spin 12s linear infinite',
            },
        },
    },
    plugins: [],
};
