"use client";

import React, { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { useTranslations, useLocale } from "next-intl";
import { Section } from "@/components/ui/Section";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

export default function ServicesSlider() {
  const t = useTranslations("services");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    direction: isRTL ? "rtl" : "ltr",
    align: "start",
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
  }, [emblaApi, isRTL]);

  return (
    <Section
      title={t("title")}
      description={t("description")}
      titleSlotRight={
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link href={`/${locale}/services`}>
            <Button variant="outline" className="group">
              {t("viewAll")}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition" />
            </Button>
          </Link>
        </motion.div>
      }
    >
      <div className="relative" dir={isRTL ? "rtl" : "ltr"}>
        {/* Slider */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {services.map((service, i) => (
              <div
                key={i}
                className={clsx(
                  "min-w-[85%] sm:min-w-[45%] lg:min-w-[30%] p-4 sm:p-6 bg-card rounded-2xl shadow-md flex flex-col justify-between mx-2 transition-all duration-300",
                  i < 5 && "border border-accent/70"
                )}
              >
                <div className="mb-4">
                  <div className="flex gap-3 items-center">
                    <div className="mb-3 inline-block p-3 rounded-xl bg-primary/10">
                      {service.icon && <service.icon className="w-7 h-7 text-accent" />}
                    </div>
                    <h3 className="text-xl font-bold mb-2">
                      {t(`${service.titleKey}`) || service.titleKey}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`${service.overviewKey}`) || service.overviewKey}
                  </p>
                </div>

                <Link href={`/${locale}/services/${service.slug}`}>
                  <Button variant="outline" className="mt-3 self-start">
                    {t("readMore")}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <div className="hidden sm:flex absolute top-1/2 left-0 right-0 justify-between -translate-y-1/2 px-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => emblaApi?.scrollPrev()}
            className="rounded-full shadow-md bg-background/80 backdrop-blur"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => emblaApi?.scrollNext()}
            className="rounded-full shadow-md bg-background/80 backdrop-blur"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 gap-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={clsx(
                "w-3 h-3 rounded-full transition-colors cursor-pointer",
                selectedIndex === index
                  ? "bg-primary"
                  : "bg-muted-foreground/40 hover:bg-muted-foreground"
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
