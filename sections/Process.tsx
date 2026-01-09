"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp, staggerContainer, staggerItem } from "@/lib/motion";

const steps = [
    {
        number: "01",
        title: "Diagnose",
        youDo: "Share your current setup and goals",
        weDo: "Audit revenue constraints and opportunities",
        output: "Strategic assessment document",
    },
    {
        number: "02",
        title: "Design",
        youDo: "Approve the proposed architecture",
        weDo: "Create offer + pricing structure",
        output: "Offer map and funnel blueprint",
    },
    {
        number: "03",
        title: "Build",
        youDo: "Review and provide feedback",
        weDo: "Implement systems and automations",
        output: "Fully operational backend",
    },
    {
        number: "04",
        title: "Launch & Optimize",
        youDo: "Focus on your content and audience",
        weDo: "Execute launch and iterate based on data",
        output: "Continuous performance improvements",
    },
];

export default function Process() {
    const shouldReduce = useReducedMotion();

    return (
        <section className="py-24 lg:py-32 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scrollFadeUp}
                    className="mb-16"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                        How We Operate
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                        A clear, repeatable process.
                    </h2>
                    <p className="text-lg text-muted max-w-2xl">
                        Every engagement follows the same disciplined framework. No guesswork, no scope creep.
                    </p>
                </motion.div>

                {/* Process Steps */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {steps.map((step) => (
                        <motion.div
                            key={step.number}
                            variants={staggerItem}
                            className="p-6 lg:p-8 bg-background-elevated rounded-xl border border-border"
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <span className="text-xs font-mono text-accent">
                                    {step.number}
                                </span>
                                <h3 className="text-xl font-semibold">
                                    {step.title}
                                </h3>
                            </div>
                            <div className="space-y-3 text-sm">
                                <div className="flex gap-3">
                                    <span className="text-dim w-16 shrink-0">You do:</span>
                                    <span className="text-muted">{step.youDo}</span>
                                </div>
                                <div className="flex gap-3">
                                    <span className="text-dim w-16 shrink-0">We do:</span>
                                    <span className="text-muted">{step.weDo}</span>
                                </div>
                                <div className="flex gap-3 pt-2 border-t border-border">
                                    <span className="text-dim w-16 shrink-0">Output:</span>
                                    <span className="text-primary font-medium">{step.output}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
