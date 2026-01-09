import { Variants, Easing } from "framer-motion";

// Core timing
export const EASING: Easing = [0.2, 0.8, 0.2, 1];
export const DURATION = 0.6;
export const DURATION_FAST = 0.4;

// Basic fade in (no transform)
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: DURATION, ease: EASING },
    },
};

// Fade up (small Y offset)
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: DURATION, ease: EASING },
    },
};

// Stagger container
export const staggerContainer: Variants = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

// Stagger item (for use inside stagger container)
export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: DURATION, ease: EASING },
    },
};

// Scroll-linked fade up (for whileInView)
export const scrollFadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: EASING },
    },
};

// Floating card (for parallax-style effects)
export const floatingCard: Variants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.9, ease: EASING },
    },
};

// Crossfade for sticky media
export const crossfade: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: DURATION_FAST, ease: EASING },
    },
    exit: {
        opacity: 0,
        transition: { duration: DURATION_FAST, ease: EASING },
    },
};

// Scale up (for hover states)
export const scaleUp: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: DURATION, ease: EASING },
    },
};
