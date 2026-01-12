
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faq: FAQ[] = [
  {
    id: "FAQ-601",
    question: "What is CloudSync?",
    answer:
      "CloudSync is a SaaS analytics platform that helps teams monitor performance, users, and business metrics in real time."
  },
  {
    id: "FAQ-602",
    question: "Can I export reports?",
    answer:
      "Yes, reports can be exported in PDF and CSV formats directly from the Reports page."
  },
  {
    id: "FAQ-603",
    question: "How secure is my data?",
    answer:
      "We use industry-standard encryption, secure authentication, and regular audits to protect your data."
  },
  {
    id: "FAQ-604",
    question: "Can I change my subscription plan?",
    answer:
      "Yes, you can upgrade or downgrade your plan anytime from the Settings page."
  }
];