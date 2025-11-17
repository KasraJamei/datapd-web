// components/sections/Testimonials.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Card from "../ui/Card";

type Props = {
    locale: Locale;
};

export default function TestimonialsSection({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-porcelain-50">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-beige-600">
                        {m.testimonials.kicker}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold text-carbon-black-900 sm:text-4xl">
                        {m.testimonials.title}
                    </h2>
                </div>
                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {m.testimonials.items.map((t) => (
                        <Card
                            key={t.name}
                            className="flex flex-col border-porcelain-200 hover:border-beige-400 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="flex-1">
                                <svg className="h-10 w-10 text-beige-500" fill="currentColor" viewBox="0 0 32 32">
                                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                                </svg>
                                <p className="mt-4 text-base leading-relaxed text-carbon-black-700">
                                    {t.quote}
                                </p>
                            </div>
                            <div className="mt-6 flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-linear-to-br from-beige-400 to-beige-600" />
                                <div>
                                    <p className="font-semibold text-carbon-black-900">{t.name}</p>
                                    <p className="text-xs text-carbon-black-600">{t.role}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
