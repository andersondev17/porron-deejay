import React from "react";

interface SynapseXLogoProps {
  className?: string;
  size?: number | string;
}

export default function SynapseXLogo({ className = "", size = 18 }: SynapseXLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Sleek minimalist headphones design */}
      <path d="M3 14c0-4.97 4.03-9 9-9s9 4.03 9 9" />
      <path d="M21 12v3a3 3 0 0 1-3 3h-1a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h4z" />
      <path d="M3 12h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a3 3 0 0 1-3-3v-3z" />
      <path d="M12 5v4" />
      <circle cx="12" cy="11" r="1.5" fill="currentColor" />
    </svg>
  );
}
