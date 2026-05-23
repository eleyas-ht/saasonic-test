import { team, services } from './site';

export const teamPageData = {
  hero: {
    eyebrow: 'Our team',
    title: 'Our team',
    description: 'Introduce the people shaping your product, customer experience, design, and delivery.'
  },

  teamGrid: {
    intro: {
      eyebrow: 'Meet the team',
      title: 'The people behind SaaSonic',
      description:
        'Portrait cards make this section adaptable for startup teams, agency rosters, or product leadership showcases.'
    },
    items: team,
    variant: 'team' as const
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description: 'Pair the team with the services they help deliver.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
