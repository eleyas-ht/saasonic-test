import { image } from '../lib/images';
import { monthlyPlans, services, testimonials, yearlyPlans } from './site';
import type { PricingPlan } from '../lib/types';

export const homeTwoData = {
  hero: {
    headingHtml: 'Make life easy with our <span class="inline-block rounded-2xl bg-success px-3 text-white max-[767px]:rounded-[10px] max-[767px]:px-[5px]">SaaS</span> product',
    description:
      "Our cutting-edge software as a service (SaaS) solution is designed to empower organizations of all sizes and industries to thrive in today's fast-paced digital landscape.",
    primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
    secondaryCta: { label: 'Get started', href: '/pricing' },
    mosaicImages: {
      topLeft:      image('hero-image-element-three.png'),
      topRight:     image('hero-image-element-five.png'),
      bottomLeft:   image('hero-image-element-four.png'),
      bottomRight:  image('hero-image-element-two.png'),
      overlay:      image('hero-image-element-one.png')
    }
  },

  logoStrip: {
    logos: [
      image('company-logo-light-1.svg'),
      image('company-logo-light-2.svg'),
      image('company-logo-light-3.svg'),
      image('company-logo--light-4.svg'),
      image('company-logo-light-5.svg')
    ]
  },

  features: {
    intro: {
      title: 'Boost your business with powerful features',
      description:
        'Unlock new opportunities, enhance efficiency, and stay ahead of the competition with our powerful features. Boost your business today.'
    },
    items: [
      {
        eyebrow: 'Realtime analytics',
        title: 'Streamline your business process with our intuitive',
        description:
          'Stop analyzing endless amounts of stats and log data. Save hours of work and get powerful, deep intelligence with only a few clicks.',
        href: '/our-features',
        image: image('feature-one-thunb-two-p-500.png'),
        alt: 'Realtime analytics dashboard'
      },
      {
        eyebrow: 'All-time contact',
        title: 'Enhance your customer experience with us',
        description:
          'This advanced tool helps you send specific emails, making sure your users receive personalized messages tailored to their needs.',
        href: '/our-features',
        image: image('feature-two-thunb-two.png'),
        alt: 'All-time contact messaging interface'
      },
      {
        eyebrow: 'Automated reports',
        title: 'Manage your financial reports with us',
        description:
          'Automated reports make data analysis easier and simplify it, save time, reduce errors, and provide information to interested parties.',
        href: '/our-features',
        image: image('feature-three-thunb-two.png'),
        alt: 'Automated financial reports chart'
      }
    ]
  },

  services: {
    intro: {
      eyebrow: 'Our services',
      title: 'Our services to help your business succeed',
      description:
        'Use the service archive or individual detail pages to show what sits around your core SaaS offer.'
    },
    items: services.slice(0, 3),
    viewAllHref: '/our-services'
  },

  getStarted: {
    heading: 'Get started with three simple steps',
    description:
      'Ready to supercharge your business? Discover the three powerful steps to ignite your goals and propel your success to new heights.',
    steps: [
      {
        title: 'Register',
        description: 'Create your account. No credit card required.',
        icon: image('register-icon.svg')
      },
      {
        title: 'Connect your account',
        description: 'Connect all of your account with no hassle.',
        icon: image('user-account.svg')
      },
      {
        title: "You're set!",
        description: "You're all set to unleash the platform's full potential.",
        icon: image('payment.svg')
      }
    ],
    image: image('get-started-image.jpg'),
    overlayImages: {
      topLeft:      image('get-started-secondary-image-two.png'),
      bottomCenter: image('get-started-secondary-image-one.png')
    }
  },

  video: {
    image:       image('video-popup-grid-image.jpg'),
    videoId:     'wrFmJckptN8',
    heading:     'How it works to help your business',
    description: 'Unlock the secrets to business success! Click the button to watch our exclusive video and uncover the seamless process that can elevate your business to new heights.',
    cta:         { label: 'Book a demo', href: '/request-a-demo' }
  },

  pricing: {
    heading:     'Simple, transparent pricing',
    description: 'Explore our transparent pricing model designed to suit your needs. Discover cost-effective solutions without compromising on quality.',
    featureList: [
      'Task Management',
      'Real-time Collaboration',
      'Basic Analytics',
      'Mobile App Access',
      'Workflow Automation',
      '24/7 Priority Support'
    ] as string[],
    monthly: monthlyPlans as PricingPlan[],
    yearly:  yearlyPlans  as PricingPlan[]
  },

  testimonials: {
    intro: {
      eyebrow:     'What our clients say',
      title:       'What our clients say',
      description: 'These testimonials reveal our users’ diverse aspects and experiences, showcasing the platform’s efficiency and reliability.'
    },
    items: testimonials.slice(0, 4)
  }
};
