import { services } from './site';

export const aboutPageData = {
  hero: {
    title: 'We are on a <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">mission</span> to innovate your business',
    description:
      'Our mission is to revolutionize and elevate your business management experience, empowering you to not just survive but thrive in a constantly evolving landscape'
  },

  vision: {
    heading:
      'We are a team of experienced professionals in various specialties, and we believe that achieving our goals relies on the user experience.',
    paragraph:
      'By prioritizing a user-centered mindset, we ensure that our collective skills converge to create solutions that not only meet but exceed the expectations of our clients and end-users.<br><br>Through a blend of individual skills and collaborative efforts, we aim to elevate user engagement to new heights.',
    primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
    secondaryCta: { label: 'Get started', href: '/pricing' }
  },

  funFacts: {
    heading: 'Learn why SaaSonic is the best',
    description:
      "Uncover the reasons behind SaaSonic's distinction in boosting efficiency, and revolutionizing your business processes.",
    stats: [
      { value: '90', suffix: '%', label: 'Customer satisfaction' },
      { value: '4.9', label: 'Star rating' },
      { value: '2', suffix: 'M', label: 'Social follower' },
      { value: '#1', label: 'CRM software' }
    ]
  },

  mission: {
    heading: 'Our mission is to grow your business',
    paragraph:
      'At the heart of our endeavors lies the relentless pursuit of facilitating robust business expansion. We remain unwaveringly committed to harnessing strategic approaches to not only drive but also sustainably nurture substantial growth.',
    cta: { label: 'Book a demo', href: '/request-a-demo' }
  },

  servicesGrid: {
    intro: {
      eyebrow: 'Services',
      title: 'Our services to help your<br> business succeed',
      description:
        'These pivotal offerings form the backbone of our activities, ensuring seamless functionality and driving the success of our endeavors.'
    },
    items: services.slice(0, 3),
    variant: 'service' as const
  }
};
