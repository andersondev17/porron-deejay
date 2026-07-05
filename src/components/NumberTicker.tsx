import React, { useEffect, useState, useRef } from "react";

interface NumberTickerProps {
  value: number;
  decimals?: number;
  duration?: number; // duration in ms
  prefix?: string;
  suffix?: string;
}

export default function NumberTicker({
  value,
  decimals = 0,
  duration = 2000,
  prefix = "",
  suffix = "",
}: NumberTickerProps) {
  const [current, setCurrent] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Easing function: easeOutQuart for ultra-smooth deceleration
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            setCurrent(easeProgress * value);
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCurrent(value);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = elementRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [value, duration]);

  return (
    <span ref={elementRef} className="tabular-nums font-black">
      {prefix}
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}
