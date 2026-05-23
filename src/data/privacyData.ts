import { privacyBlocks } from './site';

export const privacyPageData = {
  hero: {
    eyebrow: 'Privacy policy',
    title: 'Privacy policy',
    description: 'A clean legal layout for platform, product, or marketplace privacy information.'
  },

  legalSection: {
    intro: {
      eyebrow: 'Policy',
      title: 'How we handle your information',
      description:
        'These sections are structured for readability and easy editing through static TypeScript content.'
    },
    blocks: privacyBlocks
  }
};
