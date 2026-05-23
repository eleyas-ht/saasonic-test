import { image } from '../lib/images';
import { blogPosts } from './site';

export const authorDetailPageData = {
  author: {
    name: 'Ryan Hill',
    role: 'Product Designer, PrismX',
    bio: 'Ryan Hill, a product designer, transforms complex concepts into elegant user experiences with her keen eye for detail and background in industrial design.',
    avatar: image('webflow-author-ryan.jpg'),
    socials: [
      { platform: 'facebook' as const, href: '#' },
      { platform: 'instagram' as const, href: '#' },
      { platform: 'twitter' as const, href: '#' },
      { platform: 'linkedin' as const, href: '#' },
    ],
  },

  posts: blogPosts.slice(0, 4),

  cta: {
    title: 'Ready to experience the future of business technology?',
    primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
    secondaryCta: { label: 'Get started', href: '#' },
  },
};
