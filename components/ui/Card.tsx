// components/ui/Card.tsx
import { ReactNode } from "react";

type Variant = "default" | "muted" | "dark";

type CardProps = {
    children: ReactNode;
    variant?: Variant;
    className?: string;
};

export default function Card({
    children,
    variant = "default",
    className = "",
}: CardProps) {
    const variants: Record<Variant, string> = {
        default: "card",
        muted: "card-muted",
        dark: "card-dark",
    };

    return (
        <div className={`${variants[variant]} ${className}`}>
            {children}
        </div>
    );
}
