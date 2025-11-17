// lib/messages.ts
import { Locale } from "./i18n";

type Messages = {
    nav: {
        home: string;
        services: string;
        features: string;
        pricing: string;
        testimonials: string;
        blog: string;
        contact: string;
    };
    hero: {
        kicker: string;
        title: string;
        titleHighlight: string;
        subtitle: string;
        ctaPrimary: string;
        ctaSecondary: string;
        statOneTitle: string;
        statOneText: string;
        statTwoTitle: string;
        statTwoText: string;
    };
    trustedBy: {
        kicker: string;
    };
    steps: {
        kicker: string;
        title: string;
        description: string;
        items: { title: string; description: string; label: string }[];
    };
    features: {
        kicker: string;
        title: string;
        description: string;
        ctaPrimary: string;
        ctaSecondary: string;
    };
    pricing: {
        kicker: string;
        title: string;
        description: string;
        plans: {
            name: string;
            price: string;
            description: string;
            features: string[];
            highlighted?: boolean;
        }[];
    };
    testimonials: {
        kicker: string;
        title: string;
        items: { quote: string; name: string; role: string }[];
    };
    blog: {
        kicker: string;
        title: string;
        posts: { title: string; author: string; date: string; excerpt: string }[];
    };
    faq: {
        kicker: string;
        title: string;
        items: { question: string; answer: string }[];
    };
    contact: {
        kicker: string;
        title: string;
        description: string;
        address: string;
        email: string;
        phone: string;
        labels: {
            firstName: string;
            lastName: string;
            email: string;
            phone: string;
            message: string;
            submit: string;
        };
    };
    footer: {
        aboutText: string;
        company: string[];
        product: string[];
        important: string[];
        bottomLeft: string;
        bottomRight: string;
    };
    loading: {
        message: string;
    };
};

