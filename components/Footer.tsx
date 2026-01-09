"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp, staggerContainer, staggerItem } from "@/lib/motion";
import { brandConfig } from "@/lib/config";
import Link from "next/link";

const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

export default function Footer() {
    const shouldReduce = useReducedMotion();

    return (
        <footer className="py-20 px-6 border-t border-border">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-12 lg:gap-24 mb-16"
                >
                    {/* Column 1: Contact Info */}
                    <motion.div variants={staggerItem}>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-dim mb-6">
                            Contact
                        </h3>
                        <a
                            href={`mailto:${brandConfig.contactEmail}`}
                            className="text-2xl lg:text-3xl font-semibold underline underline-offset-4 hover:text-muted transition-colors"
                        >
                            {brandConfig.contactEmail}
                        </a>
                    </motion.div>

                    {/* Column 2: Navigation */}
                    <motion.div variants={staggerItem}>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-dim mb-6">
                            Navigation
                        </h3>
                        <nav className="space-y-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block text-muted hover:text-primary transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>

                    {/* Column 3: Tagline */}
                    <motion.div variants={staggerItem}>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-dim mb-6">
                            {brandConfig.name}
                        </h3>
                        <p className="text-muted leading-relaxed">
                            {brandConfig.tagline}
                        </p>
                        <p className="mt-4 text-sm text-dim">
                            You stay visible. We operate everything else.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scrollFadeUp}
                    className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4"
                >
                    <p className="text-xs text-dim">
                        &copy; {new Date().getFullYear()} {brandConfig.name}. All rights reserved.
                    </p>
                    <p className="text-xs text-faint">
                        Built with precision. Operated in silence.
                    </p>
                </motion.div>
            </div>
        </footer>
    );
}
