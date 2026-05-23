import { integrations, services } from './site';

export const integrationsPageData = {
  hero: {
    eyebrow: 'Integrations',
    title: 'Integrations',
    description: 'Show the tools your platform connects with and explain how those connections create value.'
  },

  integrationsGrid: {
    intro: {
      eyebrow: 'Connected tools',
      title: 'Built to fit into your workflow',
      description:
        'Integration cards work well for partner ecosystems, API-powered extensions, and product compatibility pages.'
    },
    items: integrations,
    variant: 'integration' as const
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description: 'Keep related service navigation visible lower in the funnel.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
