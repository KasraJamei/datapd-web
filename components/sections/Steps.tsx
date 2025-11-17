// components/sections/Steps.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Card from "../ui/Card";

type Props = {
    locale: Locale;
};

export default function Steps({ locale }: Props) {
    const m = getMessages(locale);

    const icons = [
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" key="1">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>,
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" key="2">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>,
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" key="3">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>,
    ];

    return (
        <section className="bg-porcelain-100">
            <div className="mx-auto max-w-6xl px-4 py-20">
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-beige-600">
                        {m.steps.kicker}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold text-carbon-black-900 sm:text-4xl">
                        {m.steps.title}
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base text-carbon-black-600">
                        {m.steps.description}
                    </p>
                </div>
                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {m.steps.items.map((step, idx) => (
                        <Card key={step.title} className="relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-beige-100 opacity-50" />
                            <div className="relative">
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-beige-500 to-beige-600 text-porcelain-50 shadow-lg">
                                    {icons[idx]}
                                </div>
                                <h3 className="mt-6 text-xl font-semibold text-carbon-black-900">
                                    {step.label}. {step.title}
                                </h3>
                                <p className="mt-3 text-sm text-carbon-black-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
