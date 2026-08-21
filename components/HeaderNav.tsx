"use client";

import { motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { fadeIn } from "@/lib/motion";
import { brandConfig } from "@/lib/config";
import Link from "next/link";
import { useState } from "react";

export default function HeaderNav() {
    const shouldReduce = useReducedMotion();
    const [isScrolled, setIsScrolled] = useState(false);

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <motion.header
            initial={shouldReduce ? "visible" : "hidden"}
            animate="visible"
            variants={fadeIn}
            className={`fixed top-0 w-full z-50 px-6 py-4 transition-all duration-300 ${isScrolled
                ? "bg-background/80 backdrop-blur-md border-b border-border"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-lg font-semibold tracking-tight">
                    {brandConfig.name}
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm text-muted" suppressHydrationWarning>
                    <Link href="#services" className="hover:text-primary transition-colors" suppressHydrationWarning>
                        Services
                    </Link>
                    <Link href="#work" className="hover:text-primary transition-colors" suppressHydrationWarning>
                        Work
                    </Link>
                    <Link href="#about" className="hover:text-primary transition-colors" suppressHydrationWarning>
                        About
                    </Link>
                    <Link href="#contact" className="hover:text-primary transition-colors" suppressHydrationWarning>
                        Contact
                    </Link>
                </nav>

                {/* CTA Pill */}
                <motion.a
                    href={`mailto:${brandConfig.contactEmail}`}
                    whileHover={shouldReduce ? undefined : { y: -2 }}
                    className="hidden md:inline-flex px-5 py-2 bg-primary text-background rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                    {brandConfig.ctaLabel}
                </motion.a>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-muted hover:text-primary transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </motion.header>
    );
}
