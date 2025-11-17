// components/sections/BlogSection.tsx
import { Locale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Card from "../ui/Card";

type Props = {
    locale: Locale;
};

export default function BlogSection({ locale }: Props) {
    const m = getMessages(locale);

    return (
        <section className="bg-porcelain-100">
            <div className="mx-auto max-w-6xl px-4 py-24">
                <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-widest text-beige-600">
                        {m.blog.kicker}
                    </p>
                    <h2 className="mt-4 text-3xl font-bold text-carbon-black-900 sm:text-4xl">
                        {m.blog.title}
                    </h2>
                </div>
                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {m.blog.posts.map((post) => (
                        <Card
                            key={post.title}
                            className="group overflow-hidden p-0 transition-all duration-300 hover:shadow-xl border-porcelain-200 hover:border-beige-400"
                        >
                            <div className="aspect-video bg-linear-to-br from-beige-200 to-palm-leaf-200" />
                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-carbon-black-900 group-hover:text-beige-600 transition-colors">
                                    {post.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-carbon-black-600">
                                    {post.excerpt}
                                </p>
                                <div className="mt-6 flex items-center justify-between text-xs text-carbon-black-500">
                                    <span className="font-medium">{post.author}</span>
                                    <span>{post.date}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
