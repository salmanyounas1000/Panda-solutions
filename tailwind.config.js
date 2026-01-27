/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'panda': {
                    'bg': 'var(--panda-bg)',
                    'text': 'var(--panda-text)',
                    'primary': 'var(--panda-primary)',
                    'accent': '#C8FF00',
                    'dark': '#292929',
                    'light': '#E5E7EB',
                    'muted': 'var(--panda-muted)',
                }
            },
            fontFamily: {
                'sans': ['Inter', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                'xl': '12px',
                '2xl': '16px',
                '3xl': '24px',
                'full': '9999px',
            },
            letterSpacing: {
                'tight': '-0.02em',
                'tighter': '-0.03em',
                'tightest': '-0.04em',
            },
            lineHeight: {
                'tight': '1.1',
                'snug': '1.25',
                'normal': '1.4',
            },
            animation: {
                'marquee': 'marquee 20s linear infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
        },
    },
    plugins: [],
}
