import { services } from './site';

export const ourServicesPageData = {
  hero: {
    eyebrow: 'Services',
    title: 'Our <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">services</span> to help your business succeed',
    description: 'A reusable service archive for agencies, SaaS consultancies, and platform-led product companies.'
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Service archive',
      title: 'Explore our core growth services',
      description: 'Use cards for higher-level offerings and direct detail pages for deeper positioning.'
    },
    items: services,
    variant: 'service' as const
  }
};
