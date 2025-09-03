import type { Config } from "tailwindcss";

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#2563EB",
                    light: "#60A5FA",
                    dark: "#1E40AF",
                },
                secondary: {
                    DEFAULT: "#14B8A6",
                    light: "#5EEAD4",
                    dark: "#0D9488",
                },
                background: "#F9FAFB",
                card: "#FFFFFF",
                text: {
                    primary: "#111827",
                    secondary: "#6B7280",
                },
                success: "#22C55E",
                warning: "#F59E0B",
                error: "#EF4444",
            },
        },
    },
    plugins: [],
} satisfies Config;
