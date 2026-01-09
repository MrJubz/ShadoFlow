"use client";

import { motion, useReducedMotion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";
import { useRef } from "react";

const projects = [
    {
        id: "launch-system",
        title: "High-Ticket Launch System",
        description: "$500k opening week. Zero spreadsheets touched by the creator.",
        outcomes: ["5-figure launch", "Fully automated", "Reusable framework"],
        type: "Launch & Revenue",
    },
    {
        id: "backend-restructure",
        title: "Backend Restructuring",
        description: "Multi-offer chaos → single scalable value ladder.",
        outcomes: ["Simplified ops", "Higher margins", "Clear upsell path"],
        type: "Offer Architecture",
    },
    {
        id: "automated-delivery",
        title: "Automated Delivery Pipeline",
        description: "1,200+ students onboarded with zero manual intervention.",
        outcomes: ["Zero touch onboarding", "Instant access", "Scalable to 10k+"],
        type: "Systems & Automation",
    },
    {
        id: "membership-engine",
        title: "Membership Revenue Engine",
        description: "Recurring revenue model generating $40k/month passively.",
        outcomes: ["Predictable MRR", "Low churn", "Passive income"],
        type: "Monetization Design",
    },
    {
        id: "community-platform",
        title: "Community Platform Build",
        description: "Private community with tiered access and automated moderation.",
        outcomes: ["Engaged members", "Self-sustaining", "Revenue integrated"],
        type: "Community & Engagement",
    },
    {
        id: "coaching-backend",
        title: "Coaching Program Backend",
        description: "End-to-end coaching infrastructure with scheduling and payments.",
        outcomes: ["Booking automation", "Payment flows", "Client tracking"],
        type: "Service Delivery",
    },
];

const CARD_COUNT = projects.length;
const CARD_ANGLE = 360 / CARD_COUNT;
const RADIUS = 550;

export default function SelectedWork() {
    const shouldReduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);

    // Scroll progress for this section
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    // Smooth the rotation for fluid feel
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 25,
        restDelta: 0.001,
    });

    // Map progress to rotation (one full revolution)
    const rotation = useTransform(smoothProgress, [0, 1], [0, 360]);

    // Reduced motion: simple grid
    if (shouldReduce) {
        return (
            <section id="work" className="py-24 lg:py-32 px-6 scroll-mt-24">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                            Systems Built
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                            Selected Work
                        </h2>
                        <p className="text-lg text-muted max-w-xl mx-auto">
                            Most of our work is private. These are representative system types.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <div key={project.id} className="p-6 bg-background-elevated rounded-xl border border-border">
                                <span className="text-xs font-mono text-dim mb-3 block">{project.type}</span>
                                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                                <p className="text-muted text-sm mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {project.outcomes.map((o) => (
                                        <span key={o} className="text-xs px-2 py-1 rounded bg-accent/10 text-accent">{o}</span>
                                    ))}
                                </div>
                                <p className="mt-4 text-xs text-faint">Confidential client</p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-12 text-center text-sm text-dim">
                        All partnerships are under NDA. Details are anonymized.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section
            id="work"
            ref={sectionRef}
            className="relative scroll-mt-24"
            style={{ height: "400vh" }}
        >
            {/* Sticky container */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
                {/* Header */}
                <div className="text-center mb-8 max-w-2xl relative z-10">
                    <span className="text-xs font-bold uppercase tracking-widest text-dim mb-4 block">
                        Systems Built
                    </span>
                    <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                        Selected Work
                    </h2>
                    <p className="text-lg text-muted">
                        Most of our work is private. These are representative system types.
                    </p>
                </div>

                {/* 3D Cylinder Container */}
                <div
                    className="relative w-full flex-1 flex items-center justify-center"
                    style={{
                        perspective: "1200px",
                        maxHeight: "450px",
                    }}
                >
                    <motion.div
                        className="relative"
                        style={{
                            transformStyle: "preserve-3d",
                            rotateY: rotation,
                            width: "320px",
                            height: "340px",
                        }}
                    >
                        {projects.map((project, index) => (
                            <CylinderCard
                                key={project.id}
                                project={project}
                                index={index}
                                rotation={rotation}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Progress indicator */}
                <ProgressIndicator rotation={rotation} />

                {/* Scroll hint */}
                <p className="mt-4 text-xs text-dim">
                    Scroll to rotate through systems
                </p>

                {/* Disclaimer */}
                <p className="mt-2 text-center text-xs text-faint">
                    All partnerships are under NDA.
                </p>
            </div>
        </section>
    );
}

// Individual card on the cylinder
function CylinderCard({ project, index, rotation }: {
    project: typeof projects[0];
    index: number;
    rotation: MotionValue<number>;
}) {
    const cardAngle = index * CARD_ANGLE;

    // Calculate card's current angle relative to front
    const relativeAngle = useTransform(rotation, (r: number) => {
        let angle = (cardAngle - r) % 360;
        if (angle > 180) angle -= 360;
        if (angle < -180) angle += 360;
        return angle;
    });

    // Opacity based on position (front = 1, back = 0)
    const opacity = useTransform(relativeAngle, (angle: number) => {
        const absAngle = Math.abs(angle);
        if (absAngle < 30) return 1;
        if (absAngle < 60) return 0.8;
        if (absAngle < 90) return 0.5;
        return 0.15;
    });

    // Scale (front slightly larger)
    const scale = useTransform(relativeAngle, (angle: number) => {
        const absAngle = Math.abs(angle);
        if (absAngle < 30) return 1;
        if (absAngle < 60) return 0.92;
        return 0.85;
    });

    // Z-index (front on top)
    const zIndex = useTransform(relativeAngle, (angle: number) => {
        return Math.round(100 - Math.abs(angle));
    });

    return (
        <motion.div
            className="absolute top-0 left-0 w-full h-full"
            style={{
                transform: `rotateY(${cardAngle}deg) translateZ(${RADIUS}px)`,
                backfaceVisibility: "hidden",
                opacity,
                scale,
                zIndex,
            }}
        >
            <div className="w-full h-full p-6 bg-background-elevated rounded-xl border border-border shadow-card">
                <div className="flex flex-col h-full">
                    <span className="text-xs font-mono text-dim mb-2">
                        {project.type}
                    </span>
                    <h3 className="text-lg font-semibold mb-2">
                        {project.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-4 flex-grow">
                        {project.description}
                    </p>
                    <div className="space-y-2">
                        <ul className="flex flex-wrap gap-1.5">
                            {project.outcomes.map((outcome) => (
                                <li
                                    key={outcome}
                                    className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent"
                                >
                                    {outcome}
                                </li>
                            ))}
                        </ul>
                        <p className="text-xs text-faint">
                            Confidential client
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

// Progress indicator showing current card
function ProgressIndicator({ rotation }: {
    rotation: MotionValue<number>;
}) {
    const currentIndex = useTransform(rotation, (r: number) => {
        const normalized = ((r % 360) + 360) % 360;
        return Math.floor(normalized / CARD_ANGLE) % CARD_COUNT;
    });

    return (
        <div className="mt-6 flex items-center gap-2">
            {Array.from({ length: CARD_COUNT }).map((_, index) => (
                <ProgressDot key={index} index={index} currentIndex={currentIndex} />
            ))}
        </div>
    );
}

function ProgressDot({ index, currentIndex }: {
    index: number;
    currentIndex: MotionValue<number>;
}) {
    const isActive = useTransform(currentIndex, (i: number) => i === index);
    const width = useTransform(isActive, (active: boolean) => active ? 20 : 6);
    const backgroundColor = useTransform(isActive, (active: boolean) =>
        active ? "var(--accent)" : "var(--text-faint)"
    );

    return (
        <motion.div
            style={{ width, backgroundColor }}
            className="h-1.5 rounded-full"
        />
    );
}
