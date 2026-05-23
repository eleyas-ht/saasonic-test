import { testimonials, services } from './site';

export const testimonialsPageData = {
  hero: {
    eyebrow: 'Testimonials',
    title: 'Testimonials',
    description: 'A social-proof page designed to make customer outcomes feel tangible and credible.'
  },

  testimonialsSection: {
    intro: {
      eyebrow: 'Customer stories',
      title: 'What customers say after shipping with SaaSonic',
      description:
        'Use portrait cards for a high-volume proof page or switch to the slider layout on homepages.'
    },
    items: testimonials,
    hideIntro: true,
    pb: 0
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description: 'Blend credibility and conversion by surfacing your services after the proof layer.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
