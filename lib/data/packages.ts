import { Code, RefreshCw, Globe, FileCode } from "lucide-react";

export type Package = {
  slug: string;
  icon: React.ElementType;
  titleKey: string;
  shortDescKey: string;
  launchPriceKey: string;
  normalPriceKey: string;
  deliveryKey: string;
  extraFeaturesKey: string;
  isFeatured?: boolean;
  includedFeatures: number[]; // indices of features in the core/features matrix
};

export const coreFeaturesKey = "core-features"; // shared across all packages

// Feature Matrix: all possible features
export const allFeatures = [
  "customDesign",
  "responsiveDesign",
  "basicSEO",
  "advancedSEO",
  "contentManagement",
  "freeHosting",
  "sslCertificate",
  "performanceOptimization",
  "postLaunchSupport"
];

export const packages: Package[] = [
  {
    slug: "landing-page-pro",
    icon: FileCode,
    titleKey: "landing-page-pro.title",
    shortDescKey: "landing-page-pro.shortDesc",
    launchPriceKey: "landing-page-pro.launchPrice",
    normalPriceKey: "landing-page-pro.normalPrice",
    deliveryKey: "landing-page-pro.delivery",
    extraFeaturesKey: "landing-page-pro.extraFeatures",
    includedFeatures: [0, 1, 2, 5, 6, 7], // ✅ features included
  },
  {
    slug: "website-from-scratch",
    icon: Code,
    titleKey: "website-from-scratch.title",
    shortDescKey: "website-from-scratch.shortDesc",
    launchPriceKey: "website-from-scratch.launchPrice",
    normalPriceKey: "website-from-scratch.normalPrice",
    deliveryKey: "website-from-scratch.delivery",
    extraFeaturesKey: "website-from-scratch.extraFeatures",
    includedFeatures: [0, 1, 2, 5, 6, 7, 9], // mid-tier, more features
    isFeatured: true,
  },
  {
    slug: "website-modernization",
    icon: RefreshCw,
    titleKey: "website-modernization.title",
    shortDescKey: "website-modernization.shortDesc",
    launchPriceKey: "website-modernization.launchPrice",
    normalPriceKey: "website-modernization.normalPrice",
    deliveryKey: "website-modernization.delivery",
    extraFeaturesKey: "website-modernization.extraFeatures",
    includedFeatures: [0, 1, 2, 7, 8, 9], // redesign focus
  },
  {
    slug: "multi-page-website",
    icon: Globe,
    titleKey: "multi-page-website.title",
    shortDescKey: "multi-page-website.shortDesc",
    launchPriceKey: "multi-page-website.launchPrice",
    normalPriceKey: "multi-page-website.normalPrice",
    deliveryKey: "multi-page-website.delivery",
    extraFeaturesKey: "multi-page-website.extraFeatures",
    includedFeatures: [0, 1, 2, 3, 4, 5, 6, 7, 9],
  }
  // {
  //   slug: "maintenance-seo-boost",
  //   icon: Wrench,
  //   titleKey: "maintenance-seo-boost.title",
  //   shortDescKey: "maintenance-seo-boost.shortDesc",
  //   launchPriceKey: "maintenance-seo-boost.launchPrice",
  //   normalPriceKey: "maintenance-seo-boost.normalPrice",
  //   deliveryKey: "maintenance-seo-boost.delivery",
  //   extraFeaturesKey: "maintenance-seo-boost.extraFeatures",
  //   includedFeatures: [7, 8, 9], // maintenance & SEO focus
  // }
];
