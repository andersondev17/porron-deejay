import React from "react";
import { motion } from "motion/react";

interface SquashHamburgerProps {
  isOpen: boolean;
  isMobile?: boolean;
}

export default function SquashHamburger({ isOpen, isMobile = false }: SquashHamburgerProps) {
  // Sizing definitions
  const width = isMobile ? 15 : 18;
  const height = isMobile ? 10 : 12;
  const barHeight = isMobile ? 1.2 : 1.5;

  // Vertical offsets to center top and bottom bars when open
  const centerOffset = (height - barHeight) / 2;

  const transition = {
    type: "spring",
    stiffness: 300,
    damping: 20,
  } as const;

  return (
    <div
      style={{ width, height }}
      className="relative flex flex-col justify-between pointer-events-none"
    >
      {/* Top Bar */}
      <motion.span
        className="absolute left-0 w-full bg-white rounded-full origin-center"
        style={{ height: barHeight }}
        animate={{
          y: isOpen ? centerOffset : 0,
          rotate: isOpen ? 45 : 0,
        }}
        transition={transition}
      />

      {/* Middle Bar */}
      <motion.span
        className="absolute left-0 w-full bg-white rounded-full origin-center"
        style={{ height: barHeight, top: centerOffset }}
        animate={{
          opacity: isOpen ? 0 : 1,
          scale: isOpen ? 0 : 1,
        }}
        transition={transition}
      />

      {/* Bottom Bar */}
      <motion.span
        className="absolute left-0 w-full bg-white rounded-full origin-center"
        style={{ height: barHeight, bottom: 0 }}
        animate={{
          y: isOpen ? -centerOffset : 0,
          rotate: isOpen ? -45 : 0,
        }}
        transition={transition}
      />
    </div>
  );
}
