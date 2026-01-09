"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer, scrollFadeUp } from "@/lib/motion";
import { brandConfig } from "@/lib/config";

export default function Hero() {
    const shouldReduce = useReducedMotion();

    return (
        <section className="min-h-[90vh] flex flex-col justify-center pt-24 pb-16 px-6">
            <div className="max-w-7xl mx-auto w-full">
                {/* Split Layout */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    animate="visible"
                    variants={staggerContainer}
                    className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 lg:mb-16"
                >
                    {/* Left: Oversized Headline */}
                    <motion.h1
                        variants={fadeUp}
                        className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95]"
                    >
                        We run the business behind your brand.
                    </motion.h1>

                    {/* Right: Supporting Text */}
                    <motion.div variants={fadeUp} className="space-y-6">
                        <p className="text-xl text-muted leading-relaxed">
                            A private operating partner for creators who want to stay visible while we handle monetization, systems, and scale.
                        </p>
                        <a
                            href={`mailto:${brandConfig.contactEmail}`}
                            className="inline-flex items-center gap-2 text-primary border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors group"
                        >
                            <span>Get started</span>
                            <svg
                                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </motion.div>
                </motion.div>

                {/* Hero Media Block */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={scrollFadeUp}
                    className="relative"
                >
                    <div className="aspect-[16/9] lg:aspect-[21/9] bg-background-elevated rounded-xl lg:rounded-2xl overflow-hidden shadow-card border border-border">
                        {/* Placeholder for video/image */}
                        <div className="w-full h-full flex items-center justify-center p-8">
                            <div className="text-center max-w-md">
                                <p className="text-muted mb-4">
                                    Systems that run silently. Results that speak loudly.
                                </p>
                                <div className="flex items-center justify-center gap-4 text-xs text-dim">
                                    <span>Monetization</span>
                                    <span className="w-1 h-1 rounded-full bg-dim" />
                                    <span>Infrastructure</span>
                                    <span className="w-1 h-1 rounded-full bg-dim" />
                                    <span>Operations</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="mt-4 text-sm text-dim text-center">
                        Behind every visible brand is an invisible system.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
