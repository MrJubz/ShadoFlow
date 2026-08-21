"use client";

import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

const services = [
    {
        id: "monetization",
        number: "01",
        title: "Monetization Architecture",
        description: "We design sustainable revenue models that scale without burnout. From pricing strategy to value ladder construction.",
        outcomes: ["Clear revenue paths", "Predictable income", "Scalable offers"],
        deliverables: "Offer map • Pricing model • Revenue forecast",
        accent: "#4A90D9",
    },
    {
        id: "infrastructure",
        number: "02",
        title: "Offer Infrastructure",
        description: "We build the backend systems for high-ticket implementation. Seamless delivery, automated workflows, zero friction.",
        outcomes: ["Frictionless delivery", "Automated operations", "Happy clients"],
        deliverables: "Funnel build • Email system • Automation setup",
        accent: "#9A4AD9",
    },
    {
        id: "operations",
        number: "03",
        title: "Revenue Operations",
        description: "We manage the daily workflows that drive profit and stability. You stay creative while systems run themselves.",
        outcomes: ["Data-driven decisions", "Continuous improvement", "Stress-free launches"],
        deliverables: "Launch playbook • Analytics dashboard • Optimization cycles",
        accent: "#D94A90",
    },
];

// Editorial easing - firm, controlled, no bounce
const EDITORIAL_EASE = [0.2, 0.8, 0.2, 1] as const;

export default function Services() {
    const shouldReduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);

    // Scroll progress for this section (0 to 1)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // Direct mapping to active index (no spring - firm transitions)
    const activeIndexFloat = useTransform(scrollYProgress, [0, 1], [0, 2.99]);

    // Reduced motion: simple vertical list
    if (shouldReduce) {
        return (
            <section id="services" className="py-24 lg:py-32 px-6 scroll-mt-24">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                            What We Do
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                            Operating Functions
                        </h2>
                    </div>
                    <div className="space-y-8">
                        {services.map((service) => (
                            <div key={service.id} className="p-8 bg-background-elevated rounded-xl border border-border">
                                <span className="text-xs font-mono text-accent mb-2 block">{service.number}</span>
                                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                                <p className="text-muted mb-4">{service.description}</p>
                                <p className="text-xs text-dim">{service.deliverables}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            id="services"
            ref={sectionRef}
            className="relative scroll-mt-24"
            style={{ height: "350vh" }}
        >
            {/* Sticky container */}
            <div className="sticky top-0 h-screen flex items-center px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Left: Step List */}
                    <div>
                        <div className="mb-12">
                            <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                                What We Do
                            </span>
                            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
                                Operating Functions
                            </h2>
                        </div>

                        <div className="space-y-6">
                            {services.map((service, index) => (
                                <ServiceStep
                                    key={service.id}
                                    service={service}
                                    index={index}
                                    progressValue={activeIndexFloat}
                                />
                            ))}
                        </div>

                        {/* Progress indicator */}
                        <div className="mt-12 flex items-center gap-3">
                            {services.map((_, index) => (
                                <ProgressDot key={index} index={index} progressValue={activeIndexFloat} />
                            ))}
                        </div>

                        {/* Scroll hint */}
                        <p className="mt-8 text-xs text-dim">
                            Scroll to explore operating functions
                        </p>
                    </div>

                    {/* Right: Feature Card */}
                    <div className="hidden lg:flex items-center justify-center">
                        <div className="relative w-full aspect-square max-w-md">
                            {services.map((service, index) => (
                                <ServiceCard
                                    key={service.id}
                                    service={service}
                                    index={index}
                                    progressValue={activeIndexFloat}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Service step with FIRM editorial transitions
function ServiceStep({ service, index, progressValue }: {
    service: typeof services[0];
    index: number;
    progressValue: MotionValue<number>;
}) {
    // Binary active state: sharp cutoff, not gradient
    const isActive = useTransform(progressValue, (v: number) => {
        const distance = Math.abs(v - index);
        return distance < 0.5;
    });

    // Firm opacity: 1 when active, 0.3 when inactive (no gradient blend)
    const opacity = useTransform(isActive, (active: boolean) => active ? 1 : 0.3);

    // Small translateY: ±10px only, no scale
    const y = useTransform(progressValue, (v: number) => {
        const distance = v - index;
        if (Math.abs(distance) > 0.5) {
            return distance > 0 ? -10 : 10;
        }
        return 0;
    });

    // Active indicator
    const indicatorOpacity = useTransform(isActive, (active: boolean) => active ? 1 : 0);

    return (
        <motion.div
            style={{ opacity, y }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="origin-left"
        >
            <div className="flex items-start gap-4">
                <div className="relative">
                    <span className="text-sm font-mono text-dim">
                        {service.number}
                    </span>
                    {/* Active indicator line */}
                    <motion.div
                        style={{ opacity: indicatorOpacity }}
                        className="absolute -left-4 top-0 h-full w-0.5 rounded-full bg-accent"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    />
                </div>
                <div>
                    <h3 className="text-xl lg:text-2xl font-semibold mb-2">
                        {service.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                        {service.description}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

// Progress dot with firm transitions
function ProgressDot({ index, progressValue }: {
    index: number;
    progressValue: MotionValue<number>;
}) {
    const isActive = useTransform(progressValue, (v: number) => Math.abs(v - index) < 0.5);
    const width = useTransform(isActive, (active: boolean) => active ? 24 : 8);
    const backgroundColor = useTransform(isActive, (active: boolean) =>
        active ? "var(--accent)" : "var(--text-faint)"
    );

    return (
        <motion.div
            style={{ width, backgroundColor }}
            className="h-2 rounded-full"
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
        />
    );
}

// Service card with FIRM crossfade (no gradient morph)
function ServiceCard({ service, index, progressValue }: {
    service: typeof services[0];
    index: number;
    progressValue: MotionValue<number>;
}) {
    // Binary opacity: 1 or 0 (firm crossfade, not gradient blend)
    const opacity = useTransform(progressValue, (v: number) => {
        const distance = Math.abs(v - index);
        return distance < 0.5 ? 1 : 0;
    });

    // Small translateY only: ±10px
    const y = useTransform(progressValue, (v: number) => {
        const distance = v - index;
        if (Math.abs(distance) > 0.5) return distance > 0 ? -10 : 10;
        return 0;
    });

    return (
        <motion.div
            style={{ opacity, y }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="absolute inset-0 bg-background-elevated rounded-2xl p-8 border border-border shadow-card"
        >
            <div className="space-y-6">
                <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${service.accent}20` }}
                >
                    <span className="text-2xl font-bold" style={{ color: service.accent }}>
                        {service.number}
                    </span>
                </div>

                <h4 className="text-2xl font-semibold">
                    {service.title}
                </h4>

                <p className="text-muted leading-relaxed">
                    {service.description}
                </p>

                <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-dim mb-3 block">
                        Outcomes
                    </span>
                    <ul className="space-y-2">
                        {service.outcomes.map((outcome) => (
                            <li key={outcome} className="flex items-center gap-2 text-muted">
                                <svg className="w-4 h-4 shrink-0" style={{ color: service.accent }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                {outcome}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="pt-4 border-t border-border">
                    <span className="text-xs text-dim">
                        {service.deliverables}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
