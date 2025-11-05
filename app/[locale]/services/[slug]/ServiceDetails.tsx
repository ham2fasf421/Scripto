// app/[locale]/services/[slug]/page.tsx

"use client";

import { services } from "@/lib/data/services";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Link from "next/link";
import { fadeIn, staggerContainer } from "@/utils/motion";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  CheckCircle,
  Zap,
} from "lucide-react";
import Ads from "@/components/Ads";
import { RelatedGrid } from "@/components/RelatedGrid";

export default function ServiceDetails({ params: { slug, locale } }: { params: { slug: string; locale: string } }) {
  const t = useTranslations("services");
  const tDetails = useTranslations("servicesDetails");

  const service = services.find((s) => s.slug === slug);
  const details = tDetails.raw(`services.${slug}`) as ServiceDetailsType || undefined;

  const locales = useLocale();
  const isRTL = locales === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  if (!service || !details) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto px-6"
        >
          <h1 className="text-3xl font-bold mb-4 text-foreground">{t("notFound")}</h1>
          <p className="text-muted-foreground mb-8">
            The service you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild>
            <Link href={`/${locale}/services`} className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              {t("backToServices")}
            </Link>
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background" dir={dir}>
      
      {/* Back Button */}
      <div className="absolute top-24 left-0 right-0 z-10" dir="ltr">
        <div className="container mx-auto px-6">
          <Button variant="ghost" asChild className="pl-0">
            <Link href={`/${locale}/services`} className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t("backToServices")}
            </Link>
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" />
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6 relative z-10"
        >
          <motion.div variants={fadeIn("up")} className="text-center mb-8">
            <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <service.icon className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold pb-10 bg-gradient-to-r from-primary to-background bg-clip-text text-transparent mb-4">
              {t(service.titleKey)}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {t(service.overviewKey)}
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Content Sections */}
      <section className="pt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6 max-w-4xl"
        >
          {/* Overview */}
          {details?.description && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
                <h2 className="text-3xl font-bold mb-6 text-muted-foreground">
                  {tDetails("labels.about")}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                  {details.description}
                </p>
              </div>
            </motion.div>
          )}

          {/* Who For */}
          {Array.isArray(details?.whoFor) && details.whoFor.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.whoFor")}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {details.whoFor.map((item: string, i: number) => (
                  <motion.div
                    key={i}
                    variants={fadeIn("up")}
                    whileHover={{ y: -5 }}
                    className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Zap className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-foreground leading-relaxed">{item}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Benefits */}
          {Array.isArray(details?.benefits) && details.benefits.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.benefits")}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {details.benefits.map((benefit: string, i: number) => (
                  <motion.div
                    key={i}
                    variants={fadeIn("up")}
                    whileHover={{ y: -5 }}
                    className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <p className="text-foreground leading-relaxed">{benefit}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Key Numbers */}
          {Array.isArray(details?.keyNumbers) && details.keyNumbers.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.keyNumbers")}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {details.keyNumbers.map(
                  (item: { label: string; value: string }, i: number) => (
                    <motion.div
                      key={i}
                      variants={fadeIn("up")}
                      className="bg-card rounded-xl p-6 border border-border/50 text-center hover:shadow-lg transition-all duration-300"
                    >
                      <div className="text-4xl font-bold text-primary mb-2">
                        {item.value}
                      </div>
                      <div className="text-muted-foreground">{item.label}</div>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}

          {/* Features */}
          {Array.isArray(details?.features) && details.features.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.features")}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {details.features.map((feature: { title: string; description: string }, i: number) => (
                  <motion.div
                    key={i}
                    variants={fadeIn("up")}
                    whileHover={{ y: -5 }}
                    className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                  >
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Use Cases */}
          {Array.isArray(details?.useCases) && details.useCases.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.useCases")}
              </h2>
              <ul className="space-y-4">
                {details.useCases.map((useCase: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 bg-card">
                    <CheckCircle className="w-5 h-5 text-orange-300 mt-1" />
                    <span className="text-foreground">{useCase}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Next Steps */}
          {Array.isArray(details?.nextSteps) && details.nextSteps.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.nextSteps")}
              </h2>
              <ol className="space-y-4">
                {details.nextSteps.map((step: string, i: number) => (
                  <li
                    key={i}
                    className="flex items-center gap-4 bg-card p-4 rounded-xl"
                  >
                    <span className="w-8 h-8 flex items-center justify-center bg-primary/10 text-primary font-bold rounded-full">
                      {i + 1}
                    </span>
                    <p className="text-foreground">{step}</p>
                  </li>
                ))}
              </ol>
            </motion.div>
          )}

          {/* FAQ */}
          {Array.isArray(details?.faq) && details.faq.length > 0 && (
            <motion.div variants={fadeIn("up")} className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-muted-foreground">
                {tDetails("labels.faq")}
              </h2>
              <div className="space-y-6">
                {details.faq.map(
                  (item: { question: string; answer: string }, i: number) => (
                    <motion.div
                      key={i}
                      variants={fadeIn("up")}
                      className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300"
                    >
                      <h3 className="text-lg font-semibold mb-2 text-foreground">
                        {item.question}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Related Services */}
      <section className="py-16 bg-muted/30">
        <RelatedGrid
          title={t("relatedTitle")}
          subtitle={t("relatedSub")}
          locale={locale}
          readMoreLabel={t("readMore")}
          items={services
            .filter((s) => s.slug !== service.slug)
            .slice(0, 3)
            .map((s) => ({
              slug: s.slug,
              title: t(s.titleKey),
              description: t(s.descriptionKey),
              href: `/${locale}/services/${s.slug}`,
            }))}
          />

      </section>

      {/* Ads CTA */}
      <Ads
        title={t("ctaTitle")}
        text={t("ctaText")}
        primaryButton={{
          href: "/contact",
          label: t("ctaButton"),
          variant: "gold",
        }}
      />
    </main>
  );
}
