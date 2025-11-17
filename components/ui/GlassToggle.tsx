// components/ui/GlassToggle.tsx
"use client";

import { ReactNode, useEffect, useState } from "react";

type OptionKey = string;

type Option = {
    key: OptionKey;
    label: ReactNode;
};

type GlassToggleProps = {
    value: OptionKey;
    onChange: (value: OptionKey) => void;
    options: [Option, Option];
    className?: string;
};

export default function GlassToggle({
    value,
    onChange,
    options,
    className = "",
}: GlassToggleProps) {
    const [left, right] = options;
    const isRight = value === right.key;
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        setMounted(true);
    }, []);

    const handleClick = () => {
        onChange(isRight ? left.key : right.key);
    };

    if (!mounted) {
        return (
            <button
                type="button"
                onClick={handleClick}
                className={`relative inline-flex items-center rounded-full p-0.5 text-[11px] transition-all duration-200 cursor-pointer ${className}`}
            >
                <div className="absolute inset-0 rounded-full bg-[rgba(0,0,0,0.03)] border border-[rgba(0,0,0,0.06)]" />
                <div
                    className={`absolute inset-y-0 left-0.5 my-0.5 w-[calc(50%-2px)] rounded-full overflow-hidden transition-transform duration-300 ease-in-out will-change-transform ${isRight ? "translate-x-[calc(100%+2px)]" : "translate-x-[2px]"
                        }`}
                >
                    <div className="btn-glass w-full h-full px-0 py-0" />
                </div>
                <div className="relative z-10 flex w-full items-center justify-between gap-3 px-2 py-0.5">
                    <span
                        className={`flex items-center gap-1 transition-colors duration-150 ${!isRight
                                ? "text-[var(--color-carbon-black-900)]"
                                : "text-[var(--color-carbon-black-500)]"
                            }`}
                    >
                        {left.label}
                    </span>
                    <span
                        className={`flex items-center gap-1 transition-colors duration-150 ${isRight
                                ? "text-[var(--color-carbon-black-900)]"
                                : "text-[var(--color-carbon-black-500)]"
                            }`}
                    >
                        {right.label}
                    </span>
                </div>
            </button>
        );
    }

    const isRTL = document.documentElement.getAttribute("dir") === "rtl";

    const translateX = isRTL
        ? isRight
            ? "translate-x-[calc(-100%-2px)]"
            : "translate-x-[-2px]"
        : isRight
            ? "translate-x-[calc(100%+2px)]"
            : "translate-x-[2px]";

    const position = isRTL ? "inset-y-0 right-0.5" : "inset-y-0 left-0.5";

    return (
        <button
            type="button"
            onClick={handleClick}
            className={`relative inline-flex items-center rounded-full p-0.5 text-[11px] transition-all duration-200 cursor-pointer ${className}`}
        >
            <div className="absolute inset-0 rounded-full bg-[rgba(0,0,0,0.03)] border border-[rgba(0,0,0,0.06)]" />
            <div
                className={`absolute ${position} my-0.5 w-[calc(50%-2px)] rounded-full overflow-hidden transition-transform duration-300 ease-in-out will-change-transform ${translateX}`}
            >
                <div className="btn-glass w-full h-full px-0 py-0" />
            </div>
            <div className="relative z-10 flex w-full items-center justify-between gap-3 px-2 py-0.5">
                <span
                    className={`flex items-center gap-1 transition-colors duration-150 ${!isRight
                            ? "text-[var(--color-carbon-black-900)]"
                            : "text-[var(--color-carbon-black-500)]"
                        }`}
                >
                    {left.label}
                </span>
                <span
                    className={`flex items-center gap-1 transition-colors duration-150 ${isRight
                            ? "text-[var(--color-carbon-black-900)]"
                            : "text-[var(--color-carbon-black-500)]"
                        }`}
                >
                    {right.label}
                </span>
            </div>
        </button>
    );
}
