"use client";

import { motion } from "framer-motion";

export default function GoldLine({
  className = "",
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: align === "center" ? "center" : "left" }}
      className={`gold-line h-px ${className}`}
    />
  );
}
