import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./sections/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
            },
            colors: {
                background: "var(--background)",
                "background-elevated": "var(--background-elevated)",
                foreground: "var(--foreground)",
                border: "var(--border)",
                primary: "var(--text-primary)",
                muted: "var(--text-muted)",
                dim: "var(--text-dim)",
                faint: "var(--text-faint)",
                accent: "var(--accent)",
                "accent-muted": "var(--accent-muted)",
            },
            borderRadius: {
                sm: "var(--radius-sm)",
                md: "var(--radius-md)",
                lg: "var(--radius-lg)",
                xl: "var(--radius-xl)",
            },
            spacing: {
                "section-y": "var(--spacing-section-y)",
                container: "var(--spacing-container)",
            },
            boxShadow: {
                sm: "var(--shadow-sm)",
                md: "var(--shadow-md)",
                lg: "var(--shadow-lg)",
                card: "var(--shadow-card)",
            },
            letterSpacing: {
                tighter: "-0.04em",
                tight: "-0.02em",
            },
        },
    },
    plugins: [],
};
export default config;
