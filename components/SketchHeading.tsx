"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export default function SketchHeading({ children }: { children: ReactNode }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <h2
      ref={headingRef}
      data-entered={entered}
      className="scribble-underline text-4xl font-bold text-foreground sm:text-5xl"
    >
      {children}
    </h2>
  );
}
