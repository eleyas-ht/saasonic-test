import { image } from '../lib/images';
import { services } from './site';
import {
  homeOneFeatures,
  homeOneLogos,
  homeOneMonthlyPlans,
  homeOneSteps,
  homeOneTestimonials,
  homeOneYearlyPlans
} from './homeOne';

export const homeOneData = {
  hero: {
    eyebrow: 'Modern SaaS template',
    title: 'Make life easy with our <span class="text-primary">SaaS</span> product',
    description:
      'Our cutting-edge software as a service (SaaS) solution is designed to empower organizations of all sizes and industries to thrive in today’s fast-paced digital landscape.',
    primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
    secondaryCta: { label: 'Get started', href: '/pricing' },
    image: image('hero-image-light.png'),
    imageAlt: 'Hero dashboard',
    floatingImages: [
      { image: image('hero-image-element-one.png'), alt: 'Hero stat card', className: 'left-0 top-[50px] w-[150px] md:w-[220px]' },
      { image: image('hero-image-element-two.png'), alt: 'Hero checklist card', className: 'bottom-[55px] right-0 w-[180px] md:w-[280px]' }
    ]
  },

  logoStrip: {
    logos: homeOneLogos
  },

  features: {
    intro: {
      title: 'Boost your business with powerful features',
      description: 'Elevate your business with powerful features designed to drive growth and efficiency.'
    },
    items: homeOneFeatures,
    viewAllHref: '/our-features'
  },

  services: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description:
        'These pivotal offerings form the backbone of our activities, ensuring seamless functionality and driving success.'
    },
    items: services.slice(0, 3),
    viewAllHref: '/our-services'
  },

  steps: {
    intro: {
      eyebrow: 'Get started',
      title: 'Get started with three simple steps',
      description:
        'Ready to supercharge your business? Discover the three powerful steps to ignite your goals and propel your success to new heights.'
    },
    items: homeOneSteps,
    bullets: ['No-code change', 'No agent installation'],
    cta: { label: 'Book a demo', href: '/request-a-demo' }
  },

  video: {
    title: 'Bring your customer service to the next level of excellence',
    image: image('video-popup-image.jpg'),
    imageAlt: 'Customer service excellence',
    videoUrl: 'https://www.youtube.com/watch?v=wrFmJckptN8'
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

  testimonials: {
    intro: {
      eyebrow: 'Testimonials',
      title: 'What our clients say',
      description:
        'These testimonials reveal our users’ diverse aspects and experiences, showcasing the platform’s efficiency and reliability.'
    },
    items: homeOneTestimonials
  },

  cta: {
    title: 'Ready to experience the future of<br>business technology?',
    description: 'Book a tailored walkthrough or start exploring the product pages right away.',
    primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
    secondaryCta: { label: 'Get started', href: '/pricing' }
  }
};
