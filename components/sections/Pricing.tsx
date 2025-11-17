// components/sections/Pricing.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Card from "../ui/Card";
import Button from "../ui/Button";

type Props = {
    locale: Locale;
};

export default function PricingSection({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-linear-to-b from-porcelain-50 to-porcelain-100">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-beige-600">
                        {m.pricing.kicker}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold text-carbon-black-900 sm:text-4xl">
                        {m.pricing.title}
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base text-carbon-black-600">
                        {m.pricing.description}
                    </p>
                </div>
                <div className="mt-16 grid gap-8 lg:grid-cols-3">
                    {m.pricing.plans.map((plan) => (
                        <Card
                            key={plan.name}
                            className={`relative flex flex-col ${plan.highlighted
                                    ? "border-2 border-beige-500 shadow-xl scale-105"
                                    : "border-porcelain-300"
                                }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="rounded-full bg-linear-to-r from-beige-500 to-beige-600 px-4 py-1 text-xs font-semibold text-porcelain-50 shadow-lg">
                                        Most Popular
                                    </span>
                                </div>
                            )}
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold text-carbon-black-900">
                                    {plan.name}
                                </h3>
                                <p className="mt-2 text-sm text-carbon-black-600">
                                    {plan.description}
                                </p>
                                <div className="mt-6">
                                    <span className="text-5xl font-bold text-carbon-black-900">
                                        ${plan.price}
                                    </span>
                                    <span className="text-base text-carbon-black-600">/mo</span>
                                </div>
                                <ul className="mt-8 space-y-4">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <svg className="mt-0.5 h-5 w-5 shrink-0 text-beige-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-sm text-carbon-black-700">
                                                {feature}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <Button
                                className="mt-8 w-full justify-center"
                                variant={plan.highlighted ? "primary" : "outline"}
                            >
                                Choose {plan.name}
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
