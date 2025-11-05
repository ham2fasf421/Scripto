"use client";

import React from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { Package } from "@/lib/data/packages";
import { Separator } from "./ui/Separator";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";

// Helper functions
function parsePrice(value: string | null | undefined): number | null {
  if (!value) return null;
  const match = value.replace(/,/g, "").match(/\d+(?:\\.\\d+)?/);
  return match ? parseFloat(match[0]) : null;
}

function calcDiscount(normal: string, launch: string): number | null {
  if (!normal || !launch) return null;
  const n = parsePrice(normal);
  const l = parsePrice(launch);
  if (!n || !l || n <= l) return 0;
  return Math.round(((n - l) / n) * 100);
}

export default function PlanCard({ pkg }: { pkg: Package }) {
  const t = useTranslations("packages");
  const locale = useLocale();
  const isRTL = locale === "ar";

  const normal = t(pkg.normalPriceKey) ?? "";
  const launch = t(pkg.launchPriceKey) ?? "";
  const discount = calcDiscount(normal, launch) ?? 0;
  const extraFeatures = t.raw(`${pkg.slug}.extraFeatures`);
  const isSubscription = pkg.slug === "maintenance-seo-boost";

  // ✅ WhatsApp CTA Link
  const phone = "963952391142"; // بدون +
  const waLink = `https://wa.me/${phone}?text=${encodeURIComponent(
    `${t("waMessage")} ${t(pkg.titleKey)}`
  )}`;

  return (
    <article
      key={pkg.slug}
      dir={isRTL ? "rtl" : "ltr"}
      className={`relative border rounded-2xl p-6 shadow-sm bg-card overflow-hidden flex flex-col justify-between text-center ${
        pkg.isFeatured ? "ring-2 ring-yellow-200" : ""
      }`}
    >
      {/* شارة الأكثر مبيعًا */}
      {pkg.isFeatured && (
        <div
          className={`absolute top-4 ${
            isRTL ? "left-[-40px] -rotate-45" : "right-[-40px] rotate-45"
          } bg-yellow-400 text-white text-xs font-bold px-14 py-2 shadow-md`}
          style={{ transformOrigin: "center" }}
        >
          {isRTL ? "الأكثر مبيعًا" : "POPULAR"}
        </div>
      )}

      {/* العنوان والوصف */}
      <div>
        <h3 className="text-2xl font-bold">{t(pkg.titleKey)}</h3>
        <p className="text-lg text-muted-foreground my-2">
          {t(pkg.shortDescKey)}
        </p>
      </div>

      {/* Divider قبل السعر */}
      <Separator className="my-6" />

      {/* قسم الأسعار */}
      <div className="flex items-end justify-center gap-6">
        {/* السعر العادي */}
        <div className="text-muted-foreground text-sm line-through opacity-70">
          {normal}
        </div>

        {/* سعر الإطلاق */}
        <div className="text-4xl font-extrabold text-accent">{launch}</div>

        {/* الخصم */}
        {discount > 0 && (
          <div className="bg-accent/10 border border-accent/20 px-3 py-1 rounded-full font-semibold text-accent text-md">
            -{discount}%
          </div>
        )}
      </div>

      {/* Divider بعد السعر */}
      <Separator className="my-6" />

      {/* قسم "لمن هذه الباقة" */}
      {!isSubscription && (
        <>
          <div>
            <h4 className="text-base font-semibold mb-2">
              {isRTL ? "لمن هذه الباقة؟" : "Who is this for"}
            </h4>
            <p className="text-sm text-muted-foreground">
              {t(`${pkg.slug}.forWho`)}
            </p>
          </div>

          <Separator className="my-6" />

          <div>
            <h5 className="text-base font-semibold mb-2">
              {isRTL ? "المميزات الخاصة" : "Special Features"}
            </h5>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground text-start">
              {extraFeatures?.slice(0, 4).map((f: string, idx: number) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* الاشتراكات */}
      {isSubscription && (
        <div>
          <h5 className="text-base font-semibold mb-2">
            {isRTL ? "خدمات الاشتراك" : "Subscription Includes"}
          </h5>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1 text-start">
            {extraFeatures?.map((f: string, i: number) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8">
        <Button asChild className="w-full flex items-center justify-center gap-2">
          <Link href={waLink} target="_blank">
            <SiWhatsapp className="text-green-500 text-lg" />
            {t("ctaChoosePlan")}
          </Link>
        </Button>
      </div>
    </article>
  );
}
