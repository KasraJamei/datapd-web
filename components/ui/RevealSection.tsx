// components/ui/RevealSection.tsx
"use client";

import { useRef, useState, useEffect, ReactNode } from "react";

type Props = {
    children: ReactNode;
    className?: string;
    effect?: "fade" | "slide-up";
    delay?: number;
};

export default function RevealSection({ children, className = "", effect = "fade", delay = 200 }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (!ref.current) return;
        const observer = new window.IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setShow(true), delay);
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [delay]);

    const transition =
        effect === "slide-up"
            ? "transition-all duration-1000 ease-out"
            : "transition-opacity duration-1000 ease-out";
    const style =
        effect === "slide-up"
            ? `${transition} ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`
            : `${transition} ${show ? "opacity-100" : "opacity-0"}`;

    return (
        <div ref={ref} className={`${style} ${className}`}>
            {children}
        </div>
    );
}
