"use client";

import { services } from "@/lib/data/services";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/utils/motion";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  CheckCircle,
} from "lucide-react";
import Ads from "@/components/Ads";
import { HeroSection } from "@/components/HeroSection";

export default function ServicesPage() {
  const t = useTranslations('services');
  const locale = useLocale();

  return (
    <main className="min-h-screen bg-background">
      <HeroSection
        title={t("title")}
        description={t("pageDescription")}
      />
      

      {/* Services Grid */}
      <section className="py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6"
        >

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <motion.div
                key={service.slug}
                variants={fadeIn("up")}
                whileHover={{ y: -8 }}
                className="group relative" 
                dir={locale == 'ar' ? 'rtl' : 'ltr'}
              >
                <div className="relative bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-full flex flex-col">
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Service Icon */}

                  {/* Service Content */}
                  <div className="relative z-10 flex-1 flex flex-col">
                    <div className="flex-1">
                      <div className="flex gap-3 items-center mb-6">
                        <div className="relative z-10 min-w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <service.icon className="min-w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold">
                          {t(service.titleKey)}
                        </h3>
                      </div>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {t(service.descriptionKey)}
                      </p>

                      {/* Features */}
                      {service.featuresKey && (
                        <div className="mb-6">
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-muted-foreground">
                            {t("featuresTitle")}
                          </h4>
                          <div className="space-y-2">
                            {(t.raw(service.featuresKey) as string[]).slice(0, 5).map((feature, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* CTA Button - Always at bottom */}
                    <div className="mt-auto pt-4">
                      <Button asChild variant="outline" className="w-full transition-colors duration-300">
                        <Link href={`/${locale}/services/${service.slug}`} className="flex items-center justify-center gap-2">
                          {t("readMore")}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 w-4 h-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}        
        <Ads
          title={t("ctaTitle")}
          text={t("ctaText")}
          primaryButton={{
          href: "/contact",
          label: t("ctaButton"),
          variant: "gold"
        }}
        />
    </main>
  );
}
