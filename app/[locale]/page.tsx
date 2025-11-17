// file: app/[locale]/page.tsx
"use client";

import { use, useCallback, useEffect, useState } from "react";
import { Locale, isLocale, defaultLocale } from "../../lib/i18n";
import { getMessages } from "../../lib/messages";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Hero from "../../components/sections/Hero";
import TrustedBy from "../../components/sections/TrustedBy";
import Steps from "../../components/sections/Steps";
import FeaturesSection from "../../components/sections/Features";
import PricingSection from "../../components/sections/Pricing";
import TestimonialsSection from "../../components/sections/Testimonials";
import BlogSection from "../../components/sections/BlogSection";
import FaqSection from "../../components/sections/Faq";
import ContactSection from "../../components/sections/Contact";
import BackToTop from "../../components/ui/BacktoTop";
import Loader from "../../components/ui/Loader";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default function LocalePage({ params }: PageProps) {
  const { locale: rawLocale } = use(params);
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  const messages = getMessages(locale);

  const navItems = [
    { id: "home", label: messages.nav.home },
    { id: "services", label: messages.nav.services },
    { id: "features", label: messages.nav.features },
    { id: "pricing", label: messages.nav.pricing },
    { id: "testimonials", label: messages.nav.testimonials },
    { id: "blog", label: messages.nav.blog },
    { id: "contact", label: messages.nav.contact },
  ];

  const handleNavClick = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <Loader message={messages.loading.message} />
      </div>
    );
  }

  return (
    <>
      <Header locale={locale} navItems={navItems} onNavClick={handleNavClick} />
      <main className="pt-20">
        <section id="home">
          <Hero locale={locale} />
        </section>
        <section id="trusted">
          <TrustedBy locale={locale} />
        </section>
        <section id="services">
          <Steps locale={locale} />
        </section>
        <section id="features">
          <FeaturesSection locale={locale} />
        </section>
        <section id="pricing">
          <PricingSection locale={locale} />
        </section>
        <section id="testimonials">
          <TestimonialsSection locale={locale} />
        </section>
        <section id="blog">
          <BlogSection locale={locale} />
        </section>
        <section id="faq">
          <FaqSection locale={locale} />
        </section>
        <section id="contact">
          <ContactSection locale={locale} />
        </section>
      </main>
      <Footer locale={locale} />
      <BackToTop />
    </>
  );
}
