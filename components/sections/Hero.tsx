// components/sections/Hero.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Button from "../ui/Button";
import Card from "../ui/Card";

type Props = {
    locale: Locale;
};

export default function Hero({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-background-50">
            <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pt-24 pb-20 lg:flex-row lg:items-center">
                <div className="flex-1 text-center lg:text-left">
                    <p className="section-kicker">{m.hero.kicker}</p>
                    <h1 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl lg:text-5xl">
                        {m.hero.title}{" "}
                        <span className="text-primary-main">{m.hero.titleHighlight}</span>.
                    </h1>
                    <p className="section-description mx-auto lg:mx-0">
                        {m.hero.subtitle}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                        <Button variant="liquid">{m.hero.ctaPrimary}</Button>
                        <Button variant="outline">{m.hero.ctaSecondary}</Button>
                    </div>
                    <div className="mt-12 grid gap-6 sm:grid-cols-2">
                        <Card className="flex items-start gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-main text-xs font-bold text-background-50">
                                99.9%
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-text-primary">
                                    {m.hero.statOneTitle}
                                </p>
                                <p className="text-sm text-text-secondary">
                                    {m.hero.statOneText}
                                </p>
                            </div>
                        </Card>
                        <Card className="flex items-start gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-main text-xs font-bold text-background-50">
                                24/7
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-text-primary">
                                    {m.hero.statTwoTitle}
                                </p>
                                <p className="text-sm text-text-secondary">
                                    {m.hero.statTwoText}
                                </p>
                            </div>
                        </Card>
                    </div>
                </div>

                <div className="flex-1">
                    <Card variant="muted" className="mx-auto max-w-md p-8">
                        <div className="space-y-4">
                            <div className="flex items-start gap-2">
                                <div className="flex h-1 w-6 rounded-full bg-primary-main" />
                                <p className="text-xs text-text-primary">Datapd Score</p>
                            </div>
                            <div>
                                <span className="text-3xl font-bold text-primary-main">58</span>
                                <p className="mt-2 text-sm text-text-secondary">
                                    Suggestions to improve your site performance.
                                </p>
                            </div>
                            <Button variant="outline" className="w-full justify-center">
                                View insights
                            </Button>
                        </div>
                        <div className="mt-6 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-text-secondary">Active domains</p>
                                <p className="text-lg font-bold text-text-primary">23</p>
                            </div>
                            <div className="h-8 w-8 rounded-full bg-primary-container" />
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    );
}
