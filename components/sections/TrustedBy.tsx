// components/sections/TrustedBy.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";

type Props = { locale: Locale };

const logos = [
    "Amazon",
    "Google",
    "Lenovo",
    "PayPal",
    "Shopify",
    "Spotify",
    "Meta",
    "IBM",
    "Microsoft",
    "Apple",
];

export default function TrustedBy({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-porcelain-50 border-b border-porcelain-200">
            <div className="mx-auto max-w-6xl px-4 py-16">
                <p className="text-center text-sm font-semibold uppercase tracking-widest text-carbon-black-600">
                    {m.trustedBy.kicker}
                </p>

                {/* start of trusted-by slider */}
                <div className="relative mt-10 overflow-hidden">
                    {/* gradient masks left/right */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-porcelain-50 to-transparent" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-porcelain-50 to-transparent" />

                    {/* auto-scrolling row */}
                    <div className="flex gap-10 whitespace-nowrap animate-[trusted-scroll-mobile_18s_linear_infinite] sm:animate-[trusted-scroll_25s_linear_infinite]">
                        {[...logos, ...logos].map((logo, idx) => (
                            <span
                                key={`${logo}-${idx}`}
                                className="inline-flex items-center text-lg font-semibold text-carbon-black-500 opacity-70 hover:opacity-100 transition-opacity"
                            >
                                {logo}
                            </span>
                        ))}
                    </div>
                </div>
                {/* end of trusted-by slider */}
            </div>
        </section>
    );
}
