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
        <header className="fixed inset-x-0 top-0 z-30 bg-porcelain-50/90 backdrop-blur border-b border-porcelain-200">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-beige-500 text-xs font-bold text-porcelain-50">
                        D
                    </div>
                    <span className="text-base font-semibold text-carbon-black-900">
                        Datapd
                    </span>
                </div>

                <nav className="hidden items-center gap-6 text-sm md:flex">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => handleNav(item.id)}
                            className="text-carbon-black-700 hover:text-beige-600 transition-colors"
                        >
                            {item.label}
                        </button>
                    ))}
                    <Button className="ml-2" onClick={() => handleNav("contact")}>
                        Download
                    </Button>
                    <div className="flex items-center gap-2 text-xs">
                        <button
                            className={`px-1 transition-opacity ${locale === "en" ? "font-semibold" : "opacity-60"
                                }`}
                            onClick={() => switchLocale("en")}
                        >
                            EN
                        </button>
                        <span className="text-carbon-black-400">/</span>
                        <button
                            className={`px-1 transition-opacity ${locale === "fa" ? "font-semibold" : "opacity-60"
                                }`}
                            onClick={() => switchLocale("fa")}
                        >
                            FA
                        </button>
                    </div>
                </nav>

                <button
                    className="inline-flex items-center justify-center rounded-md border border-porcelain-300 p-2 md:hidden"
                    onClick={() => setOpen((v) => !v)}
                >
                    <div className="flex flex-col gap-1">
                        <span className="block h-0.5 w-5 bg-carbon-black-800" />
                        <span className="block h-0.5 w-5 bg-carbon-black-800" />
                        <span className="block h-0.5 w-5 bg-carbon-black-800" />
                    </div>
                </button>
            </div>

            {open && (
                <div className="border-t border-porcelain-200 bg-porcelain-50 md:hidden">
                    <div className="flex flex-col gap-2 px-4 py-3 text-sm">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNav(item.id)}
                                className="w-full text-left text-carbon-black-800 py-1"
                            >
                                {item.label}
                            </button>
                        ))}
                        <Button
                            className="mt-2 w-full justify-center"
                            onClick={() => handleNav("contact")}
                        >
                            Download
                        </Button>
                        <div className="mt-2 flex items-center gap-2 text-xs">
                            <button
                                className={`px-1 ${locale === "en" ? "font-semibold" : "opacity-60"
                                    }`}
                                onClick={() => switchLocale("en")}
                            >
                                EN
                            </button>
                            <span className="text-carbon-black-400">/</span>
                            <button
                                className={`px-1 ${locale === "fa" ? "font-semibold" : "opacity-60"
                                    }`}
                                onClick={() => switchLocale("fa")}
                            >
                                FA
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
