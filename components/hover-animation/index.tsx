"use client";

import { motion, Variants } from "motion/react";

import styles from "./index.module.css";

interface HoverAnimationConfig {
  name: string;
  whileHover: any;
  whileTap?: any;
}

const HOVER_CONFIGS: HoverAnimationConfig[] = [
  {
    name: "Scale Up",
    whileHover: { scale: 1.1 },
    whileTap: { scale: 0.95 },
  },
  {
    name: "Rotate & Lift",
    whileHover: { scale: 1.1, rotate: 5, y: -10 },
    whileTap: { scale: 0.95 },
  },
  {
    name: "Shadow Glow",
    whileHover: {
      scale: 1.05,
      boxShadow: "0px 10px 30px rgba(59, 130, 246, 0.5)",
    },
    whileTap: { scale: 0.98 },
  },
  {
    name: "Color Shift",
    whileHover: {
      backgroundColor: "#2563eb",
      scale: 1.05,
    },
    whileTap: { scale: 0.95 },
  },
  {
    name: "Corner Spin",
    whileHover: {
      borderRadius: "50%",
      rotate: 90,
    },
    whileTap: { scale: 0.8 },
  },
];

export const HoverEffects = () => {
  return (
    <div className={styles.container}>
      {HOVER_CONFIGS.map((config) => (
        <motion.div
          key={config.name}
          whileHover={config.whileHover}
          whileTap={config.whileTap}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={styles.card}
        >
          <h3>{config.name}</h3>
        </motion.div>
      ))}
    </div>
  );
};
