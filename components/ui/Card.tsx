// components/ui/Card.tsx
import { ReactNode } from "react";

type Variant = "default" | "muted" | "dark";

type CardProps = {
    children: ReactNode;
    variant?: Variant;
    className?: string;
};

const base =
    "rounded-2xl border p-6 shadow-sm";

const variants: Record<Variant, string> = {
    default: "bg-porcelain-50 border-porcelain-200",
    muted: "bg-porcelain-100 border-porcelain-200",
    dark:
        "bg-carbon-black-800 border-carbon-black-700 text-porcelain-50",
};

export default function Card({
    children,
    variant = "default",
    className = "",
}: CardProps) {
    return (
        <div className={`${base} ${variants[variant]} ${className}`}>
            {children}
        </div>
    );
}
