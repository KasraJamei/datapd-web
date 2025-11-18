// components/sections/Contact.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Button from "../ui/Button";

type Props = { locale: Locale };

export default function ContactSection({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-linear-to-br from-carbon-black-900 via-carbon-black-800 to-onyx-900 text-porcelain-50">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <div className="grid gap-12 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <p className="text-xs font-semibold uppercase tracking-widest text-beige-400">{m.contact.kicker}</p>
                        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{m.contact.title}</h2>
                        <p className="mt-6 text-base leading-relaxed text-porcelain-300">{m.contact.description}</p>
                        <div className="mt-10 space-y-6">
                            {/* Address */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-beige-500/20">
                                    {/* SVG Icon */}
                                    <svg className="h-5 w-5 text-beige-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-porcelain-200">Address</p>
                                    <p className="mt-1 text-sm text-porcelain-400">{m.contact.address}</p>
                                </div>
                            </div>
                            {/* Email */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-beige-500/20">
                                    <svg className="h-5 w-5 text-beige-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-porcelain-200">Email</p>
                                    <p className="mt-1 text-sm text-porcelain-400">{m.contact.email}</p>
                                </div>
                            </div>
                            {/* Phone */}
                            <div className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-beige-500/20">
                                    <svg className="h-5 w-5 text-beige-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-porcelain-200">Phone</p>
                                    <p className="mt-1 text-sm text-porcelain-400">{m.contact.phone}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-3">
                        <form className="space-y-6 rounded-2xl bg-carbon-black-800/50 p-8 backdrop-blur border border-carbon-black-700">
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
