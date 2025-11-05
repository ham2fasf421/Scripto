"use client";

import { motion } from "framer-motion";
import { useLocale, useTranslations } from 'next-intl';
import { 
  MessageSquare,
  Send,
  CheckCircle,
} from "lucide-react";
import { Form } from "@/components/Form";
import { fadeIn, staggerContainer } from "@/utils/motion";
import Ads from "@/components/Ads";
import { socialLinks, contactInfo } from "@/lib/data/links";
import { HeroSection } from "@/components/HeroSection";
import { ContactCard } from "@/components/ContactCard";

export default function ContactPage() {
  const t = useTranslations("contact");
  const ts = useTranslations("contact.social.links");
  const ti = useTranslations("contact.info.items");
  const locale = useLocale();

  return (
    <main className="min-h-screen bg-background">
      {/* 🟢 Hero Section */}
      <HeroSection
        title={t("title")}
        description={t("description")}
      />

      {/* 🟡 Contact Form + Info + Social */}
      <section className="py-20 bg-muted/30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6"
        >
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* ✉️ Contact Form + Why Choose Us */}
            <motion.div
              variants={fadeIn("up")}
              className="space-y-8"
              dir={`${locale === 'ar' ? "rtl" : "ltr"}`}
            >
              {/* 📬 Contact Form */}
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Send className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{t("form.title")}</h2>
                </div>
                <p className="text-muted-foreground mb-8">
                  {t("form.description")}
                </p>
                <Form />
              </div>

              {/* 💎 Why Choose Us */}
              <motion.div
                variants={fadeIn("up")}
                className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 border border-primary/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-xl font-semibold">{t("whyChooseUs")}</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    {t("advantages.fastResponse")}
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    {t("advantages.professionalTeam")}
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    {t("advantages.competitivePricing")}
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    {t("advantages.ongoingSupport")}
                  </li>
                </ul>
              </motion.div>
            </motion.div>

            {/* 🧭 Contact Info + Social Links */}
            <motion.div
              variants={fadeIn("up")}
              className="space-y-8"
              dir={`${locale === 'ar' ? "rtl" : "ltr"}`}
            >
              {/* 📍 Contact Info */}
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{t("info.title")}</h2>
                </div>
                <p className="text-muted-foreground mb-8">{t("info.description")}</p>

                <div className="space-y-4">
                  {contactInfo.map((info) => (
                    <ContactCard
                      key={info.labelKey}
                      label={ti(info.labelKey)}
                      description={ti(info.descriptionKey)}
                      link={info.href}
                      icon={<info.icon className="w-6 h-6" />}
                      color={info.color}
                    />
                  ))}
                </div>
              </div>

              {/* 🌐 Social Links */}
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold">{t("social.title")}</h2>
                </div>
                <p className="text-muted-foreground mb-8">{t("social.description")}</p>

                <div className="space-y-4">
                  {socialLinks.map((social) => (
                    <ContactCard
                      key={social.labelKey}
                      label={ts(social.labelKey)}
                      description={ts(social.descriptionKey)}
                      link={social.href}
                      icon={<social.icon className="w-6 h-6" />}
                      color={social.color}
                    />
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 🚀 CTA Section */}
      <Ads
        title={t("ctaTitle")}
        text={t("ctaText")}
        primaryButton={{
          href: "/contact",
          label: t("ctaButton"),
          variant: "gold",
        }}
        secondaryButton={{
          href: "/projects",
          label: t("viewOurWork"),
          variant: "outline",
        }}
      />
    </main>
  );
}
