// components/ui/SectionTitle.tsx
type Props = {
    kicker: string;
    title: string;
    description?: string;
    align?: "left" | "center";
};

export default function SectionTitle({
    kicker,
    title,
    description,
    align = "left",
}: Props) {
    const common = align === "center" ? "text-center" : "text-left";
    const descExtra = align === "center" ? "mx-auto" : "";

    return (
        <div className={common}>
            {kicker && (
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[var(--color-beige-600)]">
                    {kicker}
                </p>
            )}
            {title && (
                <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-[var(--color-carbon-black-900)]">
                    {title}
                </h2>
            )}
            {description && (
                <p
                    className={`mt-3 text-sm sm:text-base text-[var(--color-carbon-black-600)] max-w-2xl ${descExtra}`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
