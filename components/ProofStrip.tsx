"use client";

import { motion, useReducedMotion } from "framer-motion";
import { scrollFadeUp } from "@/lib/motion";

export default function ProofStrip({
    text,
    subtext
}: {
    text: string;
    subtext?: string;
}) {
    const shouldReduce = useReducedMotion();

    return (
        <motion.div
            initial={shouldReduce ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            variants={scrollFadeUp}
            className="py-12 px-6 border-y border-border"
        >
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-sm text-muted">
                    {text}
                </p>
                {subtext && (
                    <p className="mt-2 text-xs text-dim">
                        {subtext}
                    </p>
                )}
            </div>
        </motion.div>
    );
}
