import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Altınyıldız Kurumsal Renk Paleti
                'altinyildiz': {
                    // Ana Renk (Star Gold) - #FFD700
                    'gold': {
                        50: '#fffef0',
                        100: '#fffce0',
                        200: '#fff8c1',
                        300: '#fff382',
                        400: '#ffea43',
                        500: '#FFD700', // Ana altın rengi
                        600: '#e6c200',
                        700: '#ccad00',
                        800: '#b39900',
                        900: '#998500',
                        950: '#665600',
                    },
                    // Destekleyici Renk (Royal Purple) - #6A0DAD
                    'purple': {
                        50: '#f5f0ff',
                        100: '#ede0ff',
                        200: '#dcc7ff',
                        300: '#c4a3ff',
                        400: '#a570ff',
                        500: '#6A0DAD', // Ana mor rengi
                        600: '#5e0b9c',
                        700: '#4f0a82',
                        800: '#42096b',
                        900: '#370857',
                        950: '#200433',
                    },
                    // İkincil Renk (Deep Gray) - #2E2E2E
                    'gray': {
                        50: '#f7f7f7',
                        100: '#e3e3e3',
                        200: '#c8c8c8',
                        300: '#a4a4a4',
                        400: '#818181',
                        500: '#2E2E2E', // Ana gri rengi
                        600: '#262626',
                        700: '#1f1f1f',
                        800: '#171717',
                        900: '#0f0f0f',
                        950: '#0a0a0a',
                    },
                    // Vurgu Rengi (Bright Pink) - #FF4F8B
                    'pink': {
                        50: '#fff1f3',
                        100: '#ffe4e8',
                        200: '#ffccd6',
                        300: '#ffa3b8',
                        400: '#ff7094',
                        500: '#FF4F8B', // Ana pembe rengi
                        600: '#e63d7a',
                        700: '#c22d65',
                        800: '#a02654',
                        900: '#852547',
                        950: '#4d1127',
                    },
                    // Ek Renkler
                    'blue': {
                        50: '#eff6ff',
                        100: '#dbeafe',
                        200: '#bfdbfe',
                        300: '#93c5fd',
                        400: '#60a5fa',
                        500: '#3b82f6',
                        600: '#2563eb',
                        700: '#1d4ed8',
                        800: '#1e40af',
                        900: '#1e3a8a',
                        950: '#172554',
                    },
                    'green': {
                        50: '#f0fdf4',
                        100: '#dcfce7',
                        200: '#bbf7d0',
                        300: '#86efac',
                        400: '#4ade80',
                        500: '#22c55e',
                        600: '#16a34a',
                        700: '#15803d',
                        800: '#166534',
                        900: '#14532d',
                        950: '#052e16',
                    },
                },
                // Shadcn UI renkleri ile uyumlu
                border: "var(--border)",
                input: "var(--input)",
                ring: "var(--ring)",
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "var(--primary)",
                    foreground: "var(--primary-foreground)",
                },
                secondary: {
                    DEFAULT: "var(--secondary)",
                    foreground: "var(--secondary-foreground)",
                },
                destructive: {
                    DEFAULT: "var(--destructive)",
                    foreground: "var(--destructive-foreground)",
                },
                muted: {
                    DEFAULT: "var(--muted)",
                    foreground: "var(--muted-foreground)",
                },
                accent: {
                    DEFAULT: "var(--accent)",
                    foreground: "var(--accent-foreground)",
                },
                popover: {
                    DEFAULT: "var(--popover)",
                    foreground: "var(--popover-foreground)",
                },
                card: {
                    DEFAULT: "var(--card)",
                    foreground: "var(--card-foreground)",
                },
            },
            fontFamily: {
                // Kurumsal fontlar
                'sans': ['var(--font-sans)', 'system-ui', 'sans-serif'],
                'mono': ['var(--font-mono)', 'monospace'],
                'serif': ['var(--font-serif)', 'system-ui', 'sans-serif'],
                'heading': ['Montserrat', 'system-ui', 'sans-serif'],
                'body': ['Open Sans', 'system-ui', 'sans-serif'],
                'display': ['Bebas Neue', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            animation: {
                "fade-in": "fadeIn 0.5s ease-in-out",
                "slide-up": "slideUp 0.5s ease-out",
                "bounce-gentle": "bounceGentle 2s infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { transform: "translateY(20px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
                bounceGentle: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};

export default config;
