// components/sections/Hero.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Button from "../ui/Button";

type Props = {
    locale: Locale;
};

export default function Hero({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="relative bg-linear-to-br from-carbon-black-900 via-carbon-black-800 to-onyx-900 text-porcelain-50 overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
            <div className="relative mx-auto max-w-6xl px-4 pt-32 pb-24 lg:pt-40 lg:pb-32">
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-beige-400">
                        {m.hero.kicker}
                    </p>
                    <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                        {m.hero.title}{" "}
                        <span className="bg-linear-to-r from-beige-400 to-beige-600 bg-clip-text text-transparent">
                            {m.hero.titleHighlight}
                        </span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-porcelain-200">
                        {m.hero.subtitle}
                    </p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <Button>{m.hero.ctaPrimary}</Button>
                        <Button variant="ghostLight">{m.hero.ctaSecondary}</Button>
                    </div>
                    <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:gap-12">
                        <div className="rounded-2xl bg-carbon-black-800/50 p-6 backdrop-blur border border-carbon-black-700">
                            <p className="text-2xl font-bold text-beige-400">
                                {m.hero.statOneTitle}
                            </p>
                            <p className="mt-2 text-sm text-porcelain-300">
                                {m.hero.statOneText}
                            </p>
                        </div>
                        <div className="rounded-2xl bg-carbon-black-800/50 p-6 backdrop-blur border border-carbon-black-700">
                            <p className="text-2xl font-bold text-beige-400">
                                {m.hero.statTwoTitle}
                            </p>
                            <p className="mt-2 text-sm text-porcelain-300">
                                {m.hero.statTwoText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
