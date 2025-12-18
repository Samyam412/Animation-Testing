"use client";

import { motion } from "motion/react";

export default function FadeIn() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-2xl font-bold text-red-500"
    >
      <h1>Fade In</h1>
    </motion.div>
  );
}
