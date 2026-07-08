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
      {/* Actual PINO logo from the business card */}
      <div className="relative shrink-0">
        <div className="absolute inset-0 rounded-full bg-[#0F7A6E]/20 blur-md scale-110" aria-hidden />
        <img
          src="/logo-cropped.png"
          alt="PINO Biomedical Solutions logo"
          className="relative h-14 w-14 rounded-full object-cover ring-2 ring-white shadow-lg"
          width={56}
          height={56}
        />
      </div>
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
