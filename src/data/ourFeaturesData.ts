import { services } from './site';
import { image } from '../lib/images';

export const ourFeaturesPageData = {
  hero: {
    eyebrow: 'Features',
    title: 'Powerful <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">features</span> to boost your business',
    description:
      'Elevate your business with powerful features designed to propel growth. Stay ahead of the competition with our tailored solutions.'
  },

  realtimeAnalytics: {
    pt: 100, pb: 50,
    eyebrow: 'Realtime Analytics',
    heading: 'Streamline your business process with our intuitive',
    subheading: 'Key benefits of using our analysis app',
    description:
      'Stop analyzing endless amounts of stats and log data. Save hours of work and get powerful, deep intelligence with only a few clicks.',
    bullets: ['Improved Efficiency', 'Cost Savings', 'Risk Management'],
    image: image('feature-one-thunb-two.png'),
    imageAlt: 'Realtime analytics dashboard',
    cta: { label: 'Learn more', href: '/detail_features' }
  },

  allTimeContact: {
    pt: 50, pb: 50,
    eyebrow: 'All-Time Contact',
    heading: 'Enhance your customer experience with us',
    subheading: 'Full safety & identity verification',
    description:
      'This sophisticated platform enables you to send precisely targeted emails, ensuring that your users receive tailored communications, ultimately converting them into valuable customers.',
    bullets: [
      'Round the clock support.',
      'Simple to use and easily scalable for industry standard.',
      'Deep integration with other major third-party services.'
    ],
    image: image('feature-two-thunb-two.png'),
    imageAlt: 'All-time contact interface',
    reverse: true,
    cta: { label: 'Learn more', href: '/detail_features' }
  },

  automatedReports: {
    pt: 50, pb: 50,
    eyebrow: 'Automated Reports',
    heading: 'Manage your financial reports with us',
    subheading: "It's generates reports automatically without the need for manual intervention.",
    description:
      'The purpose of automated reports is to streamline data analysis, save time, reduce human error, and ensure that stakeholders have access to up-to-date information.',
    bullets: [
      'Data Sources and Data Analysis',
      'Customization and Distribution',
      'Data Visualization and Schedule'
    ],
    image: image('feature-three-thunb-two.png'),
    imageAlt: 'Automated financial reports',
    cta: { label: 'Learn more', href: '/detail_features' }
  },

  servicesGrid: {
    pt: 50, pb: 100,
    intro: {
      eyebrow: 'Supporting services',
      title: 'Our services to help your<br> business succeed',
      description:
        'These pivotal offerings form the backbone of our activities, ensuring seamless functionality and driving the success of our endeavors.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
