/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/**/*.vue",
    ],
    theme: {
        extend: {
            colors: {
                obsidian: "#0B0F19",
                surface: {
                    DEFAULT: "#161B26",
                    light: "#21293A",
                },
                neon: {
                    indigo: "#6366F1",
                    cyan: "#06B6D4",
                    amber: "#F59E0B",
                }
            },
            fontFamily: {
                sans: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            boxShadow: {
                'neon-indigo': '0 0 15px rgba(99, 102, 241, 0.4)',
                'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.4)',
                'neon-amber': '0 0 15px rgba(245, 158, 11, 0.4)',
            }
        },
    },
    plugins: [],
};
