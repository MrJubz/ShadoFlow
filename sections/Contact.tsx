"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp, staggerContainer, staggerItem } from "@/lib/motion";
import { brandConfig } from "@/lib/config";
import { useState } from "react";

export default function Contact() {
    const shouldReduce = useReducedMotion();
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    const validateField = (name: string, value: string) => {
        if (name === "name" && !value.trim()) {
            return "Name is required";
        }
        if (name === "email") {
            if (!value.trim()) return "Email is required";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email";
        }
        return "";
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    };

    const getInputClasses = (fieldName: string) => {
        const baseClasses = "w-full px-4 py-3 bg-background-elevated border rounded-lg text-primary placeholder:text-dim focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-colors";
        if (touched[fieldName] && errors[fieldName]) {
            return `${baseClasses} border-red-500/50`;
        }
        return `${baseClasses} border-border`;
    };

    return (
        <section id="contact" className="py-24 lg:py-32 px-6 scroll-mt-24">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scrollFadeUp}
                    className="text-center mb-12 lg:mb-16"
                >
                    <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                        Get in Touch
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                        This is a private, collaborative process.
                    </h2>
                    <p className="text-lg text-muted max-w-2xl mx-auto">
                        We work with a small number of creators at a time. If you have an audience but lack the systems to monetize it properly, let&apos;s talk.
                    </p>
                </motion.div>

                {/* Two Column Layout */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left: Contact Form */}
                    <motion.div
                        initial={shouldReduce ? "visible" : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.form variants={staggerItem} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    onBlur={handleBlur}
                                    className={getInputClasses("name")}
                                    placeholder="Your name"
                                />
                                {touched.name && errors.name && (
                                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    onBlur={handleBlur}
                                    className={getInputClasses("email")}
                                    placeholder="you@example.com"
                                />
                                {touched.email && errors.email && (
                                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                                )}
                            </div>
                            <div>
                                <label htmlFor="audience" className="block text-sm font-medium mb-2">
                                    Audience Size
                                </label>
                                <select
                                    id="audience"
                                    name="audience"
                                    onBlur={handleBlur}
                                    className={getInputClasses("audience")}
                                >
                                    <option value="">Select range</option>
                                    <option value="10k-50k">10k - 50k</option>
                                    <option value="50k-100k">50k - 100k</option>
                                    <option value="100k-500k">100k - 500k</option>
                                    <option value="500k+">500k+</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium mb-2">
                                    What are you looking to build?
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={4}
                                    onBlur={handleBlur}
                                    className={`${getInputClasses("message")} resize-none`}
                                    placeholder="Brief description of your goals..."
                                />
                            </div>
                            <motion.button
                                type="submit"
                                whileHover={shouldReduce ? undefined : { y: -2 }}
                                className="w-full px-6 py-4 bg-primary text-background font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                            >
                                Start a Conversation
                            </motion.button>
                        </motion.form>

                        <motion.p
                            variants={staggerItem}
                            className="mt-6 text-sm text-dim text-center"
                        >
                            Or email directly:{" "}
                            <a
                                href={`mailto:${brandConfig.contactEmail}`}
                                className="text-muted underline hover:text-primary transition-colors"
                            >
                                {brandConfig.contactEmail}
                            </a>
                        </motion.p>
                    </motion.div>

                    {/* Right: Visual / What to Expect */}
                    <motion.div
                        initial={shouldReduce ? "visible" : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={scrollFadeUp}
                        className="hidden lg:block"
                    >
                        <div className="bg-background-elevated rounded-xl p-8 border border-border h-full">
                            <h3 className="text-xl font-semibold mb-6">What happens next</h3>
                            <ul className="space-y-4">
                                {[
                                    { step: "1", text: "We review your submission privately" },
                                    { step: "2", text: "If there's a fit, we schedule a focused call" },
                                    { step: "3", text: "We diagnose your revenue constraints together" },
                                    { step: "4", text: "You receive a proposal within 48 hours" },
                                ].map((item) => (
                                    <li key={item.step} className="flex items-start gap-3">
                                        <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs flex items-center justify-center shrink-0 mt-0.5">
                                            {item.step}
                                        </span>
                                        <span className="text-muted">{item.text}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8 pt-6 border-t border-border">
                                <p className="text-sm text-dim">
                                    Every engagement starts with a focused discussion about your goals, constraints, and vision. No sales pressure.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
