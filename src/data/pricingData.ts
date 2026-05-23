import { compareRows, services } from './site';
import { homeOneMonthlyPlans, homeOneYearlyPlans } from './homeOne';

export const pricingPageData = {
  hero: {
    eyebrow: 'Pricing',
    title: 'Choose the <span class="text-primary">perfect</span> plan that fits you',
    description: 'A clear pricing page with plans, comparison rows, and supporting trust-building content.'
  },

  pricing: {
    intro: {
      title: 'Our Pricing',
      description:
        'Explore our transparent pricing model designed to suit your needs. Discover cost-effective solutions without compromising on quality.'
    },
    monthly: homeOneMonthlyPlans,
    yearly: homeOneYearlyPlans
  },

  compareTable: {
    intro: {
      title: 'Compare and select the best plan',
      description: 'Use the table to reduce hesitation and clarify which tier is right for each buyer.'
    },
    rows: compareRows,
    planLabels: ['Intro', 'Base', 'Popular', 'Enterprise']
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description: 'Carry supporting services through to the pricing stage for buyers who need extra help.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
