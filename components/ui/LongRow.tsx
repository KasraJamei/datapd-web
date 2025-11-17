// components/ui/LongRow.tsx
const logos = ["Amazon", "Google", "Lenovo", "PayPal", "Shopify", "Spotify"];

export default function LongRow() {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-center gap-8 text-sm sm:text-base text-[var(--color-carbon-black-500)]">
      {logos.map((logo) => (
        <span
          key={logo}
          className="opacity-70 transition-opacity duration-200 hover:opacity-100"
        >
          {logo}
        </span>
      ))}
    </div>
  );
}
