"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp, staggerContainer, staggerItem } from "@/lib/motion";

const stats = [
    { value: "3", label: "Years Operating", subtext: "Quiet, consistent execution" },
    { value: "50+", label: "Systems Built", subtext: "Across multiple verticals" },
    { value: "12", label: "Launches Executed", subtext: "Each one optimized in real-time" },
];

export default function Stats() {
    const shouldReduce = useReducedMotion();

    return (
        <section className="py-24 lg:py-32 px-6 bg-background-elevated/30">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scrollFadeUp}
                    className="text-center mb-12"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                        Track Record
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
                        Let the numbers speak.
                    </h2>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-3 gap-6"
                >
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            variants={staggerItem}
                            className="text-center p-8 rounded-xl bg-background border border-border"
                        >
                            <div className="text-5xl lg:text-6xl font-bold mb-2 tracking-tight">
                                {stat.value}
                            </div>
                            <div className="text-sm text-muted uppercase tracking-wide mb-2">
                                {stat.label}
                            </div>
                            <div className="text-xs text-dim">
                                {stat.subtext}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Microcopy */}
                <motion.p
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scrollFadeUp}
                    className="mt-8 text-center text-sm text-dim"
                >
                    Conservative figures. We don&apos;t inflate metrics.
                </motion.p>
            </div>
        </section>
    );
}
