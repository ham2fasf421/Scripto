import {
  Code,
  Smartphone,
  Server,
  RefreshCw,
  Globe,
  CreditCard,
  Cloud,
  Brush,
  Cpu,
  Palette,
  Wrench, 
} from "lucide-react";

export type Service = {
  slug: string;
  icon: React.ElementType;
  titleKey: string;
  descriptionKey: string;
  overviewKey: string;
  whoForKey: string;
  benefitsKey: string;
  featuresKey: string;
  keyNumbersKey: string;
  useCasesKey: string;
  faqKey: string;
  nextStepsKey: string;
  ctaKey: string;
  // video?: string;
  image?: string;
  isFeatured?: boolean;
};

export const services: Service[] = [

  {
    slug: "software-development",
    icon: Code,
    titleKey: "software-development.title",
    descriptionKey: "software-development.description",
    overviewKey: "software-development.overview",
    whoForKey: "software-development.whoFor",
    benefitsKey: "software-development.benefits",
    featuresKey: "software-development.features",
    keyNumbersKey: "software-development.keyNumbers",
    useCasesKey: "software-development.useCases",
    faqKey: "software-development.faq",
    nextStepsKey: "software-development.nextSteps",
    ctaKey: "software-development.cta",
    isFeatured: true,
    // video: "/videos/software.mp4",
  },

  {
    slug: "mobile-development",
    icon: Smartphone,
    titleKey: "mobile-development.title",
    descriptionKey: "mobile-development.description",
    overviewKey: "mobile-development.overview",
    whoForKey: "mobile-development.whoFor",
    benefitsKey: "mobile-development.benefits",
    featuresKey: "mobile-development.features",
    keyNumbersKey: "mobile-development.keyNumbers",
    useCasesKey: "mobile-development.useCases",
    faqKey: "mobile-development.faq",
    nextStepsKey: "mobile-development.nextSteps",
    ctaKey: "mobile-development.cta",
    isFeatured: true,
    // video: "/videos/mobile.mp4",
  },

  {
    slug: "ai-services",
    icon: Cpu,
    titleKey: "ai-services.title",
    descriptionKey: "ai-services.description",
    overviewKey: "ai-services.overview",
    whoForKey: "ai-services.whoFor",
    benefitsKey: "ai-services.benefits",
    featuresKey: "ai-services.features",
    keyNumbersKey: "ai-services.keyNumbers",
    useCasesKey: "ai-services.useCases",
    faqKey: "ai-services.faq",
    nextStepsKey: "ai-services.nextSteps",
    ctaKey: "ai-services.cta",
    isFeatured: true,
    // video: "/videos/ai.mp4",
  },

  {
    slug: "modernization",
    icon: RefreshCw,
    titleKey: "modernization.title",
    descriptionKey: "modernization.description",
    overviewKey: "modernization.overview",
    whoForKey: "modernization.whoFor",
    benefitsKey: "modernization.benefits",
    featuresKey: "modernization.features",
    keyNumbersKey: "modernization.keyNumbers",
    useCasesKey: "modernization.useCases",
    faqKey: "modernization.faq",
    nextStepsKey: "modernization.nextSteps",
    ctaKey: "modernization.cta",
    isFeatured: true,
    // video: "/videos/modernization.mp4",
  },

  {
    slug: "ui-ux-design",
    icon: Palette,
    titleKey: "ui-ux-design.title",
    descriptionKey: "ui-ux-design.description",
    overviewKey: "ui-ux-design.overview",
    whoForKey: "ui-ux-design.whoFor",
    benefitsKey: "ui-ux-design.benefits",
    featuresKey: "ui-ux-design.features",
    keyNumbersKey: "ui-ux-design.keyNumbers",
    useCasesKey: "ui-ux-design.useCases",
    faqKey: "ui-ux-design.faq",
    nextStepsKey: "ui-ux-design.nextSteps",
    ctaKey: "ui-ux-design.cta",
  },

  {
    slug: "seo",
    icon: Brush,
    titleKey: "seo.title",
    descriptionKey: "seo.description",
    overviewKey: "seo.overview",
    whoForKey: "seo.whoFor",
    benefitsKey: "seo.benefits",
    featuresKey: "seo.features",
    keyNumbersKey: "seo.keyNumbers",
    useCasesKey: "seo.useCases",
    faqKey: "seo.faq",
    nextStepsKey: "seo.nextSteps",
    ctaKey: "seo.cta",
    // video: "/videos/seo.mp4",
  },

  {
    slug: "tech-support",
    icon: Server,
    titleKey: "tech-support.title",
    descriptionKey: "tech-support.description",
    overviewKey: "tech-support.overview",
    whoForKey: "tech-support.whoFor",
    benefitsKey: "tech-support.benefits",
    featuresKey: "tech-support.features",
    keyNumbersKey: "tech-support.keyNumbers",
    useCasesKey: "tech-support.useCases",
    faqKey: "tech-support.faq",
    nextStepsKey: "tech-support.nextSteps",
    ctaKey: "tech-support.cta",
    // video: "/videos/support.mp4",
  },

  {
    slug: "consulting",
    icon: Globe,
    titleKey: "consulting.title",
    descriptionKey: "consulting.description",
    overviewKey: "consulting.overview",
    whoForKey: "consulting.whoFor",
    benefitsKey: "consulting.benefits",
    featuresKey: "consulting.features",
    keyNumbersKey: "consulting.keyNumbers",
    useCasesKey: "consulting.useCases",
    faqKey: "consulting.faq",
    nextStepsKey: "consulting.nextSteps",
    ctaKey: "consulting.cta",
    // video: "/videos/consulting.mp4",
  },

  {
    slug: "cloud-hosting",
    icon: Cloud,
    titleKey: "cloud-hosting.title",
    descriptionKey: "cloud-hosting.description",
    overviewKey: "cloud-hosting.overview",
    whoForKey: "cloud-hosting.whoFor",
    benefitsKey: "cloud-hosting.benefits",
    featuresKey: "cloud-hosting.features",
    keyNumbersKey: "cloud-hosting.keyNumbers",
    useCasesKey: "cloud-hosting.useCases",
    faqKey: "cloud-hosting.faq",
    nextStepsKey: "cloud-hosting.nextSteps",
    ctaKey: "cloud-hosting.cta",
    // video: "/videos/cloud.mp4",
  },
  {
    slug: "payment-integration",
    icon: CreditCard,
    titleKey: "payment-integration.title",
    descriptionKey: "payment-integration.description",
    overviewKey: "payment-integration.overview",
    whoForKey: "payment-integration.whoFor",
    benefitsKey: "payment-integration.benefits",
    featuresKey: "payment-integration.features",
    keyNumbersKey: "payment-integration.keyNumbers",
    useCasesKey: "payment-integration.useCases",
    faqKey: "payment-integration.faq",
    nextStepsKey: "payment-integration.nextSteps",
    ctaKey: "payment-integration.cta",
    // video: "/videos/payments.mp4",
  },
  {
    slug: "branding",
    icon: Brush,
    titleKey: "branding.title",
    descriptionKey: "branding.description",
    overviewKey: "branding.overview",
    whoForKey: "branding.whoFor",
    benefitsKey: "branding.benefits",
    featuresKey: "branding.features",
    keyNumbersKey: "branding.keyNumbers",
    useCasesKey: "branding.useCases",
    faqKey: "branding.faq",
    nextStepsKey: "branding.nextSteps",
    ctaKey: "branding.cta",
    // video: "/videos/branding.mp4",
  },
  // {
  //   slug: "project-management",
  //   icon: Kanban,
  //   titleKey: "project-management.title",
  //   descriptionKey: "project-management.description",
  //   overviewKey: "project-management.overview",
  //   whoForKey: "project-management.whoFor",
  //   benefitsKey: "project-management.benefits",
  //   featuresKey: "project-management.features",
  //   keyNumbersKey: "project-management.keyNumbers",
  //   useCasesKey: "project-management.useCases",
  //   faqKey: "project-management.faq",
  //   nextStepsKey: "project-management.nextSteps",
  //   ctaKey: "project-management.cta",
  //   // video: "/videos/project-management.mp4",
  // },

  {
    slug: "maintenance-continuous-improvement",
    icon: Wrench,
    titleKey: "maintenance-continuous-improvement.title",
    descriptionKey: "maintenance-continuous-improvement.description",
    overviewKey: "maintenance-continuous-improvement.overview",
    whoForKey: "maintenance-continuous-improvement.whoFor",
    benefitsKey: "maintenance-continuous-improvement.benefits",
    featuresKey: "maintenance-continuous-improvement.features",
    keyNumbersKey: "maintenance-continuous-improvement.keyNumbers",
    useCasesKey: "maintenance-continuous-improvement.useCases",
    faqKey: "maintenance-continuous-improvement.faq",
    nextStepsKey: "maintenance-continuous-improvement.nextSteps",
    ctaKey: "maintenance-continuous-improvement.cta",
  },

  
  
];

