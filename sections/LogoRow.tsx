"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp } from "@/lib/motion";

const brands = [
    "Creator A",
    "Creator B",
    "Creator C",
    "Creator D",
    "Creator E",
];

export default function LogoRow() {
    const shouldReduce = useReducedMotion();

    return (
        <section className="py-16 px-6 border-y border-border/50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={shouldReduce ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={scrollFadeUp}
                    className="flex flex-col lg:flex-row items-center justify-between gap-8"
                >
                    {/* Trust Statement */}
                    <p className="text-sm text-dim text-center lg:text-left">
                        Built quietly for creators with real attention.
                    </p>

                    {/* Logo Placeholders */}
                    <div className="flex items-center gap-8 lg:gap-12">
                        {brands.map((brand) => (
                            <span
                                key={brand}
                                className="text-faint text-sm font-medium tracking-wide"
                            >
                                {brand}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
