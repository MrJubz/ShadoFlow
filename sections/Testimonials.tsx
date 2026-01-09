"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp, staggerContainer, staggerItem } from "@/lib/motion";

const testimonials = [
    {
        id: "1",
        quote: "I didn't have to think about the business side anymore. It just runs.",
        author: "Private Client",
        role: "YouTube Creator, 1M+ subs",
        initials: "YC",
    },
    {
        id: "2",
        quote: "They built what I couldn't articulate. The systems work better than I imagined.",
        author: "Anonymous",
        role: "Course Creator",
        initials: "CC",
    },
    {
        id: "3",
        quote: "Finally, someone who operates instead of advises. Night and day difference.",
        author: "Private Client",
        role: "Newsletter Operator",
        initials: "NO",
    },
    {
        id: "4",
        quote: "Our launch went from chaos to clockwork. Zero stress on my end.",
        author: "Anonymous",
        role: "Digital Product Creator",
        initials: "DP",
    },
];

export default function Testimonials() {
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
                    className="text-center mb-12"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                        From Clients
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
                        Quiet validation.
                    </h2>
                </motion.div>

                {/* Testimonials Grid */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={staggerContainer}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {testimonials.map((testimonial) => (
                        <motion.div
                            key={testimonial.id}
                            variants={staggerItem}
                            whileHover={shouldReduce ? undefined : { y: -4 }}
                            className="p-6 lg:p-8 rounded-xl bg-background-elevated border border-border transition-shadow hover:shadow-md"
                        >
                            <blockquote className="mb-6">
                                <p className="text-lg leading-relaxed text-muted">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </p>
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-sm font-medium text-accent">
                                    {testimonial.initials}
                                </div>
                                <div>
                                    <div className="font-medium text-sm">{testimonial.author}</div>
                                    <div className="text-xs text-dim">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
