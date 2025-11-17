// components/ui/Button.tsx
import { ReactNode } from "react";

type Variant = "primary" | "outline" | "glass";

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
        glass: "btn-glass",
    };

    const base = variants[variant];

    return (
        <button type={type} onClick={onClick} className={`${base} ${className}`}>
            <span>{children}</span>
        </button>
    );
}
