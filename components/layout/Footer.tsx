// components/layout/Footer.tsx
import Image from "next/image";
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import ContactInfo from "../sections/ContactInfo";

type Props = {
    locale: Locale;
};

export default function Footer({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <footer className="bg-carbon-black-900 text-porcelain-100">
            <div className="mx-auto max-w-6xl px-4 py-12">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="sm:col-span-2 lg:col-span-1 space-y-3">
                        <div className="flex items-center gap-2">
                            <Image
                                src="/images/datapd-gold-square-text.webp"
                                alt="Datapd Logo"
                                width={140}
                                height={40}
                                className="h-20 w-auto object-contain"
                                priority
                            />
                        </div>
                        <p className="text-xs leading-relaxed text-carbon-black-300 max-w-xs">
                            {m.footer.aboutText}
                        </p>
                    </div>

                    <div className="space-y-2 text-xs">
                        <p className="mb-2 text-sm font-semibold text-porcelain-100">
                            Company
                        </p>
                        {m.footer.company.map((item) => (
                            <p
                                key={item}
                                className="text-carbon-black-300 hover:text-porcelain-200 transition-colors cursor-pointer"
                            >
                                {item}
                            </p>
                        ))}
                    </div>

                    <div className="space-y-2 text-xs">
                        <p className="mb-2 text-sm font-semibold text-porcelain-100">
                            Product
                        </p>
                        {m.footer.product.map((item) => (
                            <p
                                key={item}
                                className="text-carbon-black-300 hover:text-porcelain-200 transition-colors cursor-pointer"
                            >
                                {item}
                            </p>
                        ))}
                    </div>

                    <div className="space-y-2 text-xs">
                        <p className="mb-2 text-sm font-semibold text-porcelain-100">
                            Important links
                        </p>
                        {m.footer.important.map((item) => (
                            <p
                                key={item}
                                className="text-carbon-black-300 hover:text-porcelain-200 transition-colors cursor-pointer"
                            >
                                {item}
                            </p>
                        ))}
                    </div>
                </div>

                <div className="mt-10 block md:hidden">
                    <ContactInfo
                        address={m.contact.address}
                        email={m.contact.email}
                        phone={m.contact.phone}
                    />
                </div>
            </div>

            <div className="border-t border-carbon-black-800">
                <div className="mx-auto max-w-6xl px-4 py-4">
                    <div className="flex flex-col gap-2 text-center text-xs text-carbon-black-400 sm:flex-row sm:justify-between sm:text-left">
                        <span>{m.footer.bottomLeft}</span>
                        <span>{m.footer.bottomRight}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
