"use client";

import { useEffect, useState } from "react";

interface RiseRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  durationMs?: number;
  yOffset?: number;
  masked?: boolean;
  className?: string;
}

export default function RiseReveal({
  children,
  delayMs = 0,
  durationMs = 1000,
  yOffset = 28,
  masked = true,
  className = "",
}: RiseRevealProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setShown(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs]);

  const inner = (
    <div
      style={{
        transform: shown ? "translateY(0px)" : `translateY(${yOffset}px)`,
        opacity: shown ? 1 : 0,
        transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${Math.round(
          durationMs * 0.8
        )}ms ease-out`,
      }}
    >
      {children}
    </div>
  );

  if (masked) {
    return <div className={`overflow-hidden ${className}`}>{inner}</div>;
  }

  return <div className={className}>{inner}</div>;
}