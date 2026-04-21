import { image } from '../lib/images';
import type { CardItem, PricingPlan, Testimonial } from '../lib/types';

export const homeOneLogos = [
  image('company-logo-1.svg'),
  image('company-logo-2.svg'),
  image('company-logo-3.svg'),
  image('company-logo-4.svg'),
  image('company-logo-5.svg')
];

export const homeOneFeatures: CardItem[] = [
  {
    eyebrow: 'Realtime analytics',
    title: 'Streamline your business process with our intuitive',
    description:
      'Stop analyzing endless amounts of stats and log data. Save hours of work and get powerful, deep intelligence with only a few clicks.',
    href: '/detail_features',
    image: image('feature-one.png'),
    buttonStyle: 'primary',
    background: 'bg-[#fff6d9]'
  },
  {
    eyebrow: 'All-time contact',
    title: 'Enhance your customer experience with us',
    description:
      'This advanced tool helps you send specific emails, making sure your users receive personalized messages tailored to their needs.',
    href: '/detail_features',
    image: image('feture-two.png'),
    buttonStyle: 'outline',
    background: 'bg-[#d9ede2]'
  },
  {
    eyebrow: 'Automated reports',
    title: 'Manage your financial reports with us',
    description:
      'Automated reports make data analysis easier and simplify it, save time, reduce errors, and provide information to interested parties.',
    href: '/detail_features',
    image: image('feature-three.png'),
    buttonStyle: 'outline',
    background: 'bg-[#ffe9dc]'
  }
];

export const homeOneSteps: CardItem[] = [
  {
    title: 'Register',
    description:
      'Create your account. No credit card required. Customize backgrounds, fonts, colors, buttons, and more.',
    dotClass: 'bg-[#029c78]'
  },
  {
    title: 'Connect your account',
    description:
      'Connect all of your accounts with no hassle. Once connected, you will experience streamlined workflows.',
    dotClass: 'bg-[#fbc43c]'
  },
  {
    title: 'You\u2019re set!',
    description:
      'You are all set to leverage the platform\u2019s full capability and enhance productivity across the team.',
    dotClass: 'bg-primary'
  }
];

export const homeOneTestimonials: Testimonial[] = [
  {
    name: 'Yannick Jolliet',
    role: 'Product designer, Quotient',
    quote:
      'Its expansive capabilities cover every facet of our operations, from project management to resource allocation. The result? A harmonious and efficient workflow that has significantly boosted our overall productivity.',
    image: image('testimonial-image-one.jpg'),
    background: 'bg-[#d9ede2]'
  },
  {
    name: 'Renee Wells',
    role: 'Digital marketer, Roverz',
    quote:
      'Within so many business tools, it is a titan. Its robust features effortlessly handle complex tasks, offering a comprehensive solution that has not only streamlined our processes but has also laid the foundation for sustained growth.',
    image: image('testimonial-image-two.jpg'),
    background: 'bg-[#fff6d9]'
  }
];

export const homeOneMonthlyPlans: PricingPlan[] = [
  {
    name: 'Personal',
    description: 'Ideal for individual users and small teams.',
    price: '$19',
    interval: 'Per month',
    features: ['Task management', 'Real-time collaboration', 'Basic analytics', 'Mobile app access'],
    href: '/contact-us'
  },
  {
    name: 'Pro',
    description: 'Ideal for agencies and consultancies',
    price: '$48',
    interval: 'Per month',
    badge: 'Most popular',
    features: ['All in personal plan', 'Data prediction', 'Daily Reports', 'Team collaboration tools'],
    featured: true,
    href: '/contact-us'
  },
  {
    name: 'Enterprise',
    description: 'Ideal for organizations with specific needs',
    price: '$79',
    interval: 'Per month',
    features: ['All in pro plan', 'API access', 'Custom integrations', 'Unlimited user access'],
    href: '/contact-us'
  }
];

export const homeOneYearlyPlans: PricingPlan[] = [
  {
    name: 'Personal',
    description: 'Ideal for individual users and small teams.',
    price: '$210',
    interval: 'Per year',
    features: ['Task management', 'Real-time collaboration', 'Basic analytics', 'Mobile app access'],
    href: '/contact-us'
  },
  {
    name: 'Pro',
    description: 'Ideal for agencies and consultancies',
    price: '$560',
    interval: 'Per year',
    badge: 'Most popular',
    features: ['All in personal plan', 'Data prediction', 'Daily Reports', 'Team collaboration tools'],
    featured: true,
    href: '/contact-us'
  },
  {
    name: 'Enterprise',
    description: 'Ideal for organizations with specific needs',
    price: '$920',
    interval: 'Per year',
    features: ['All in pro plan', 'API access', 'Custom integrations', 'Unlimited user access'],
    href: '/contact-us'
  }
];

// Keep legacy export for any existing imports
export const homeOneData = {
  logos: homeOneLogos,
  features: homeOneFeatures,
  steps: homeOneSteps,
  testimonials: homeOneTestimonials,
  monthlyPlans: homeOneMonthlyPlans,
  yearlyPlans: homeOneYearlyPlans
};