export const messages: Record<Locale, Messages> = {
    en: {
        nav: {
            home: "Home",
            services: "Services",
            features: "Features",
            pricing: "Pricing",
            testimonials: "Testimonials",
            blog: "Blog",
            contact: "Contact",
        },
        hero: {
            kicker: "Managed Hosting Services",
            title: "Keep your business online with",
            titleHighlight: "Datapd",
            subtitle:
                "Datapd provides fast, secure hosting, domains, and SSL so your projects stay online 24/7 without technical headaches.",
            ctaPrimary: "Get Started",
            ctaSecondary: "See Pricing",
            statOneTitle: "99.9% Uptime SLA",
            statOneText: "Redundant infrastructure built for reliability.",
            statTwoTitle: "24/7 Support",
            statTwoText: "Real humans ready to help anytime.",
        },
        trustedBy: {
            kicker: "Trusted by leading companies",
        },
        steps: {
            kicker: "Services",
            title: "Get started in minutes with Datapd.",
            description:
                "From domains to fully managed cloud hosting, Datapd helps you go from idea to production without struggling with servers or DNS.",
            items: [
                {
                    title: "Choose a plan",
                    description:
                        "Pick the hosting plan that fits your traffic and budget.",
                    label: "1",
                },
                {
                    title: "Connect your domain",
                    description:
                        "Search, register, or connect your existing domain in minutes.",
                    label: "2",
                },
                {
                    title: "Launch your site",
                    description:
                        "Deploy your app or website with one-click and automated SSL.",
                    label: "3",
                },
            ],
        },
        features: {
            kicker: "Features",
            title: "A detailed examination of your infrastructure.",
            description:
                "Gain full visibility into uptime, performance, and security with Datapd's monitoring and analytics suite, designed for fast-growing teams.",
            ctaPrimary: "Join Now",
            ctaSecondary: "See Demo",
        },
        pricing: {
            kicker: "Pricing",
            title: "Get the power of professional hosting with simple pricing.",
            description:
                "Choose a plan that matches your scale. Save up to 15% with annual billing.",
            plans: [
                {
                    name: "Starter",
                    price: "9",
                    description: "Perfect for portfolios and small projects.",
                    features: [
                        "10 GB SSD storage",
                        "1 domain",
                        "Free SSL",
                        "Email support",
                    ],
                },
                {
                    name: "Growth",
                    price: "29",
                    description: "For growing startups and SaaS products.",
                    features: [
                        "100 GB SSD storage",
                        "5 domains",
                        "Free SSL & CDN",
                        "Priority support",
                    ],
                    highlighted: true,
                },
                {
                    name: "Enterprise",
                    price: "99",
                    description: "Custom solutions and dedicated infrastructure.",
                    features: [
                        "Custom storage",
                        "Unlimited domains",
                        "Dedicated account manager",
                        "24/7 phone support",
                    ],
                },
            ],
        },
        testimonials: {
            kicker: "Our Clients",
            title: "Stories from our customers.",
            items: [
                {
                    quote:
                        "Datapd migrated our entire stack with zero downtime. Performance gains were instant.",
                    name: "Jimmy Bartney",
                    role: "Product Manager at Picko Lab",
                },
                {
                    quote:
                        "The domain and DNS tools are so simple that our marketers can manage them without devs.",
                    name: "Natasha Romanoff",
                    role: "Growth Lead at Black Widow",
                },
                {
                    quote:
                        "Best support team we have worked with. They respond in minutes, not days.",
                    name: "Barbara McIntosh",
                    role: "Senior Software Developer",
                },
            ],
        },
        blog: {
            kicker: "Blog",
            title: "Check the latest news from Datapd.",
            posts: [
                {
                    title: "How to choose the right hosting plan for your SaaS.",
                    author: "Credon Catla",
                    date: "August 2",
                    excerpt:
                        "As your projects grow, infrastructure decisions become more important. Learn how Datapd can help you stay ahead.",
                },
                {
                    title: "5 DNS mistakes that quietly break your uptime.",
                    author: "Jessica Smith",
                    date: "August 3",
                    excerpt:
                        "Discover common DNS misconfigurations that lead to downtime and how to avoid them with Datapd.",
                },
                {
                    title: "Step-by-step guide to moving from shared hosting.",
                    author: "Petric Camp",
                    date: "August 8",
                    excerpt:
                        "A practical migration checklist for teams ready to upgrade from legacy shared hosting.",
                },
            ],
        },
        faq: {
            kicker: "FAQs",
            title: "Frequently asked questions.",
            items: [
                {
                    question: "How long does it take to activate my hosting?",
                    answer:
                        "Most Datapd hosting plans are activated within a few minutes after payment. Domain DNS changes can take up to 24 hours to fully propagate.",
                },
                {
                    question: "What payment methods do you accept?",
                    answer:
                        "We accept major credit cards, PayPal, and bank transfer for annual contracts.",
                },
                {
                    question: "Can I migrate from another provider?",
                    answer:
                        "Yes, our migration team can move your sites and domains from most popular providers at no extra cost on Growth and Enterprise plans.",
                },
                {
                    question: "Do you provide backups?",
                    answer:
                        "Automated daily backups are included on all plans, with one-click restore from the dashboard.",
                },
            ],
        },
        contact: {
            kicker: "Contact us",
            title: "We are open to talk to good people.",
            description:
                "Reach out to the Datapd team for sales questions, technical support, or custom infrastructure needs.",
            address: "123 Cloud Street, London W60 10250",
            email: "support@datapd.com",
            phone: "(+01) 1234 5678 00",
            labels: {
                firstName: "First name",
                lastName: "Last name",
                email: "Email address",
                phone: "Phone number",
                message: "Message",
                submit: "Send message",
            },
        },
        footer: {
            aboutText:
                "Managed hosting, domains, and security so your business can focus on building great products.",
            company: ["About", "Services", "Blog", "Contact"],
            product: ["Hosting", "Domains", "Security", "Roadmap"],
            important: ["Pricing plans", "Privacy policy", "Terms & conditions"],
            bottomLeft: "2025 © Datapd. All rights reserved.",
            bottomRight: "Built on modern cloud infrastructure.",
        },
        loading: {
            message: "Preparing your Datapd experience...",
        },
    },
    fa: {
        nav: {
            home: "خانه",
            services: "خدمات",
            features: "ویژگی‌ها",
            pricing: "قیمت‌ها",
            testimonials: "نظرات",
            blog: "بلاگ",
            contact: "تماس",
        },
        hero: {
            kicker: "خدمات هاستینگ مدیریت‌شده",
            title: "کسب‌وکار خود را با",
            titleHighlight: "Datapd",
            subtitle:
                "Datapd هاستینگ سریع و امن، دامنه و SSL را فراهم می‌کند تا پروژه‌های شما بدون دردسر فنی همیشه آنلاین باشند.",
            ctaPrimary: "شروع کنید",
            ctaSecondary: "مشاهده قیمت‌ها",
            statOneTitle: "آپتایم ۹۹٫۹٪ تضمین‌شده",
            statOneText: "زیرساخت افزونه برای حداکثر پایداری.",
            statTwoTitle: "پشتیبانی ۲۴ ساعته",
            statTwoText: "انسان‌های واقعی همیشه در دسترس شما هستند.",
        },
        trustedBy: {
            kicker: "مورد اعتماد شرکت‌های پیشرو",
        },
        steps: {
            kicker: "خدمات",
            title: "در چند دقیقه با Datapd شروع کنید.",
            description:
                "از ثبت دامنه تا هاستینگ مدیریت‌شده، Datapd کمک می‌کند بدون درگیری با سرورها و DNS، از ایده به محصول برسید.",
            items: [
                {
                    title: "انتخاب پلن مناسب",
                    description:
                        "پلنی را انتخاب کنید که با بودجه و ترافیک شما هماهنگ است.",
                    label: "۱",
                },
                {
                    title: "اتصال یا ثبت دامنه",
                    description:
                        "دامنه خود را جست‌وجو، ثبت یا در چند دقیقه متصل کنید.",
                    label: "۲",
                },
                {
                    title: "راه‌اندازی سایت",
                    description:
                        "سایت یا اپلیکیشن خود را با یک کلیک و SSL خودکار منتشر کنید.",
                    label: "۳",
                },
            ],
        },
        features: {
            kicker: "ویژگی‌ها",
            title: "بررسی دقیق زیرساخت شما.",
            description:
                "با ابزارهای مانیتورینگ و تحلیل Datapd، دید کامل روی آپتایم، کارایی و امنیت برای تیم‌های رو به رشد فراهم می‌شود.",
            ctaPrimary: "همین حالا عضو شوید",
            ctaSecondary: "مشاهده دمو",
        },
        pricing: {
            kicker: "قیمت‌ها",
            title: "قدرت هاستینگ حرفه‌ای با قیمت ساده.",
            description:
                "پلنی را انتخاب کنید که با مقیاس شما هماهنگ است. با پرداخت سالانه تا ۱۵٪ صرفه‌جویی کنید.",
            plans: [
                {
                    name: "استارتر",
                    price: "۹",
                    description: "مناسب برای پرتفولیو و پروژه‌های کوچک.",
                    features: [
                        "۱۰ گیگابایت فضای SSD",
                        "۱ دامنه",
                        "SSL رایگان",
                        "پشتیبانی ایمیلی",
                    ],
                },
                {
                    name: "گروث",
                    price: "۲۹",
                    description: "برای استارتاپ‌ها و محصولات SaaS در حال رشد.",
                    features: [
                        "۱۰۰ گیگابایت فضای SSD",
                        "۵ دامنه",
                        "SSL و CDN رایگان",
                        "پشتیبانی اولویت‌دار",
                    ],
                    highlighted: true,
                },
                {
                    name: "انترپرایز",
                    price: "۹۹",
                    description: "راهکارهای اختصاصی و زیرساخت اختصاصی.",
                    features: [
                        "فضای ذخیره‌سازی سفارشی",
                        "دامنه نامحدود",
                        "مدیر حساب اختصاصی",
                        "پشتیبانی تلفنی ۲۴ ساعته",
                    ],
                },
            ],
        },
        testimonials: {
            kicker: "مشتریان ما",
            title: "داستان‌هایی از مشتریان Datapd.",
            items: [
                {
                    quote:
                        "Datapd کل زیرساخت ما را بدون حتی یک لحظه قطعی منتقل کرد. بهبود کارایی کاملاً محسوس بود.",
                    name: "جیمی بارتنی",
                    role: "مدیر محصول در Picko Lab",
                },
                {
                    quote:
                        "مدیریت دامنه و DNS آن‌قدر ساده است که تیم مارکتینگ بدون نیاز به توسعه‌دهنده آن را انجام می‌دهد.",
                    name: "ناتاشا رومانوف",
                    role: "رهبر رشد در Black Widow",
                },
                {
                    quote:
                        "بهترین تیم پشتیبانی که با آن کار کرده‌ایم. پاسخ‌ها در حد دقیقه است، نه روز.",
                    name: "باربارا مک‌اینتاش",
                    role: "توسعه‌دهنده ارشد نرم‌افزار",
                },
            ],
        },
        blog: {
            kicker: "بلاگ",
            title: "آخرین خبرهای Datapd را دنبال کنید.",
            posts: [
                {
                    title: "چطور پلن هاستینگ مناسب SaaS خود را انتخاب کنیم؟",
                    author: "کردون کتلا",
                    date: "۲ اوت",
                    excerpt:
                        "با رشد پروژه، انتخاب زیرساخت اهمیت بیشتری پیدا می‌کند. ببینید Datapd چطور کمک می‌کند یک قدم جلوتر باشید.",
                },
                {
                    title: "۵ خطای DNS که بی‌صدا آپتایم شما را از بین می‌برد.",
                    author: "جسیکا اسمیت",
                    date: "۳ اوت",
                    excerpt:
                        "با خطاهای رایج در تنظیمات DNS آشنا شوید و یاد بگیرید با Datapd چگونه از آن‌ها جلوگیری کنید.",
                },
                {
                    title: "راهنمای قدم‌به‌قدم مهاجرت از هاست اشتراکی.",
                    author: "پاتریک کمپ",
                    date: "۸ اوت",
                    excerpt:
                        "چک‌لیست عملی برای تیم‌هایی که آماده ارتقا از هاست اشتراکی قدیمی هستند.",
                },
            ],
        },
        faq: {
            kicker: "سوالات متداول",
            title: "سوالات پر تکرار.",
            items: [
                {
                    question: "فعالسازی هاست من چقدر طول می‌کشد؟",
                    answer:
                        "بیشتر پلن‌های Datapd چند دقیقه بعد از پرداخت فعال می‌شوند. تغییرات DNS دامنه ممکن است تا ۲۴ ساعت برای انتشار کامل زمان ببرد.",
                },
                {
                    question: "چه روش‌های پرداختی را قبول می‌کنید؟",
                    answer:
                        "کارت‌های اعتباری بین‌المللی، PayPal و انتقال بانکی برای قراردادهای سالانه.",
                },
                {
                    question: "می‌توانم از سرویس‌دهنده دیگری مهاجرت کنم؟",
                    answer:
                        "بله، تیم مهاجرت Datapd می‌تواند سایت‌ها و دامنه‌های شما را بدون هزینه اضافه در پلن‌های Growth و Enterprise منتقل کند.",
                },
                {
                    question: "آیا بکاپ ارائه می‌دهید؟",
                    answer:
                        "بکاپ خودکار روزانه روی همه پلن‌ها فعال است و امکان بازگردانی با یک کلیک از داشبورد وجود دارد.",
                },
            ],
        },
        contact: {
            kicker: "تماس با ما",
            title: "خوشحال می‌شویم با شما صحبت کنیم.",
            description:
                "برای سوالات فروش، پشتیبانی فنی یا نیاز به زیرساخت اختصاصی با تیم Datapd در تماس باشید.",
            address: "خیابان Cloud 123، لندن W60 10250",
            email: "support@datapd.com",
            phone: "(+01) 1234 5678 00",
            labels: {
                firstName: "نام",
                lastName: "نام خانوادگی",
                email: "ایمیل",
                phone: "شماره تماس",
                message: "پیام",
                submit: "ارسال پیام",
            },
        },
        footer: {
            aboutText:
                "هاستینگ مدیریت‌شده، دامنه و امنیت تا کسب‌وکار شما روی ساخت محصول تمرکز کند.",
            company: ["درباره ما", "خدمات", "بلاگ", "تماس"],
            product: ["هاستینگ", "دامنه‌ها", "امنیت", "نقشه راه"],
            important: ["پلن‌های قیمت", "سیاست حریم خصوصی", "قوانین و شرایط"],
            bottomLeft: "۲۰۲۵ © Datapd. تمامی حقوق محفوظ است.",
            bottomRight: "ساخته شده روی زیرساخت ابری مدرن.",
        },
        loading: {
            message: "در حال آماده‌سازی تجربه Datapd برای شما...",
        },

    },
};

export function getMessages(locale: Locale) {
    return messages[locale];
}
