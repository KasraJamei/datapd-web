// components/sections/Contact.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Button from "../ui/Button";
import ContactInfo from "./ContactInfo";

type Props = { locale: Locale };

export default function ContactSection({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-linear-to-br from-carbon-black-900 via-carbon-black-800 to-onyx-900 text-porcelain-50">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <div className="grid gap-12 lg:grid-cols-5">
                    <div className="lg:col-span-2 flex flex-col items-center text-center lg:items-start lg:text-left">
                        <p className="text-xs font-semibold uppercase tracking-widest text-beige-400">
                            {m.contact.kicker}
                        </p>
                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                            {m.contact.title}
                        </h2>
                        <p className="mt-6 max-w-md text-base leading-relaxed text-porcelain-300">
                            {m.contact.description}
                        </p>

                        <div className="mt-10 hidden w-full md:block">
                            <ContactInfo
                                address={m.contact.address}
                                email={m.contact.email}
                                phone={m.contact.phone}
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-3">
                        <form className="space-y-6 rounded-2xl bg-carbon-black-800/50 p-6 sm:p-8 backdrop-blur border border-carbon-black-700">
                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-porcelain-200">
                                        {m.contact.labels.firstName}
                                    </label>
                                    <input
                                        className="w-full rounded-lg border border-carbon-black-600 bg-carbon-black-900/50 px-4 py-3 text-sm text-porcelain-100 placeholder-porcelain-500 outline-none transition-colors focus:border-beige-500 focus:ring-2 focus:ring-beige-500/20"
                                        placeholder={m.contact.labels.firstName}
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-porcelain-200">
                                        {m.contact.labels.lastName}
                                    </label>
                                    <input
                                        className="w-full rounded-lg border border-carbon-black-600 bg-carbon-black-900/50 px-4 py-3 text-sm text-porcelain-100 placeholder-porcelain-500 outline-none transition-colors focus:border-beige-500 focus:ring-2 focus:ring-beige-500/20"
                                        placeholder={m.contact.labels.lastName}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-porcelain-200">
                                        {m.contact.labels.email}
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full rounded-lg border border-carbon-black-600 bg-carbon-black-900/50 px-4 py-3 text-sm text-porcelain-100 placeholder-porcelain-500 outline-none transition-colors focus:border-beige-500 focus:ring-2 focus:ring-beige-500/20"
                                        placeholder="you@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-porcelain-200">
                                        {m.contact.labels.phone}
                                    </label>
                                    <input
                                        className="w-full rounded-lg border border-carbon-black-600 bg-carbon-black-900/50 px-4 py-3 text-sm text-porcelain-100 placeholder-porcelain-500 outline-none transition-colors focus:border-beige-500 focus:ring-2 focus:ring-beige-500/20"
                                        placeholder="+1 234 567 890"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-porcelain-200">
                                    {m.contact.labels.message}
                                </label>
                                <textarea
                                    rows={5}
                                    className="w-full rounded-lg border border-carbon-black-600 bg-carbon-black-900/50 px-4 py-3 text-sm text-porcelain-100 placeholder-porcelain-500 outline-none transition-colors focus:border-beige-500 focus:ring-2 focus:ring-beige-500/20"
                                    placeholder={m.contact.labels.message}
                                />
                            </div>

                            <Button type="submit" className="w-full justify-center">
                                {m.contact.labels.submit}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
