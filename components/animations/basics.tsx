"use client";

import { motion, Transition, Variants } from "motion/react";

import styles from "./index.module.css";

interface AnimationConfig {
  name: string;
  variants: Variants;
  transition?: Transition;
}

const ANIMATION_CONFIGS: AnimationConfig[] = [
  {
    name: "Rotate Fade In",
    variants: {
      initial: { scale: 0, rotate: 90, opacity: 0 },
      animate: { scale: 1, rotate: 0, opacity: 1 },
    },
    transition: { duration: 1, ease: "easeOut" },
  },
  {
    name: "Bounce In",
    variants: {
      initial: { scale: 0 },
      animate: { scale: 1 },
    },
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
    },
  },
  {
    name: "Slide Up",
    variants: {
      initial: { y: 50, opacity: 0 },
      animate: { y: 0, opacity: 1 },
    },
    transition: { duration: 0.8, ease: "backOut" },
  },
  {
    name: "Pulse",
    variants: {
      initial: { scale: 1 },
      animate: { scale: [1, 1.1, 1] },
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
  {
    name: "Infinite Rotate",
    variants: {
      initial: { rotate: 0, scale: 0.8 },
      animate: { rotate: 360, scale: 0.8 },
    },
    transition: {
      repeat: Infinity,
      repeatType: "loop",
      duration: 5,
      ease: "linear",
    },
  },
];

export const Basics = () => {
  return (
    <div className={styles.container}>
      {ANIMATION_CONFIGS.map((config) => (
        <motion.div
          key={config.name}
          initial="initial"
          animate="animate"
          variants={config.variants}
          transition={config.transition}
          className={styles.base}
        >
          <h3>{config.name}</h3>
        </motion.div>
      ))}
    </div>
  );
};
