"use client";

import { cn } from "@/lib/utils";

interface PinoLogoProps {
  className?: string;
  showText?: boolean;
  variant?: "light" | "dark";
}

export function PinoLogo({ className, showText = true, variant = "dark" }: PinoLogoProps) {
  const textColor = variant === "light" ? "#FFFFFF" : "#0F172A";
  const subTextColor = variant === "light" ? "rgba(255,255,255,0.85)" : "#6B87A8";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 200 200"
        className="h-11 w-11 shrink-0"
        role="img"
        aria-label="PINO Biomedical Solutions logo"
      >
        <defs>
          <linearGradient id="pinoTealGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F7A6E" />
            <stop offset="100%" stopColor="#0a5d54" />
          </linearGradient>
        </defs>
        {/* Outer circle */}
        <circle cx="100" cy="100" r="95" fill="url(#pinoTealGrad)" stroke="#FFFFFF" strokeWidth="3" />
        {/* Inner ring */}
        <circle cx="100" cy="100" r="88" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.35" />
        {/* Crossed tools */}
        <g stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9">
          <line x1="68" y1="132" x2="120" y2="80" />
          <path d="M 118 82 L 126 74 L 132 80 L 124 88" fill="#FFFFFF" fillOpacity="0.9" />
          <circle cx="68" cy="132" r="3" fill="#FFFFFF" fillOpacity="0.9" stroke="none" />
          <line x1="80" y1="80" x2="132" y2="132" />
          <rect x="128" y="128" width="12" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.9" stroke="none" transform="rotate(45 134 132)" />
          <path d="M 78 82 L 74 78 L 80 72 L 84 76 Z" fill="#FFFFFF" fillOpacity="0.9" stroke="none" />
        </g>
        {/* P letter */}
        <text x="100" y="115" fontFamily="Poppins, Arial, sans-serif" fontSize="80" fontWeight="900" fill="#FFFFFF" textAnchor="middle" dominantBaseline="middle" letterSpacing="-4">P</text>
        {/* PINO wordmark */}
        <text x="100" y="148" fontFamily="Poppins, Arial, sans-serif" fontSize="18" fontWeight="800" fill="#FFFFFF" textAnchor="middle" letterSpacing="3">PINO</text>
        {/* Subtitle */}
        <text x="100" y="168" fontFamily="Inter, Arial, sans-serif" fontSize="7.5" fontWeight="500" fill="#FFFFFF" fillOpacity="0.9" textAnchor="middle" letterSpacing="1.8">BIOMEDICAL SOLUTIONS</text>
      </svg>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-heading text-lg font-extrabold tracking-tight" style={{ color: textColor }}>
            PINO
          </span>
          <span className="text-[10px] font-medium uppercase tracking-widest" style={{ color: subTextColor }}>
            Biomedical Solutions
          </span>
        </div>
      )}
    </div>
  );
}
