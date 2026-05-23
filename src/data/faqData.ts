import { faqs, services } from './site';

export const faqPageData = {
  hero: {
    eyebrow: 'FAQ',
    title: 'Frequently <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">asked</span> questions',
    description:
      'A clean support page layout with space for the most common onboarding, billing, and product questions.'
  },

  faqSection: {
    intro: {
      eyebrow: 'Help center',
      title: 'Answers to the questions that come up most often',
      description: 'Use this section to reduce support friction before users even reach your contact form.'
    },
    items: faqs
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description: 'Continue guiding visitors toward relevant solutions after they browse support content.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
