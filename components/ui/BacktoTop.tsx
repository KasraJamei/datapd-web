// components/ui/BackToTop.tsx
"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [darkBg, setDarkBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY;
      setVisible(y > 300);
      // adjust this threshold to where your dark section starts
      setDarkBg(y > 800);
    };

    window.addEventListener("scroll", handler);
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  const iconClass = darkBg
    ? "backtotop-icon-dark"
    : "backtotop-icon-light";

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="btn-glass fixed bottom-6 right-6 z-50 h-11 w-11 flex items-center justify-center p-0"
      aria-label="Back to top"
    >
      <svg
        className={`h-5 w-5 ${iconClass}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 15l7-7 7 7"
        />
      </svg>
    </button>
  );
}
