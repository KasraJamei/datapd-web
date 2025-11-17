// components/sections/Faq.tsx
"use client";

import { useState } from "react";
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";

type Props = {
    locale: Locale;
};

export default function FaqSection({ locale }: Props) {
    const m = getMessages(locale);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="bg-porcelain-50">
            <div className="mx-auto max-w-4xl px-4 py-24">
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-beige-600">
                        {m.faq.kicker}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold text-carbon-black-900 sm:text-4xl">
                        {m.faq.title}
                    </h2>
                </div>
                <div className="mt-16 space-y-4">
                    {m.faq.items.map((faq, idx) => (
                        <div
                            key={faq.question}
                            className="overflow-hidden rounded-2xl border border-porcelain-200 bg-porcelain-50 transition-all duration-300"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-porcelain-100"
                            >
                                <span className="text-base font-semibold text-carbon-black-900">
                                    {faq.question}
                                </span>
                                <svg
                                    className={`h-5 w-5 shrink-0 text-beige-600 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""
                                        }`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === idx ? "max-h-96" : "max-h-0"
                                    }`}
                            >
                                <div className="border-t border-porcelain-200 px-6 pb-6 pt-4">
                                    <p className="text-sm leading-relaxed text-carbon-black-600">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
