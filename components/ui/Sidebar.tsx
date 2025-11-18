// components/ui/Sidebar.tsx
"use client";

import { ReactNode, useEffect, useState } from "react";
import Button from "./Button";

type SidebarProps = {
    open: boolean;
    onClose: () => void;
    navItems: { id: string; label: ReactNode }[];
    onNavClick: (id: string) => void;
    locale: string;
    onLocaleChange: (locale: string) => void;
    darkMode: boolean;
    onDarkModeChange: (mode: boolean) => void;
};

export default function Sidebar({
    open,
    onClose,
    navItems,
    onNavClick,
    locale,
    onLocaleChange,
    darkMode,
    onDarkModeChange,
}: SidebarProps) {
    const [isRTL, setIsRTL] = useState(false);

    useEffect(() => {
        if (typeof document === "undefined") return;
        const dir = document.documentElement.getAttribute("dir") || "ltr";
        // eslint-disable-next-line react-hooks/exhaustive-deps
        setIsRTL(dir === "rtl");
    }, []);

    const sideClass = isRTL ? "right-0 border-l" : "left-0 border-r";
    const translateClass = isRTL
        ? open
            ? "translate-x-0"
            : "translate-x-full"
        : open
            ? "translate-x-0"
            : "-translate-x-full";

    const textAlign = isRTL ? "text-right items-end" : "text-left items-start";

    return (
        <>
            <div
                className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={onClose}
            />
            <aside
                className={`fixed top-[97px] bottom-0 ${sideClass} w-72 bg-[rgba(245,245,239,0.95)] backdrop-blur-lg border-[rgba(0,0,0,0.06)] p-6 z-50 flex flex-col shadow-xl transform transition-transform duration-300 ease-out ${translateClass}`}
                onClick={(e) => e.stopPropagation()}
            >
                <nav
                    className={`flex flex-col gap-4 flex-grow overflow-y-auto ${textAlign}`}
                >
                    {navItems.map((item) => (
                        <Button
                            key={item.id}
                            variant="glass"
                            className="w-full justify-start px-4 py-2"
                            onClick={() => {
                                onNavClick(item.id);
                                onClose();
                            }}
                        >
                            {item.label}
                        </Button>
                    ))}
                </nav>

                <div className={`mt-6 flex flex-col gap-4 ${textAlign}`}>
                    <div className="flex justify-between items-center w-full">
                        <span>Theme</span>
                        <Button
                            variant="glass"
                            className="px-3 py-1"
                            onClick={() => onDarkModeChange(!darkMode)}
                        >
                            {darkMode ? "Dark" : "Light"}
                        </Button>
                    </div>
                    <div className="flex justify-between items-center w-full">
                        <span>Language</span>
                        <Button
                            variant="glass"
                            className="px-3 py-1"
                            onClick={() => onLocaleChange(locale === "en" ? "fa" : "en")}
                        >
                            {locale.toUpperCase()}
                        </Button>
                    </div>
                </div>
            </aside>
        </>
    );
}
