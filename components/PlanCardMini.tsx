"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Package } from "@/lib/data/packages";
import { Separator } from "@/components/ui/Separator";

// دوال المساعدة
function parsePrice(value: string | null | undefined): number | null {
  if (!value) return null;
  const match = value.replace(/,/g, "").match(/\d+(?:\.\d+)?/);
  return match ? parseFloat(match[0]) : null;
}

function calcDiscount(normal: string, launch: string): number | null {
  if (!normal || !launch) return null;
  const n = parsePrice(normal);
  const l = parsePrice(launch);
  if (!n || !l || n <= l) return 0;
  return Math.round(((n - l) / n) * 100);
}

export default function PlanCardMini({ pkg }: { pkg: Package }) {
  const t = useTranslations("packages");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const title = t(pkg.titleKey);
  const shortDesc = t(pkg.shortDescKey);
  const forWho = t(`${pkg.slug}.forWho`);
  const normal = t(pkg.normalPriceKey) ?? "";
  const launch = t(pkg.launchPriceKey) ?? "";
  const discount = calcDiscount(normal, launch) ?? 0;

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="w-full max-w-sm bg-card border border-border/40 rounded-2xl shadow-sm hover:shadow-lg hover:border-accent/40 transition-all duration-300 p-6 flex flex-col text-center"
    >
      {/* العنوان */}
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>

      {/* الوصف القصير */}
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
        {shortDesc}
      </p>

      <Separator className="my-2" />

      {/* الأسعار */}
      <div className="flex items-end justify-center gap-3">
        <span className="text-sm text-muted-foreground line-through opacity-70">
          {normal}
        </span>
        <span className="text-2xl font-extrabold text-accent">{launch}</span>
        {discount > 0 && (
          <span className="bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-full text-xs font-semibold text-accent">
            -{discount}%
          </span>
        )}
      </div>

      <Separator className="my-2" />

      {/* لمن هذه الباقة */}
      <div className="text-start">
        <h4 className="text-sm font-semibold mb-1">
          {isRTL ? "لمن هذه الباقة؟" : "Who is this for"}
        </h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {forWho}
        </p>
      </div>
    </div>
  );
}
