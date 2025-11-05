"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/utils/motion";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import TechStack from "./components/TechStack";
import AboutServices from "./components/AboutServices";
import Ads from "@/components/Ads";
import { 
  Users, 
  Award, 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Globe,
  Heart,
  Target,
  Shield,
  Rocket,
  Code,
  Smartphone,
  Lightbulb,
  UserCheck,
  TrendingUp
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";

export default function AboutPage() {
  const t = useTranslations("about");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const stats = [
    {
      icon: Users,
      value: "10+",
      label: t("stats.clients"),
      color: "text-blue-500",
      description: t("stats.clientsDesc")
    },
    {
      icon: Award,
      value: "18+",
      label: t("stats.projects"),
      color: "text-green-500",
      description: t("stats.projectsDesc")
    },
    {
      icon: Clock,
      value: "3+",
      label: t("stats.experience"),
      color: "text-purple-500",
      description: t("stats.experienceDesc")
    },
    {
      icon: CheckCircle,
      value: "99%",
      label: t("stats.successRate"),
      color: "text-orange-500",
      description: t("stats.successRateDesc")
    }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ✅ Hero Section */}
      <HeroSection
        title={t("heroTitle")}
        description={t("heroTagline")}
      >
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" variant="gold" className="group">
            <Link href="/contact" className="flex items-center gap-2">
              {t("ctaButton")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/projects" className="flex items-center gap-2">
              {t("viewOurWork")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </HeroSection>

      {/* ✅ Stats Section */}
      <section className="py-16 bg-muted/30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeIn("up")} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{t("stats.title")}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t("stats.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={fadeIn("up")}
                className="text-center group"
              >
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-card mb-6 ${stat.color.replace('text-', 'bg-')}/10 border-2 border-transparent group-hover:border-current transition-all duration-300`}
                >
                  <stat.icon className={`w-10 h-10 ${stat.color}`} aria-hidden="true" />
                </motion.div>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                >
                  {stat.value}
                </motion.div>
                <div className="text-lg font-semibold mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ✅ Description + Visuals */}
      <section className="py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6"
        >
          <motion.div variants={fadeIn("up")} className="max-w-6xl mx-auto">
            <div className={`grid lg:grid-cols-2 gap-12 items-center`}>
              {/* Text Content */}
              <motion.div
                variants={fadeIn("left")}
                className="space-y-6"
                dir={isRTL ? "rtl" : "ltr"}
              >
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium border border-primary/20">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  {t("descriptionBadge")}
                </div>
                <h2 className="text-4xl pb-4 font-bold text-accent drop-shadow-xl">
                  {t("descriptionTitle")}
                </h2>
                <div className="prose prose-lg dark:prose-invert max-w-none space-y-4 drop-shadow-md">
                  <ReactMarkdown>{t("description")}</ReactMarkdown>
                </div>
              </motion.div>

              {/* Visual Block */}
              <motion.div variants={fadeIn("right")} className="relative">
                <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 border border-border/50 overflow-hidden">
                  {/* Floating Tech Icons */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center animate-bounce">
                    <Code className="w-6 h-6 text-blue-600" aria-hidden="true" />
                  </div>
                  <div className="absolute top-8 right-8 w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center animate-bounce delay-500">
                    <Smartphone className="w-5 h-5 text-green-600" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-8 left-8 w-8 h-8 bg-purple-500/20 rounded-xl flex items-center justify-center animate-bounce delay-1000">
                    <Globe className="w-4 h-4 text-purple-600" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-4 right-4 w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center animate-bounce delay-1500">
                    <Shield className="w-7 h-7 text-orange-600" aria-hidden="true" />
                  </div>

                    {/* Central Rocket */}
                  <div className="relative z-10 flex items-center justify-center mb-8">
                    <div
                      className="w-24 h-24 flex items-center justify-center rounded-2xl 
                      bg-gradient-to-br from-accent to-secondary 
                      animate-pulse transition-transform duration-500 hover:scale-105"
                    >
                      <Rocket className="w-12 h-12 text-muted-foreground" aria-hidden="true" />
                    </div>
                  </div>


                  {/* Feature Cards */}
                  <div className="relative z-10 space-y-6">
                    <FeatureCard 
                      icon={<Rocket className="w-4 h-4 text-accent" />} 
                      title={t("visualElements.innovation.title")} 
                      desc={t("visualElements.innovation.description")} 
                    />
                    <FeatureCard 
                      icon={<Target className="w-4 h-4 text-accent" />} 
                      title={t("visualElements.quality.title")} 
                      desc={t("visualElements.quality.description")} 
                    />
                    <FeatureCard 
                      icon={<Heart className="w-4 h-4 text-accent" />} 
                      title={t("visualElements.professionalism.title")} 
                      desc={t("visualElements.professionalism.description")} 
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ✅ Vision & Mission */}
      <section className="py-20 bg-muted/30">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer()}
          className="container mx-auto px-6"
        >
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              variants={fadeIn("left")}
              className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-8 rounded-2xl border border-blue-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold">{t("visionTitle")}</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">{t("visionContent")}</p>
            </motion.div>

            <motion.div
              variants={fadeIn("right")}
              className="bg-gradient-to-br from-green-500/10 to-teal-500/10 p-8 rounded-2xl border border-green-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-green-600" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-bold">{t("missionTitle")}</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">{t("missionContent")}</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <ValuesSection />

      {/* ✅ About Services */}
      <AboutServices />

      {/* ✅ Tech Stack */}
      <TechStack />

      {/* ✅ CTA */}
      <Ads
        title={t("ctaTitle")}
        text={t("ctaText")}
        primaryButton={{
          href: "/contact",
          label: t("ctaButton"),
          variant: "gold"
        }}
        secondaryButton={{
          href: "/projects",
          label: t("viewOurWork"),
          variant: "outline"
        }}
      />
    </main>
  );
}

/* 🔹 Small helper for visual feature cards */
function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string, color?: string }) {
    const locale = useLocale();
    const isRTL = locale === "ar";
  return (
    <div
      className={`p-6 bg-card rounded-lg  backdrop-blur-md transition-all duration-300 hover:scale-[1.02]
        bg-gradient-to-br from-background/80 to-accent/10 
         shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_30px_rgba(185,143,67,0.25)]`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 bg-background rounded-lg flex items-center justify-center shadow-inner">
          {icon}
        </div>
        <div className="font-semibold">{title}</div>
      </div>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}


 function ValuesSection() {
  const t = useTranslations("about");

   const values = [
    {
      key: "quality",
      icon: CheckCircle,
      gradient: "from-emerald-500 to-green-600",
    },
    {
      key: "innovation",
      icon: Lightbulb,
      gradient: "from-amber-400 to-orange-500",
    },
    {
      key: "professionalism",
      icon: UserCheck,
      gradient: "from-sky-500 to-blue-600",
    },
    {
      key: "trust",
      icon: Shield,
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      key: "continuousImprovement",
      icon: TrendingUp,
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  return (
    <section className="py-20 bg-background" id="values">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">{t("values.title")}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("values.subtitle")}
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {values.map(({ key, icon: Icon, gradient }) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative p-6 rounded-2xl bg-card shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all w-full sm:w-[45%] lg:w-[30%] max-w-sm overflow-hidden"
            >
              {/* الخلفية المتدرجة — الآن ثابتة ودائمة */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-10 transition-opacity duration-300`}
              />

              <div className="relative z-10">
                {/* الأيقونة */}
                <div
                  className={`flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* النصوص */}
                <h3 className="text-lg font-semibold mb-2">
                  {t(`values.${key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t(`values.${key}.description`)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
