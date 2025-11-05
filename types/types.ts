interface ServiceDetailsType {
  description?: string;
  whoFor?: string[];
  benefits?: string[];
  keyNumbers?: { label: string; value: string }[];
  features?: { title: string; description: string }[];
  useCases?: string[];
  nextSteps?: string[];
  faq?: { question: string; answer: string }[];
}
