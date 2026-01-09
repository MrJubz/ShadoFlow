"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp, staggerContainer, staggerItem } from "@/lib/motion";

export default function About() {
    const shouldReduce = useReducedMotion();

    return (
        <section id="about" className="py-24 lg:py-32 px-6 scroll-mt-24">
            <div className="max-w-7xl mx-auto">
                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left: Philosophy Text */}
                    <motion.div
                        initial={shouldReduce ? "visible" : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.span
                            variants={staggerItem}
                            className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block"
                        >
                            Philosophy
                        </motion.span>
                        <motion.h2
                            variants={staggerItem}
                            className="text-4xl lg:text-5xl font-bold tracking-tight mb-8"
                        >
                            Invisibility is our feature.
                        </motion.h2>
                        <motion.div variants={staggerItem} className="space-y-6 text-muted text-lg leading-relaxed">
                            <p>
                                We believe the operator should never be seen—only the results of their systems. Your audience sees you. They see your brand, your content, your offers.
                            </p>
                            <p>
                                Behind that visibility is infrastructure. Revenue models, delivery pipelines, launch sequences, optimization loops. That&apos;s where we operate.
                            </p>
                        </motion.div>
                        <motion.div
                            variants={staggerItem}
                            className="mt-8 p-4 bg-background-elevated rounded-lg border border-border"
                        >
                            <p className="text-sm text-dim">
                                This is not an agency. Not coaching. Not advice. We take ownership of the systems that make your business run.
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Right: Operating Principles */}
                    <motion.div
                        initial={shouldReduce ? "visible" : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="space-y-4"
                    >
                        <motion.span
                            variants={staggerItem}
                            className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block"
                        >
                            Operating Principles
                        </motion.span>
                        {[
                            { title: "Discretion", description: "Your audience never knows we exist. That's by design." },
                            { title: "Precision", description: "Every system is built with clear inputs, outputs, and success metrics." },
                            { title: "Outcomes", description: "We measure success by your revenue growth, not our activity." },
                            { title: "Ownership", description: "We don't advise. We execute. The systems become yours." },
                        ].map((principle) => (
                            <motion.div
                                key={principle.title}
                                variants={staggerItem}
                                className="p-4 bg-background-elevated rounded-lg border border-border"
                            >
                                <h4 className="font-semibold mb-1">{principle.title}</h4>
                                <p className="text-sm text-muted">{principle.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
