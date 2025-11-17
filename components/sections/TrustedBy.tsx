// components/sections/TrustedBy.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";

type Props = {
    locale: Locale;
};

const logos = [
    "Amazon",
    "Google",
    "Lenovo",
    "PayPal",
    "Shopify",
    "Spotify",
];

export default function TrustedBy({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-porcelain-50 border-b border-porcelain-200">
            <div className="mx-auto max-w-6xl px-4 py-16">
                <p className="text-center text-sm font-semibold uppercase tracking-widest text-carbon-black-600">
                    {m.trustedBy.kicker}
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
                    {logos.map((logo) => (
                        <div
                            key={logo}
                            className="text-xl font-bold text-carbon-black-400 opacity-60 transition-opacity hover:opacity-100"
                        >
                            {logo}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
