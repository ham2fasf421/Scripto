"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { packages } from "@/lib/data/packages";
import PlanCardMini from "@/components/PlanCardMini";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function PackagesSection() {
  const t = useTranslations("packages");
  const locale = useLocale();
  const isRTL = locale === "ar";

  return (
    <section className="relative py-15 px-6 md:px-16 overflow-hidden z-0 packages-section">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10">

         <motion.div
          initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6 text-center md:text-start"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          <span className="inline-block text-amber-400 font-extrabold text-md tracking-wide px-3 py-1.5 rounded-md border border-amber-400">
            {t("sectionBadge")}🎉
          </span>

          <h2 className="text-3xl md:text-4xl font-bold leading-snug">
            {t("sectionTitle")}
          </h2>

          <p className="text-muted-foreground max-w-lg mx-auto md:mx-0">
            {t("sectionSubtitle")}
          </p>

          <p className="text-lg text-foreground/80">{t("sectionDescription")}</p>

          <div className="pt-4">
            <Link href={`/${locale}/offers`}>
              <Button size="lg" className="group">
                {t("cta")}
                <ArrowRight
                  className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${
                    isRTL! ? "rotate-180 mr-2" : "ml-2 "
                  }`}
                />
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center"
        >
          {packages.slice(0, 4).map((pkg) => (
            <PlanCardMini key={pkg.slug} pkg={pkg} />
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-accent/5 via-transparent to-transparent" />
    </section>
  );
}
