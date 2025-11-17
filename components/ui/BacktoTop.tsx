// components/ui/BackToTop.tsx
"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handler = () => {
            setVisible(window.scrollY > 300);
        };
        window.addEventListener("scroll", handler);
        handler();
        return () => window.removeEventListener("scroll", handler);
    }, []);

    if (!visible) return null;

    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-beige-500 bg-gradient-to-br from-beige-500 to-beige-600 text-porcelain-50 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 active:scale-95"
            aria-label="Back to top"
        >
            <span className="absolute inset-0 rounded-full bg-gradient-to-t from-white/0 via-white/30 to-white/0 opacity-0 transition-opacity duration-300 hover:opacity-100" />
            <svg
                className="relative z-10 h-5 w-5"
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
