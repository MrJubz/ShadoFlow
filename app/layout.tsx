import type { Metadata } from "next";
import "@/styles/globals.css";
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { brandConfig } from "@/lib/config";

export const metadata: Metadata = {
    title: brandConfig.name,
    description: brandConfig.tagline,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body suppressHydrationWarning className="bg-background text-foreground min-h-screen flex flex-col antialiased">
                {/* Vignette Gradient Overlay */}
                <div
                    className="fixed inset-0 pointer-events-none z-0"
                    style={{
                        background: "var(--gradient-vignette)",
                    }}
                />

                <SmoothScroll>
                    <HeaderNav />
                    <main className="flex-grow relative z-10">
                        {children}
                    </main>
                    <Footer />
                </SmoothScroll>
            </body>
        </html>
    );
}
