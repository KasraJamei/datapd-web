// app/[locale]/layout.tsx
import "../globals.css";
import { ReactNode } from "react";
import { Locale, defaultLocale, isLocale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";

type LayoutParams = {
    locale: string;
};

type LayoutProps = {
    children: ReactNode;
    params: Promise<LayoutParams>;
};

export async function generateStaticParams() {
    return [{ locale: "en" }, { locale: "fa" }];
}

export async function generateMetadata({
    params,
}: {
    params: Promise<LayoutParams>;
}) {
    const { locale: rawLocale } = await params;
    const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
    const m = getMessages(locale);

    return {
        title:
            locale === "en"
                ? "Datapd | Managed Hosting & Domains"
                : "Datapd | هاستینگ و دامنه مدیریت‌شده",
        description: m.hero.subtitle,
    };
}

export default async function LocaleLayout({
    children,
    params,
}: LayoutProps) {
    const { locale: rawLocale } = await params;
    const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
    const dir = locale === "fa" ? "rtl" : "ltr";

    return (
        <html lang={locale} dir={dir}>
            <head>
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700&display=swap"
                />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
                />
            </head>
            <body className={`main-container ${locale === "fa" ? "font-fa" : "font-en"}`}>
                <svg width="0" height="0" style={{ position: "absolute" }}>
                    <filter id="btn-glass">
                        <feTurbulence
                            type="turbulence"
                            baseFrequency="0.02"
                            numOctaves="3"
                            seed="2"
                            result="turb"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="turb"
                            scale="20"
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </svg>

                {children}
            </body>
        </html>
    );
}
