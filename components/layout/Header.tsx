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
        <header className="fixed inset-x-0 top-0 z-50 bg-porcelain-50/85 backdrop-blur-xl border-b border-porcelain-200">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-beige-500 to-beige-600 flex items-center justify-center text-xs font-bold text-porcelain-50 shadow-md">
                        D
                    </div>
                    <span className="text-lg font-semibold text-carbon-black-900">
                        Datapd
                    </span>
                </div>

                <nav className="hidden items-center gap-6 text-sm md:flex">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleNav(item.id)}
                            className="nav-link"
                        >
                            {item.label}
                        </button>
                    ))}
                    <Button onClick={() => handleNav("contact")} className="ml-4">
                        Download
                    </Button>
                    <div className="flex items-center gap-1 text-xs">
                        <button
                            className={`px-2 py-1 rounded-md transition-colors ${locale === "en"
                                    ? "text-beige-600 font-semibold"
                                    : "text-carbon-black-600 hover:bg-porcelain-100"
                                }`}
                            onClick={() => switchLocale("en")}
                        >
                            EN
                        </button>
                        <span className="text-carbon-black-400">/</span>
                        <button
                            className={`px-2 py-1 rounded-md transition-colors ${locale === "fa"
                                    ? "text-beige-600 font-semibold"
                                    : "text-carbon-black-600 hover:bg-porcelain-100"
                                }`}
                            onClick={() => switchLocale("fa")}
                        >
                            FA
                        </button>
                    </div>
                </nav>

                <button
                    className="md:hidden p-2 rounded-full hover:bg-porcelain-100"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-5 h-5 text-carbon-black-800"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                        />
                    </svg>
                </button>
            </div>

            <div
                className={`md:hidden overflow-hidden bg-porcelain-50/95 backdrop-blur-lg border-t border-porcelain-200 transition-all duration-300 ${open ? "max-h-[70vh] py-4" : "max-h-0 py-0"
                    }`}
            >
                <div className="flex max-h-[60vh] w-full flex-col items-center gap-2 overflow-y-auto px-4">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleNav(item.id)}
                            className="w-full rounded-lg py-3 text-center text-sm font-medium text-carbon-black-700 hover:bg-porcelain-100 hover:text-beige-600"
                        >
                            {item.label}
                        </button>
                    ))}
                    <Button className="w-full mt-2" onClick={() => handleNav("contact")}>
                        Download
                    </Button>
                    <div className="mt-4 flex w-full gap-2">
                        <button
                            className={`flex-1 py-2.5 rounded-lg text-xs font-semibold ${locale === "en"
                                    ? "bg-beige-500 text-porcelain-50 shadow-sm"
                                    : "bg-porcelain-200 text-carbon-black-700 hover:bg-porcelain-300"
                                }`}
                            onClick={() => switchLocale("en")}
                        >
                            English
                        </button>
                        <button
                            className={`flex-1 py-2.5 rounded-lg text-xs font-semibold ${locale === "fa"
                                    ? "bg-beige-500 text-porcelain-50 shadow-sm"
                                    : "bg-porcelain-200 text-carbon-black-700 hover:bg-porcelain-300"
                                }`}
                            onClick={() => switchLocale("fa")}
                        >
                            [translate:فارسی]
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
