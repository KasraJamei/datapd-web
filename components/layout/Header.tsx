// components/layout/Header.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Locale } from "../../lib/i18n";
import Button from "../ui/Button";
import GlassToggle from "../ui/GlassToggle";
import Sidebar from "../ui/Sidebar";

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
    const [darkMode, setDarkMode] = useState(false);

    const isRTL =
        typeof document !== "undefined"
            ? document.documentElement.getAttribute("dir") === "rtl"
            : locale === "fa";

    useEffect(() => {
        if (typeof window === "undefined") return;
        const root = document.documentElement;
        if (darkMode) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
    }, [darkMode]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setOpen(false);
            }
        };
        if (typeof window !== "undefined") {
            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }
    }, []);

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

    const rightCluster = "hidden lg:flex items-center justify-end gap-5";

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 bg-[rgba(245,245,239,0.9)] backdrop-blur-xl border-b border-[rgba(0,0,0,0.06)]">
                <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4 gap-4">
                    <div className="flex w-full items-center justify-between lg:hidden">
                        {isRTL ? (
                            <>
                                {/* hamburger left in RTL */}
                                <button
                                    className="p-3 cursor-pointer"
                                    onClick={() => setOpen((v) => !v)}
                                    aria-label="Toggle menu"
                                >
                                    <svg
                                        className="w-7 h-7"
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
                                {/* logo right in RTL */}
                                <div className="flex flex-1 justify-end">
                                    <Image
                                        src="/images/datapd-gold-square-text.webp"
                                        alt="Datapd Logo Gold Square Text"
                                        width={180}
                                        height={60}
                                        className="h-16 w-auto object-contain"
                                        priority
                                    />
                                </div>
                            </>
                        ) : (
                            <>
                                {/* hamburger left in LTR */}
                                <button
                                    className="p-3 cursor-pointer"
                                    onClick={() => setOpen((v) => !v)}
                                    aria-label="Toggle menu"
                                >
                                    <svg
                                        className="w-7 h-7"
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
                                {/* logo right in LTR */}
                                <div className="flex flex-1 justify-end">
                                    <Image
                                        src="/images/datapd-gold-square-text.webp"
                                        alt="Datapd Logo Gold Square Text"
                                        width={180}
                                        height={60}
                                        className="h-16 w-auto object-contain"
                                        priority
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    <div className="hidden lg:flex lg:flex-1 lg:items-center lg:gap-4 lg:justify-start">
                        <Image
                            src="/images/datapd-gold-square-text.webp"
                            alt="Datapd Logo Gold Square Text"
                            width={180}
                            height={60}
                            className="h-16 w-auto object-contain"
                            priority
                        />
                    </div>

                    <nav className="hidden lg:flex items-center gap-5 text-base absolute left-1/2 -translate-x-1/2">
                        {navItems.map((item) => (
                            <Button
                                key={item.id}
                                variant="glass"
                                className="px-5 py-2 text-base"
                                onClick={() => handleNav(item.id)}
                            >
                                {item.label}
                            </Button>
                        ))}
                    </nav>

                    <div className={rightCluster}>
                        <GlassToggle
                            value={darkMode ? "dark" : "light"}
                            onChange={(key) => setDarkMode(key === "dark")}
                            options={[
                                {
                                    key: "light",
                                    label: (
                                        <svg
                                            className="h-5 w-5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                        >
                                            <circle cx="12" cy="12" r="4" />
                                            <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.64 5.64 4.22 4.22M19.78 19.78l-1.42-1.42M5.64 18.36 4.22 19.78M19.78 4.22l-1.42 1.42" />
                                        </svg>
                                    ),
                                },
                                {
                                    key: "dark",
                                    label: (
                                        <svg
                                            className="h-5 w-5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                        >
                                            <path d="M21 12.79A9 9 0 0 1 12.21 3 7 7 0 1 0 21 12.79z" />
                                        </svg>
                                    ),
                                },
                            ]}
                        />
                        <GlassToggle
                            value={locale}
                            onChange={(key) =>
                                key === "en" || key === "fa"
                                    ? switchLocale(key as Locale)
                                    : undefined
                            }
                            options={[
                                { key: "en", label: "EN" },
                                { key: "fa", label: "FA" },
                            ]}
                        />
                    </div>
                </div>
            </header>

            <div
                className={`fixed inset-x-0 top-[97px] z-40 bg-[rgba(245,245,239,0.95)] backdrop-blur-lg border-t border-[rgba(0,0,0,0.06)] transition-all duration-300 overflow-hidden ${open ? "max-h-[80vh] py-4" : "max-h-0 py-0"
                    } sm:hidden`}
            >
                <div
                    className={`flex max-h-[calc(80vh-2rem)] flex-col gap-3 overflow-y-auto px-6 ${isRTL ? "items-end text-right" : "items-start text-left"
                        }`}
                >
                    {navItems.map((item) => (
                        <Button
                            key={item.id}
                            variant="glass"
                            className={`w-full text-base py-3 ${isRTL ? "text-right" : "text-left"
                                }`}
                            onClick={() => handleNav(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}

                    <div className="mt-4 flex flex-col items-center gap-3 w-full">
                        <GlassToggle
                            value={darkMode ? "dark" : "light"}
                            onChange={(key) => setDarkMode(key === "dark")}
                            options={[
                                {
                                    key: "light",
                                    label: (
                                        <>
                                            <svg
                                                className="h-5 w-5"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                            >
                                                <circle cx="12" cy="12" r="4" />
                                                <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.64 5.64 4.22 4.22M19.78 19.78l-1.42-1.42M5.64 18.36 4.22 19.78M19.78 4.22l-1.42 1.42" />
                                            </svg>
                                            <span>Light</span>
                                        </>
                                    ),
                                },
                                {
                                    key: "dark",
                                    label: (
                                        <>
                                            <svg
                                                className="h-5 w-5"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                            >
                                                <path d="M21 12.79A9 9 0 0 1 12.21 3 7 7 0 1 0 21 12.79z" />
                                            </svg>
                                            <span>Dark</span>
                                        </>
                                    ),
                                },
                            ]}
                            className="w-full max-w-[220px]"
                        />
                        <GlassToggle
                            value={locale}
                            onChange={(key) =>
                                key === "en" || key === "fa"
                                    ? switchLocale(key as Locale)
                                    : undefined
                            }
                            options={[
                                { key: "en", label: "EN" },
                                { key: "fa", label: "FA" },
                            ]}
                            className="w-full max-w-[160px]"
                        />
                    </div>
                </div>
            </div>

            <div className="hidden sm:block">
                <Sidebar
                    open={open}
                    onClose={() => setOpen(false)}
                    navItems={navItems}
                    onNavClick={handleNav}
                    locale={locale}
                    onLocaleChange={(target) => switchLocale(target as Locale)}
                    darkMode={darkMode}
                    onDarkModeChange={setDarkMode}
                />
            </div>
        </>
    );
}
