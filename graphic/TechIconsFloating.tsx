"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Server, Rocket, Brain } from "lucide-react";
import { techStack } from "@/utils/techIcons";
import { fadeIn, slideIn } from "@/utils/motion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const titles = [
  { title: "Modern Tech Stack", icon: Code2, descKey: "techStack" },
  { title: "AI & Machine Learning", icon: Brain, descKey: "ai" },
  { title: "API Integration", icon: Server, descKey: "apiIntegration" },
  { title: "CI/CD & Deployment", icon: Rocket, descKey: "ciCd" },
];

export const TechIconsSection = () => {
  const [index, setIndex] = useState(0);
  const t = useTranslations("home.graph");

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 4500); // زمن التبديل متزامن مع حركة الأيقونات
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = titles[index].icon;

  return (
    <motion.div
      variants={fadeIn("up", "tween", 0, 0.8)}
      initial="hidden"
      animate="visible"
      className="relative hidden lg:block"
    >
      <div className="relative w-full h-[600px]">
        {/* Floating Tech Icons with Tooltips */}
        <TooltipProvider delayDuration={100}>
          {techStack.map((tech, idx) => (
            <Tooltip key={tech.name}>
              <TooltipTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -10, 0],
                  }}
                  transition={{
                    delay: idx * 0.1,
                    y: {
                      repeat: Infinity,
                      duration: 3 + (idx % 2),
                      repeatType: "reverse",
                    },
                  }}
                  className="absolute cursor-pointer hover:scale-125 transition-transform"
                  style={{
                    top: `${tech.position.top}%`,
                    left: `${tech.position.left}%`,
                    color: tech.color,
                    zIndex: 10,
                  }}
                >
                  <tech.icon className="w-8 h-8 md:w-10 md:h-10" />
                </motion.div>
              </TooltipTrigger>
              <TooltipContent side="top" className="text-xs">
                {tech.name}
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>

        {/* Central Animated Card */}
        <motion.div
          variants={fadeIn("up", "tween", 0.4)}
          initial="hidden"
          animate="visible"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="bg-card/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-border/50 min-h-[180px] flex flex-col justify-center items-center">
            <div className="flex flex-col items-center gap-3">
              {/* Animated Icon */}
              <motion.div
                key={titles[index].title + "-icon"}
                variants={slideIn("right", "tween", 0.1, 0.5)}
                initial="hidden"
                animate="visible"
              >
                <CurrentIcon className="h-8 w-8 text-primary" />
              </motion.div>

              {/* Animated Title */}
              <motion.h3
                key={titles[index].title}
                variants={slideIn("left", "tween", 0.2, 0.5)}
                initial="hidden"
                animate="visible"
                className="text-xl font-semibold mb-2 text-center"
              >
                {titles[index].title} {/* العنوان يبقى كما هو */}
              </motion.h3>

              {/* Dynamic Description */}
              <motion.p
                key={titles[index].descKey}
                variants={slideIn("up", "tween", 0.3, 0.6)}
                initial="hidden"
                animate="visible"
                className="text-muted-foreground text-center"
              >
                {t(`descriptions.${titles[index].descKey}`)}
              </motion.p>

            </div>
          </div>
        </motion.div>

        {/* Soft Background Glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        />
      </div>
    </motion.div>
  );
};
