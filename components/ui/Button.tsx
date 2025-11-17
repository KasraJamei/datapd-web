// components/ui/Button.tsx
import { ReactNode } from "react";

type Variant = "primary" | "outline" | "liquid";

type ButtonProps = {
    children: ReactNode;
    variant?: Variant;
    className?: string;
    type?: "button" | "submit";
    onClick?: () => void;
};

export default function Button({
    children,
    variant = "primary",
    className = "",
    type = "button",
    onClick,
}: ButtonProps) {
    const variants: Record<Variant, string> = {
        primary: "btn btn-primary",
        outline: "btn btn-outline",
        liquid: "btn-liquid",
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${variants[variant]} ${className}`}
        >
            <span>{children}</span>
        </button>
    );
}
