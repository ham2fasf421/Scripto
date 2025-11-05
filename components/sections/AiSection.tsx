"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { fadeIn } from "@/utils/motion";
import { useLocale, useTranslations } from "next-intl";
import { Brain } from "lucide-react";

export default function AiSection() {
  const t = useTranslations("ai");
  const locale = useLocale();

  return (
    <Section id="ai" className="bg-muted/20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column */}
        <motion.div
          variants={fadeIn("up")}    
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="w-fit group">
            <h2 className="text-xl sm:text-2xl md:text-4xl font-bold">
              {t("title")}
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base">
              {t("subtitle")}
            </p>
            <div className="relative h-1 mt-3 bg-accent w-[40%]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-accent bg-muted" />
              <div className="absolute -left-[26px] -top-[11px] w-8 h-1 rotate-45 bg-accent" />
            </div>
          </div>

          {/* Mini Highlights */}
          <div className="grid grid-cols-2 gap-6">
            <Highlight icon="🤖" text={t("chatbots")} />
            <Highlight icon="📊" text={t("analytics")} />
            <Highlight icon="⚡" text={t("automation")} />
            <Highlight icon="🧠" text={t("agents")} />
          </div>
        </motion.div>

        {/* Right Column */}
        <div dir={locale === "ar" ? "rtl" : "ltr"} className="text-left lg:text-start">
          <motion.div
            variants={fadeIn("left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative bg-white/5 backdrop-blur-md p-6 rounded-2xl 
              border border-white/10 shadow-xl overflow-hidden
              transition-all hover:scale-[1.01] hover:shadow-2xl"
          >
            <div className="absolute inset-0 pointer-events-none opacity-10">
              <div className="absolute w-40 h-40 bg-primary/30 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>

            <div className="relative space-y-4">
              <div className="flex gap-3 items-center">
                <Brain className="w-10 h-10 text-primary" />
                <h3 className="text-2xl font-semibold text-primary">
                  {t("highlightTitle")}
                </h3>
              </div>

              <p className="text-md text-foreground leading-relaxed">
                {t("content")}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

function Highlight({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="space-y-2 border-l-2 border-primary pl-4">
      <h3 className="text-2xl">{icon}</h3>
      <p className="text-muted-foreground text-sm">{text}</p>
    </div>
  );
}
