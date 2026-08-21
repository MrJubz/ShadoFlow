"use client";

import { motion, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef, useState } from "react";

// Project data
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

// Constants
const CARD_COUNT = projects.length;
const SECTION_HEIGHT_VH = 320;
const CARD_WIDTH = 340;
const CARD_HEIGHT = 240;

// Diagonal staggered positions - each card unique in X, Y, Z
// Higher Z = closer to camera = more visible
// Positions reordered for clear foreground/background hierarchy
const cardPositions = [
    { x: -40, y: -20, z: 350, rotateY: -8 },       // CENTER FRONT - dominant card
    { x: -220, y: -120, z: 200, rotateY: -16 },    // Upper-left, mid
    { x: 180, y: -60, z: 180, rotateY: 12 },       // Upper-right, mid
    { x: -180, y: 120, z: 140, rotateY: -12 },     // Lower-left, back
    { x: 220, y: 140, z: 100, rotateY: 18 },       // Lower-right, far back
    { x: 60, y: 220, z: 60, rotateY: 6 },          // Bottom, furthest
];

export default function SelectedWork() {
    const shouldReduce = useReducedMotion();
    const sectionRef = useRef<HTMLElement>(null);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    // Scroll progress - tracks when section enters/exits top of viewport
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Direct scroll-to-rotation mapping (no spring - scrubbed feel)
    const sceneRotateY = useTransform(scrollYProgress, [0, 1], [12, -35]);

    // Reduced motion: simple grid fallback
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
            style={{ height: `${SECTION_HEIGHT_VH}vh` }}
        >
            {/* Sticky viewport */}
            <div
                className="sticky top-0 h-screen flex flex-col items-center justify-center px-6"
                style={{ overflow: "visible" }}
            >
                {/* Header - ensure it's above 3D scene */}
                <div className="text-center mb-6 max-w-2xl relative" style={{ zIndex: 100 }}>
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

                {/* 3D Stage Container - centered, proper size */}
                <div
                    className="relative flex items-center justify-center"
                    style={{
                        width: "min(1300px, 96vw)",
                        height: "min(580px, 58vh)",
                        perspective: "1400px",
                        perspectiveOrigin: "50% 45%",
                    }}
                >
                    {/* Scene wrapper with diagonal tilt - NO global opacity */}
                    <motion.div
                        style={{
                            position: "relative",
                            width: "100%",
                            height: "100%",
                            transformStyle: "preserve-3d",
                            rotateX: 6,           // Subtle downward tilt (reduced for readability)
                            rotateY: sceneRotateY, // Scroll-driven Y rotation starting at 12°
                        }}
                    >
                        {/* Cards with unique staggered positions */}
                        {projects.map((project, index) => (
                            <DiagonalCard
                                key={project.id}
                                project={project}
                                index={index}
                                position={cardPositions[index]}
                                scrollProgress={scrollYProgress}
                                isHovered={hoveredIndex === index}
                                onHover={() => setHoveredIndex(index)}
                                onLeave={() => setHoveredIndex(null)}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Progress indicator */}
                <ProgressIndicator scrollProgress={scrollYProgress} />

                {/* Scroll hint */}
                <p className="mt-3 text-xs text-dim">
                    Scroll to explore systems
                </p>

                {/* Disclaimer */}
                <p className="mt-1 text-center text-xs text-faint">
                    All partnerships are under NDA.
                </p>
            </div>
        </section>
    );
}

// Diagonal card with unique position and PROPER depth-based visibility
function DiagonalCard({
    project,
    index,
    position,
    scrollProgress,
    isHovered,
    onHover,
    onLeave
}: {
    project: typeof projects[0];
    index: number;
    position: { x: number; y: number; z: number; rotateY: number };
    scrollProgress: MotionValue<number>;
    isHovered: boolean;
    onHover: () => void;
    onLeave: () => void;
}) {
    // Parallax: cards move slightly based on scroll and their depth
    const parallaxY = useTransform(scrollProgress, [0, 1], [0, position.z * 0.08]);

    // Compute final Y with parallax - MUST be outside style prop to avoid hydration error
    const motionY = useTransform(parallaxY, (py) => position.y + py);

    // FIXED OPACITY: Based on Z depth - foreground=1, mid=0.85, back=0.65 (never below 0.5)
    // Z ranges from 60 (far) to 350 (near)
    // Map: z=350 → opacity=1, z=200 → opacity=0.85, z=60 → opacity=0.6
    const depthNormalized = (position.z - 60) / (350 - 60); // 0 to 1
    const baseOpacity = 0.55 + depthNormalized * 0.45; // Range: 0.55 to 1.0

    // FIXED SCALE: Based on Z depth - foreground=1.02, back=0.88
    const baseScale = 0.88 + depthNormalized * 0.14; // Range: 0.88 to 1.02

    // FIXED Z-INDEX: Higher Z = higher z-index (closer card on top)
    const zIndex = Math.round(position.z);

    // Hover effects - subtle lift and shadow enhancement
    const hoverZ = isHovered ? 20 : 0;
    const hoverScale = isHovered ? 1.03 : 1;

    // Depth-based shadows: foreground = stronger, back = weaker
    const baseShadowOpacity = 0.3 + depthNormalized * 0.3;
    const baseShadow = `0 ${8 + depthNormalized * 16}px ${24 + depthNormalized * 32}px rgba(0, 0, 0, ${baseShadowOpacity})`;
    const hoverShadow = isHovered
        ? `0 32px 80px rgba(0, 0, 0, 0.65)`
        : baseShadow;

    return (
        <motion.div
            style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                transformStyle: "preserve-3d",
                x: position.x,
                y: motionY, // Use the pre-computed MotionValue
                z: position.z + hoverZ,
                rotateY: position.rotateY,
                scale: baseScale * hoverScale,
                zIndex,
                marginLeft: -CARD_WIDTH / 2,
                marginTop: -CARD_HEIGHT / 2,
            }}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            transition={{
                scale: { duration: 0.25, ease: [0.2, 0.8, 0.2, 1] },
                z: { duration: 0.25, ease: [0.2, 0.8, 0.2, 1] },
            }}
        >
            {/* Card surface - solid background, per-card opacity */}
            <div
                className="w-full h-full p-5 rounded-2xl"
                style={{
                    // SOLID background, no transparency fog
                    backgroundColor: "#1E1E1E",
                    // Subtle border for separation
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: hoverShadow,
                    backfaceVisibility: "hidden",
                    transition: "box-shadow 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
                    // Per-card opacity based on depth
                    opacity: baseOpacity,
                }}
            >
                <div className="flex flex-col h-full">
                    <span className="text-[11px] font-mono text-dim mb-2 uppercase tracking-wider">
                        {project.type}
                    </span>
                    <h3 className="text-base font-semibold mb-2 leading-tight text-foreground">
                        {project.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-3 flex-grow line-clamp-2">
                        {project.description}
                    </p>
                    <div className="space-y-1.5">
                        <ul className="flex flex-wrap gap-1.5">
                            {project.outcomes.slice(0, 2).map((outcome) => (
                                <li
                                    key={outcome}
                                    className="text-[10px] px-2 py-0.5 rounded bg-accent/15 text-accent"
                                >
                                    {outcome}
                                </li>
                            ))}
                        </ul>
                        <p className="text-[10px] text-faint">
                            Confidential
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

// Progress indicator
function ProgressIndicator({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
    const progressWidth = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);

    return (
        <div className="mt-5 w-32 h-1 bg-faint/30 rounded-full overflow-hidden">
            <motion.div
                className="h-full bg-accent rounded-full"
                style={{ width: progressWidth }}
            />
        </div>
    );
}
