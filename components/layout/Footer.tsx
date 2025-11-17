// components/layout/Footer.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";

type Props = {
    locale: Locale;
};

export default function Footer({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <footer className="bg-carbon-black-900 text-porcelain-100">
            <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-4">
                <div className="max-w-xs space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-beige-500 text-xs font-bold text-porcelain-50">
                            D
                        </div>
                        <span className="text-lg font-semibold">Datapd</span>
                    </div>
                    <p className="text-xs text-carbon-black-300">{m.footer.aboutText}</p>
                </div>

                <div className="space-y-1 text-xs">
                    <p className="mb-1 text-[13px] font-semibold">Company</p>
                    {m.footer.company.map((item) => (
                        <p key={item}>{item}</p>
                    ))}
                </div>

                <div className="space-y-1 text-xs">
                    <p className="mb-1 text-[13px] font-semibold">Product</p>
                    {m.footer.product.map((item) => (
                        <p key={item}>{item}</p>
                    ))}
                </div>

                <div className="space-y-1 text-xs">
                    <p className="mb-1 text-[13px] font-semibold">Important links</p>
                    {m.footer.important.map((item) => (
                        <p key={item}>{item}</p>
                    ))}
                </div>
            </div>
            <div className="border-t border-carbon-black-800">
                <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-[11px] text-carbon-black-400">
                    <span>{m.footer.bottomLeft}</span>
                    <span>{m.footer.bottomRight}</span>
                </div>
            </div>
        </footer>
    );
}
