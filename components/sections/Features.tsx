// components/sections/Features.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Button from "../ui/Button";

type Props = { locale: Locale };

export default function FeaturesSection({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-carbon-black-900 text-porcelain-50">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    {/* left column centered */}
                    <div className="flex flex-col items-center text-center">
                        <p className="text-xs font-semibold uppercase tracking-widest text-beige-400">
                            {m.features.kicker}
                        </p>
                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{m.features.title}</h2>
                        <p className="mt-6 text-base leading-relaxed text-porcelain-300 max-w-xl">
                            {m.features.description}
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
                            <Button
                                variant="primary"
                                className="min-w-[160px] px-6 py-3 text-base font-bold"
                            >
                                {m.features.ctaPrimary}
                            </Button>
                            <Button
                                variant="primary"
                                className="min-w-[140px] px-6 py-3 text-base"
                            >
                                {m.features.ctaSecondary}
                            </Button>
                        </div>
                    </div>

                    {/* right column – card stays as is */}
                    <div className="relative">
                        <div className="aspect-4/3 rounded-2xl bg-linear-to-br from-carbon-black-800 to-onyx-800 shadow-2xl overflow-hidden border border-carbon-black-700">
                            <div className="absolute inset-0 bg-[url('/dashboard-mock.svg')] bg-cover bg-center opacity-30" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="mx-auto h-16 w-16 rounded-full bg-beige-500/20 flex items-center justify-center">
                                        <svg
                                            className="h-8 w-8 text-beige-400"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                            />
                                        </svg>
                                    </div>
                                    <p className="mt-4 text-sm font-medium text-porcelain-200">
                                        Infrastructure Monitoring
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end right column */}
                </div>
            </div>
        </section>
    );
}
