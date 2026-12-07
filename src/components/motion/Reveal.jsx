"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Where the element comes from before it appears
const hiddenStyles = {
  up: "translate-y-10",
  left: "-translate-x-10",
  right: "translate-x-10",
  scale: "scale-95",
};

// Shows its children with a smooth animation when they scroll into view.
// Example: <Reveal from="left" delay={200}>...</Reveal>
// `as` changes the HTML tag, e.g. as="li" inside a list.
export default function Reveal({ children, from = "up", delay = 0, className, as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-1000 ease-out motion-reduce:transition-none",
        visible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : `opacity-0 ${hiddenStyles[from]}`,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
