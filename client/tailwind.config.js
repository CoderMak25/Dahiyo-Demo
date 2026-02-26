/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'dahiyo-orange': '#FF7F00',
                'dahiyo-orange-dark': '#FF6B00',
                'dahiyo-cream': '#FFF5E6',
                'dahiyo-dark': '#1A0F0A',
                'strawberry': '#E91E63',
                'chocolate': '#4F2C1D',
            },
            fontFamily: {
                'heading': ['Chewy', 'cursive'],
                'subheading': ['Fredoka', 'sans-serif'],
                'body': ['Poppins', 'sans-serif'],
                'poppins': ['Poppins', 'sans-serif'],
                'inter': ['Inter', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'bounce-slow': 'bounce 3s infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            },
            backdropBlur: {
                'xs': '2px',
            }
        },
    },
    plugins: [],
}
