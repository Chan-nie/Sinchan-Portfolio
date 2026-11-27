"use client";

import { useEffect, useState } from "react";

interface AutoFillTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p" | "div";
  delayMs?: number;
  wordStepMs?: number;
  softEdgeWords?: number;
}

export default function AutoFillText({
  text,
  className = "",
  as: Tag = "p",
  delayMs = 200,
  wordStepMs = 95,
  softEdgeWords = 3,
}: AutoFillTextProps) {
  const words = text.trim().split(/\s+/);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(words.length + softEdgeWords);
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    const totalDuration = Math.max(words.length * wordStepMs, 400);

    const startTimer = window.setTimeout(() => {
      const step = (now: number) => {
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / totalDuration);
        setProgress(t * (words.length + softEdgeWords));

        if (t < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
    };
  }, [delayMs, wordStepMs, softEdgeWords, words.length]);

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const fill = Math.max(0, Math.min(1, (progress - idx) / softEdgeWords));
        const isLit = fill > 0.6;

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              opacity: 0.25 + fill * 0.75,
              color: isLit ? "#FBF5FF" : "#E8B4B8",
              transform: `translateY(${(1 - fill) * 6}px)`,
              transition: "opacity 180ms ease-out, color 220ms ease-out, transform 240ms ease-out",
            }}
            className="mr-[0.28em] inline-block"
          >
            {word}
          </span>
        );
      })}
    </Tag>
  );
}