// components/layout/Header.tsx
"use client";

import { useState } from "react";
import { Locale } from "../../lib/i18n";
import Button from "../ui/Button";

type NavItem = {
    id: string;
    label: string;
};

type HeaderProps = {
    locale: Locale;
    navItems: NavItem[];
    onNavClick: (id: string) => void;
};

export default function Header({ locale, navItems, onNavClick }: HeaderProps) {
    const [open, setOpen] = useState(false);

    const handleNav = (id: string) => {
        onNavClick(id);
        setOpen(false);
    };

    const switchLocale = (target: Locale) => {
        const path =
            typeof window !== "undefined" ? window.location.pathname : `/${locale}`;
        const parts = path.split("/");
        if (parts.length > 1) {
            parts[1] = target;
        }
        const next = parts.join("/") || `/${target}`;
        window.location.href = next;
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-[rgba(245,245,239,0.85)] backdrop-blur-xl border-b border-[rgba(0,0,0,0.06)]">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                {/* لوگو */}
                <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[var(--color-beige-500)] to-[var(--color-beige-600)] flex items-center justify-center text-xs font-bold text-[var(--color-porcelain-50)] shadow-md">
                        D
                    </div>
                    <span className="text-lg font-semibold text-[var(--color-carbon-black-900)]">
                        Datapd
                    </span>
                </div>

                {/* دسکتاپ */}
                <nav className="hidden items-center gap-3 text-sm md:flex">
                    {navItems.map((item) => (
                        <Button
                            key={item.id}
                            variant="glass"
                            className="px-3 py-1 text-xs md:text-sm"
                            onClick={() => handleNav(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}
                    <Button variant="glass" className="ml-2 px-4 py-2 text-sm">
                        Download
                    </Button>

                    <div className="ml-2 flex items-center gap-1 text-xs">
                        <button
                            className={`px-2 py-1 rounded-md transition-colors ${locale === "en"
                                    ? "text-[var(--color-beige-600)] font-semibold"
                                    : "text-[var(--color-carbon-black-600)] hover:bg-[rgba(0,0,0,0.03)]"
                                }`}
                            onClick={() => switchLocale("en")}
                        >
                            EN
                        </button>
                        <span className="text-[var(--color-carbon-black-400)]">/</span>
                        <button
                            className={`px-2 py-1 rounded-md transition-colors ${locale === "fa"
                                    ? "text-[var(--color-beige-600)] font-semibold"
                                    : "text-[var(--color-carbon-black-600)] hover:bg-[rgba(0,0,0,0.03)]"
                                }`}
                            onClick={() => switchLocale("fa")}
                        >
                            FA
                        </button>
                    </div>
                </nav>

                {/* منوی موبایل */}
                <button
                    className="md:hidden p-2 rounded-full hover:bg-[rgba(0,0,0,0.03)]"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-5 h-5 text-[var(--color-carbon-black-800)]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={
                                open
                                    ? "M6 18L18 6M6 6l12 12"
                                    : "M4 6h16M4 12h16M4 18h16"
                            }
                        />
                    </svg>
                </button>
            </div>

            {/* دراپ‌داون موبایل */}
            <div
                className={`md:hidden overflow-hidden bg-[rgba(245,245,239,0.95)] backdrop-blur-lg border-t border-[rgba(0,0,0,0.06)] transition-all duration-300 ${open ? "max-h-[70vh] py-4" : "max-h-0 py-0"
                    }`}
            >
                <div className="flex max-h-[60vh] w-full flex-col items-stretch gap-2 overflow-y-auto px-4">
                    {navItems.map((item) => (
                        <Button
                            key={item.id}
                            variant="glass"
                            className="w-full justify-center text-sm"
                            onClick={() => handleNav(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}
                    <Button
                        variant="glass"
                        className="w-full mt-2 justify-center text-sm font-semibold"
                    >
                        Download
                    </Button>
                </div>
            </div>
        </header>
    );
}
