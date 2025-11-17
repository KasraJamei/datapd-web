// components/ui/Button.tsx
import { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghostLight";

type ButtonProps = {
    children: ReactNode;
    variant?: Variant;
    className?: string;
    type?: "button" | "submit";
    onClick?: () => void;
};

const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-xs sm:text-sm font-semibold transition-colors border";

const variants: Record<Variant, string> = {
    primary:
        "bg-beige-500 border-beige-500 text-porcelain-50 hover:bg-beige-600",
    outline:
        "bg-transparent border-porcelain-300 text-carbon-black-800 hover:bg-porcelain-100",
    ghostLight:
        "bg-transparent border-porcelain-200/40 text-porcelain-50 hover:bg-carbon-black-800",
};

export default function Button({
    children,
    variant = "primary",
    className = "",
    type = "button",
    onClick,
}: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`${base} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
}
