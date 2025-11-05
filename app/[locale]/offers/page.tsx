"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/utils/motion";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Percent, ArrowRight } from "lucide-react";
import Ads from "@/components/Ads";
import { packages, allFeatures } from "@/lib/data/packages";
import PlanCard from "@/components/PlanCard";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";

export default function OffersPage() {
  const t = useTranslations("packages");
  const locale = useLocale();
  const isRTL = locale === "ar";

  // رقم واتساب
  const whatsappBase = "https://wa.me/963952391142";

  return (
    <main
      className={`min-h-screen bg-background text-foreground ${
        isRTL ? "direction-rtl" : ""
      }`}
    >
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-12 pt-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.div variants={fadeIn("up")} className="mb-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20 mb-4">
              <Percent className="w-4 h-4" />
              {t("sectionBadge")}
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3">
              {t("sectionTitle")}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t("sectionDescription")}
            </p>
          </motion.div>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button asChild size="lg" >
              <Link
                href={`${whatsappBase}?text=مرحبًا%20أريد%20الاستفادة%20من%20عروض%20الإطلاق`}
                target="_blank"
                className="flex items-center gap-2"
              >
              <SiWhatsapp className="text-green-500 w-5 h-5 font-bold" />
                {t("ctaStartNow")}
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline">
              <Link href={`${locale}/contact`} className="flex items-center gap-2">
                {t("ctaConsultation")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Plans Cards */}
      <section id="plans" className="container mx-auto px-6 py-12">
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <PlanCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* CTA بعد الباقات */}
        <div className="text-center mt-10 flex flex-col items-center gap-4">
          <Button asChild size="lg" variant="gold">
            <Link
              href={`${whatsappBase}?text=مرحبًا%20أحتاج%20مساعدة%20في%20اختيار%20الباقة%20المناسبة`}
              target="_blank"
              className="flex items-center gap-2"
            >
              <SiWhatsapp className="text-green-500 w-5 h-5 font-bold" />
              {t("ctaNeedHelp")}
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={`${locale}/contact`} className="flex items-center gap-2">
              {t("ctaConsultation")}
            </Link>
          </Button>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeIn("up")} className="text-center mb-8">
            <h2 className="text-3xl font-bold">
              {isRTL ? "مقارنة المميزات" : "Feature Comparison"}
            </h2>
            <p className="text-muted-foreground mt-2">
              {isRTL
                ? "جدول يوضح أي الباقات تتضمن أي ميزة"
                : "See which plan includes which feature"}
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn("up")}
            className="overflow-x-auto rounded-xl shadow-sm border border-border/30"
          >
            <table className="min-w-full rounded-xl overflow-hidden text-sm bg-card">
              <thead>
                <tr className="bg-primary/10 text-primary font-semibold divide-x divide-border/30">
                  <th className="p-4 text-left">
                    {isRTL ? "الميزة" : "Feature"}
                  </th>
                  {packages.slice(0, 4).map((pkg) => (
                    <th
                      key={pkg.slug}
                      className={`p-4 text-center whitespace-nowrap ${
                        pkg.isFeatured ? "text-accent font-bold bg-accent/5" : ""
                      }`}
                    >
                      {t(pkg.titleKey)}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-border/20 bg-background">
                {allFeatures.map((feat, i) => (
                  <tr
                    key={i}
                    className="hover:bg-muted/10 transition-colors divide-x divide-border/20"
                  >
                    <td className="p-4 font-medium text-foreground/90 whitespace-nowrap">
                      {t.raw(`features`)[i]}
                    </td>
                    {packages.slice(0, 4).map((pkg) => (
                      <td key={pkg.slug} className="p-4 text-center">
                        {pkg.includedFeatures.includes(i) ? (
                          <CheckCircle className="text-green-500 w-5 h-5 mx-auto" />
                        ) : (
                          <XCircle className="text-muted-foreground opacity-40 w-5 h-5 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}

                {/* Prices Row */}
                <tr className="bg-muted/30 font-semibold divide-x divide-border/20 border-t border-border/30">
                  <td className="p-4 whitespace-nowrap">
                    {isRTL ? "السعر (إطلاق / عادي)" : "Price (Launch / Normal)"}
                  </td>
                  {packages.slice(0, 4).map((pkg) => (
                    <td
                      key={pkg.slug}
                      className="p-4 text-center text-primary font-bold text-base"
                    >
                      <div className="text-accent text-lg font-extrabold">
                        {t(pkg.launchPriceKey)}
                      </div>
                      <div className="text-xs line-through opacity-60">
                        {t(pkg.normalPriceKey)}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </motion.div>
        </motion.div>

        {/* CTA بعد الجدول */}
        <div className="text-center mt-10">
          <Button asChild size="lg" variant="gold">
            <Link
              href={`${whatsappBase}?text=مرحبًا%20أريد%20الاشتراك%20في%20إحدى%20باقات%20Scripto`}
              target="_blank"
              className="flex items-center gap-2"
            >
              <SiWhatsapp className="text-green-500 w-5 h-5 font-bold" />
              {t("ctaStartNow")}
            </Link>
          </Button>
        </div>

        {/* Footer Text */}
        <div
          className="container mx-auto px-6 pt-20 text-center font-bold text-foreground text-md md:text-base leading-relaxed"
          dir={isRTL ? "rtl" : "ltr"}
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn("up")}
            className="p-6 border border-accent rounded-xl w-fit text-center mx-auto"
          >
            {t("sectionFooter")}
          </motion.div>
        </div>
      </section>

      {/* CTA / Ads */}
      <Ads
        title={isRTL ? "جاهز للانطلاق بموقعك؟" : "Ready to launch your website?"}
        text={
          isRTL
            ? "ابدأ اليوم مع فريق Scripto وحقق حضورًا رقمياً احترافيًا."
            : "Start today with Scripto and build your digital presence."
        }
        primaryButton={{
          href: `${whatsappBase}?text=مرحبًا%20أريد%20الاستفادة%20من%20عروض%20الإطلاق`,
          label: t("ctaStartNow"),
          variant: "gold",
        }}
        secondaryButton={{
          href: "/contact",
          label: t("ctaConsultation"),
          variant: "outline",
        }}
      />
    </main>
  );
}
